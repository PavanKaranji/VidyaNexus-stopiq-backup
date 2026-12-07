// Synthetic in-memory repository for API tests; SQL behavior is tested separately.
const crypto = require("node:crypto");
const {
  fail,
  hash,
  canonical,
  signerFromEnvironment,
} = require("../../server/neon-api/src/stopiq/core");
const uid = (n) => `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const S = { tenantId: uid(1), branchId: uid(2) },
  OTHER = { tenantId: uid(3), branchId: uid(4) };
const parent = uid(5),
  year = uid(6),
  classId = uid(7),
  sessionId = uid(8);
function keys(suffix = "fixture") {
  const now = Math.floor(Date.now() / 1000),
    config = {},
    publicKeys = [];
  for (const purpose of ["identity", "outbox"]) {
    const { privateKey, publicKey } = crypto.generateKeyPairSync("ed25519");
    const prefix = `STOPIQ_${purpose.toUpperCase()}`,
      kid = `${suffix}-${purpose}`;
    Object.assign(config, {
      [`${prefix}_KEY_ID`]: kid,
      [`${prefix}_AUDIENCE`]: "stopiq:demo-stopiq",
      [`${prefix}_PRIVATE_KEY`]: privateKey.export({
        type: "pkcs8",
        format: "pem",
      }),
      [`${prefix}_SCOPES`]: JSON.stringify([S]),
      [`${prefix}_NOT_BEFORE`]: String(now - 60),
      [`${prefix}_NOT_AFTER`]: String(now + 3600),
    });
    publicKeys.push({
      kid,
      publicKey: publicKey.export({ type: "spki", format: "pem" }),
      scopes: [S],
      purposes: [purpose],
      notBefore: now - 60,
      notAfter: now + 3600,
    });
  }
  return { sign: signerFromEnvironment(config), config, publicKeys };
}

class MemoryStore {
  constructor(count = 2) {
    this.secret = crypto.randomBytes(32).toString("base64url");
    this.key = "synthetic";
    this.principal = uid(9);
    this.credentialHash = hash(this.secret);
    this.capabilities = [
      "transport.read",
      "transport.assignment.write",
      "transport.identity.read",
    ];
    this.version = 1;
    this.studentsData = Array.from({ length: count }, (_, i) => ({
      ...S,
      studentId: uid(100 + i),
      displayName: `Synthetic ${i + 1}`,
      classId,
      photoUrl: null,
      revision: 1,
      updatedAt: "2026-01-01T00:00:00.000Z",
      active: true,
      transport: null,
    }));
    this.state = {
      ...S,
      subject: parent,
      firebaseUid: `vn_${parent}`,
      active: true,
      role: "parent",
      revision: 1,
      guardianLinks: this.studentsData
        .slice(0, 2)
        .map((s) => ({ studentId: s.studentId, firebaseUid: `vn_${parent}` })),
    };
    this.commands = new Map();
    this.events = [];
    this.audits = [];
    this.rates = new Map();
    this.sessionActive = true;
    this.ready = true;
  }
  async authorize(key, secret, s, capability) {
    if (
      key !== this.key ||
      hash(secret) !== this.credentialHash ||
      this.revoked
    )
      fail(401, "invalid_credential");
    if (
      s.tenantId !== S.tenantId ||
      s.branchId !== S.branchId ||
      !this.capabilities.includes(capability)
    )
      fail(403, "scope_denied");
    return this.principal;
  }
  async rate(principal, limit) {
    const n = (this.rates.get(principal) ?? 0) + 1;
    this.rates.set(principal, n);
    if (n > limit) fail(429, "rate_limited");
  }
  async audit(s, p, o, outcome) {
    if (this.failSuccessAudit && outcome === "ok")
      throw Error("synthetic audit failure");
    this.audits.push({ s, p, o, outcome });
  }
  async authorizeCredential(key, secret, s, capability) {
    return this.authorize(key, secret, s, capability);
  }
  async transaction(action) {
    if (this.beforeTransaction) await this.beforeTransaction();
    const saved = structuredClone({
      students: this.studentsData,
      version: this.version,
      commands: this.commands,
      events: this.events,
      audits: this.audits,
    });
    try {
      return await action(this);
    } catch (e) {
      Object.assign(this, {
        studentsData: saved.students,
        version: saved.version,
        commands: saved.commands,
        events: saved.events,
        audits: saved.audits,
      });
      throw e;
    }
  }
  async ensureReady(s) {
    if (!this.ready || s.tenantId !== S.tenantId || s.branchId !== S.branchId)
      fail(403, "scope_not_registered");
  }
  async branch(s) {
    if (!this.ready || s.tenantId !== S.tenantId || s.branchId !== S.branchId)
      fail(503, "scope_not_ready");
    return {
      ...s,
      name: "Synthetic branch",
      academicYearId: year,
      revision: this.version,
      updatedAt: "2026-01-01T00:00:00.000Z",
    };
  }
  async students(s, b, after, limit) {
    const rows = this.studentsData.filter((r) => !after || r.studentId > after);
    return {
      ...s,
      revision: b.revision,
      students: rows.slice(0, limit),
      nextCursor: rows.length > limit ? rows[limit - 1].studentId : null,
    };
  }
  async guardians(s, b, studentId) {
    if (!this.studentsData.some((r) => r.studentId === studentId))
      fail(404, "student_not_found");
    return {
      ...s,
      studentId,
      revision: b.revision,
      guardians: [{ subject: parent, firebaseUid: `vn_${parent}` }],
    };
  }
  async classes(s, b) {
    return {
      ...s,
      revision: b.revision,
      classes: [{ ...s, classId, name: "4-A" }],
    };
  }
  async assignment(s, b, studentId, academicYearId) {
    const r = this.studentsData.find((r) => r.studentId === studentId);
    if (!r) fail(404, "student_not_found");
    return {
      ...s,
      revision: b.revision,
      assignment: r.transport
        ? { studentId, ...r.transport, academicYearId }
        : null,
    };
  }
  async assign(s, p, commandId, links) {
    const digest = hash(canonical(links));
    const old = this.commands.get(commandId);
    if (old) {
      if (old.digest !== digest) fail(409, "idempotency_conflict");
      return old.result;
    }
    for (const l of links) {
      const student = this.studentsData.find(
        (r) => r.studentId === l.studentId,
      );
      if (!student) fail(404, "student_not_found");
      if (l.academicYearId !== year || l.routeId !== "route-1")
        fail(409, "unreviewed_route_stop");
      const { studentId, ...transport } = l;
      student.transport = transport;
      student.revision = ++this.version;
      this.events.push({ studentId, revision: this.version });
      if (this.failOutbox) throw Error("synthetic failure");
    }
    const result = { ...s, commandId, revision: this.version };
    this.commands.set(commandId, { digest, result });
    return result;
  }
  async staff(s) {
    return {
      ...s,
      items: [
        {
          staffId: uid(10),
          uid: `vn_${uid(11)}`,
          displayName: "Synthetic Driver",
          phone: "",
        },
      ],
      nextCursor: null,
    };
  }
  async identity(s, subject) {
    if (
      subject !== parent ||
      s.tenantId !== S.tenantId ||
      s.branchId !== S.branchId
    )
      fail(404, "identity_not_found");
    return { ...this.state };
  }
  async refreshIdentity(s, subject) {
    this.refreshes = (this.refreshes ?? 0) + 1;
    return this.identity(s, subject);
  }
  async session(s, a) {
    if (
      !this.sessionActive ||
      a.userId !== parent ||
      a.sessionId !== sessionId ||
      s.tenantId !== S.tenantId
    )
      fail(403, "session_revoked");
  }
}
module.exports = {
  MemoryStore,
  keys,
  uid,
  S,
  OTHER,
  parent,
  year,
  classId,
  sessionId,
};
