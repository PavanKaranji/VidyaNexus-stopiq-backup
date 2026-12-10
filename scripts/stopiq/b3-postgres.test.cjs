const test = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path"),
  crypto = require("node:crypto");
const {
  S,
  OTHER,
  uid,
  parent,
  year,
  classId,
  sessionId,
  keys,
} = require("./fixtures.cjs");
const { hash } = require("../../server/neon-api/src/stopiq/core");
const { PgStopiqStore } = require("../../server/neon-api/src/stopiq/store");
const {
  mountStopiq,
  PREFIX,
} = require("../../server/neon-api/src/stopiq/routes");
const { AuthService } = require("../../server/neon-api/src/auth_service");
const { connection } = require("./operator.cjs");
test(
  "B3 PostgreSQL access, automatic guardians, scoped APIs and rollback",
  { skip: !process.env.STOPIQ_LOCAL_DATABASE_URL },
  async (t) => {
    const { Pool } = require("pg");
    const pool = new Pool({
      connectionString: connection(process.env),
      ssl: false,
    });
    const c = await pool.connect();
    t.after(async () => {
      c.release();
      await pool.end();
    });
    assert.equal(
      (
        await c.query(
          "SELECT count(*) FROM pg_tables WHERE schemaname='public'",
        )
      ).rows[0].count,
      "0",
    );
    const dir = path.resolve(__dirname, "../../server/neon-api/migrations");
    for (const n of fs
      .readdirSync(dir)
      .filter((n) => /^\d.*\.sql$/.test(n))
      .sort())
      await c.query(fs.readFileSync(path.join(dir, n), "utf8"));
    const principal = uid(20),
      driver = uid(11),
      secret = crypto.randomBytes(32).toString("base64url"),
      signing = keys();
    await c.query("INSERT INTO organizations(id,name) VALUES($1,$2),($3,$4)", [
      S.tenantId,
      "Synthetic organization",
      OTHER.tenantId,
      "Synthetic other organization",
    ]);
    await c.query(
      "INSERT INTO branches(id,organization_id,name) VALUES($1,$2,$3),($4,$5,$6)",
      [
        S.branchId,
        S.tenantId,
        "Synthetic branch",
        OTHER.branchId,
        OTHER.tenantId,
        "Synthetic other branch",
      ],
    );
    for (const [who, role] of [
      [principal, "principal"],
      [parent, "parent"],
      [driver, "maintenance"],
    ])
      await c.query(
        "INSERT INTO users(id,organization_id,branch_id,name,email,role) VALUES($1,$2,$3,$4,$5,$6)",
        [
          who,
          S.tenantId,
          S.branchId,
          "Synthetic user",
          `${who}@example.invalid`,
          role,
        ],
      );
    await c.query(
      "INSERT INTO academic_years(id,organization_id,branch_id,name,start_date,end_date,is_active) VALUES($1,$2,$3,$4,$5,$6,true)",
      [
        year,
        S.tenantId,
        S.branchId,
        "Synthetic year",
        "2026-04-01",
        "2027-03-31",
      ],
    );
    await c.query(
      "INSERT INTO classes(id,organization_id,branch_id,academic_year_id,grade,section) VALUES($1,$2,$3,$4,4,$5)",
      [classId, S.tenantId, S.branchId, year, "A"],
    );
    for (const student of [uid(100), uid(101)])
      await c.query(
        "INSERT INTO students(id,organization_id,branch_id,class_id,parent_id,name) VALUES($1,$2,$3,$4,$5,$6)",
        [student, S.tenantId, S.branchId, classId, parent, "Synthetic child"],
      );
    await c.query(
      "INSERT INTO staff(id,organization_id,branch_id,user_id,designation) VALUES($1,$2,$3,$4,$5)",
      [uid(10), S.tenantId, S.branchId, driver, "Synthetic driver"],
    );
    await c.query(
      "INSERT INTO auth_sessions(id,user_id,refresh_token_hash,expires_at) VALUES($1,$2,$3,now()+interval '1 day')",
      [sessionId, parent, hash(crypto.randomBytes(32))],
    );
    assert.equal(
      (await c.query("SELECT count(*) FROM stopiq_outbox")).rows[0].count,
      "0",
      "default OFF captures nothing",
    );
    await c.query("SELECT stopiq_enroll_branch($1,$2)", [
      S.tenantId,
      S.branchId,
    ]);
    for (const [who, role, erpRole] of [
      [parent, "parent", "parent"],
      [driver, "driver", "maintenance"],
    ])
      await c.query(
        "INSERT INTO stopiq_transport_memberships(organization_id,branch_id,subject,role,erp_role_at_grant,granted_by) VALUES($1,$2,$3,$4,$5,$6)",
        [S.tenantId, S.branchId, who, role, erpRole, principal],
      );
    for (const stop of ["stop-1", "stop-2"])
      await c.query(
        "INSERT INTO stopiq_route_stops(organization_id,branch_id,academic_year_id,route_id,stop_id,revision,reviewed_by) VALUES($1,$2,$3,$4,$5,1,$6)",
        [S.tenantId, S.branchId, year, "route-1", stop, principal],
      );
    await c.query(
      "INSERT INTO stopiq_service_credentials(key_id,principal_id,secret_hash,capabilities,not_before,expires_at,created_by) VALUES($1,$2,$3,$4,now(),now()+interval '1 hour',$5)",
      [
        "synthetic",
        principal,
        hash(secret),
        [
          "transport.read",
          "transport.assignment.write",
          "transport.identity.read",
        ],
        principal,
      ],
    );
    await c.query("INSERT INTO stopiq_credential_scopes VALUES($1,$2,$3)", [
      "synthetic",
      S.tenantId,
      S.branchId,
    ]);
    await c.query("SELECT stopiq_enable_capture()");

    const store = new PgStopiqStore(async (fn) => {
      const client = await pool.connect();
      try {
        return await fn(client);
      } finally {
        client.release();
      }
    });
    const adminSession = uid(70);
    await c.query(
      "INSERT INTO auth_sessions(id,user_id,refresh_token_hash,expires_at) VALUES($1,$2,$3,now()+interval '1 day')",
      [adminSession, principal, hash("syntheticadmin")],
    );
    const auth = new AuthService({});
    const token = auth.signAccessToken({ id: principal }, adminSession);
    const express = require("express"),
      app = express();
    mountStopiq(app, {
      store,
      sign: signing.sign,
      env: { STOPIQ_ENABLED: "true", STOPIQ_ACCESS_ENABLED: "true" },
    });
    const server = app.listen(0, "127.0.0.1");
    await new Promise((r) => server.once("listening", r));
    t.after(() => new Promise((r) => server.close(r)));
    const origin = `http://127.0.0.1:${server.address().port}`;
    const call = (suffix, body, scope = S, bearer = token, headers = {}) =>
      fetch(
        `${origin}${PREFIX}/tenants/${scope.tenantId}/branches/${scope.branchId}${suffix}`,
        {
          method: body ? "POST" : "GET",
          headers: {
            authorization: `Bearer ${bearer}`,
            "content-type": "application/json",
            ...headers,
          },
          ...(body ? { body: JSON.stringify(body) } : {}),
        },
      );
    let registered;
    await t.test(
      "default-off DB gate; admin has no transport membership requirement",
      async () => {
        assert.equal((await call("/access")).status, 403);
        await c.query("UPDATE stopiq_access_control SET access_enabled=true");
        await c.query("SELECT stopiq_sync_parents($1,$2)", [
          S.tenantId,
          S.branchId,
        ]);
        assert.equal((await call("/access")).status, 200);
      },
    );
    await t.test("cross-organization and non-admin attempts fail", async () => {
      assert.equal((await call("/access", undefined, OTHER)).status, 403);
      assert.equal(
        (
          await call(
            "/access",
            undefined,
            S,
            auth.signAccessToken({ id: parent }, sessionId),
          )
        ).status,
        403,
      );
      assert.equal(
        (
          await call("/access/grants", {
            subject: parent,
            role: "parent",
            active: true,
          })
        ).status,
        422,
      );
    });
    await t.test(
      "register phone idempotently without an ERP user or primary role change",
      async () => {
        const body = { name: "Synthetic phone driver", phone: "+15555550123" };
        const response = await call("/access/drivers", body);
        assert.equal(response.status, 200, await response.clone().text());
        registered = await response.json();
        assert.equal(registered.role, "driver");
        assert.equal(registered.active, true);
        assert.equal(
          (await (await call("/access/drivers", body)).json()).subject,
          registered.subject,
        );
        assert.equal(
          (
            await c.query("SELECT count(*) FROM users WHERE id=$1", [
              registered.subject,
            ])
          ).rows[0].count,
          "0",
        );
      },
    );
    await t.test(
      "actual StopIQ HTTP gateway gets purpose-signed driver assertion; foreign scope rejected",
      async () => {
        const { HttpErpGateway } = require(
          path.resolve(__dirname, "../../../StopIq/functions/lib/erp/http"),
        );
        const gateway = new HttpErpGateway({
          baseUrl: origin,
          credentialId: "synthetic",
          serviceCredential: secret,
          scopes: [S, OTHER],
        });
        const jwt = await gateway.driverAssertion(S, "+15555550123");
        const data = JSON.parse(Buffer.from(jwt.split(".")[1], "base64url"));
        assert.equal(data.identity.subject, registered.subject);
        assert.equal(data.kind, "identity");
        await assert.rejects(() =>
          gateway.driverAssertion(OTHER, "+15555550123"),
        );
      },
    );
    await t.test(
      "assignment atomically auto-grants parent, siblings preserve grant, last removal revokes",
      async () => {
        const link = (studentId) => ({
          studentId,
          academicYearId: year,
          routeId: "route-1",
          pickupStopId: "stop-1",
          dropStopId: "stop-2",
          status: "active",
        });
        const assign = (links, key) =>
          call("/transport-assignments", { links }, S, secret, {
            "x-stopiq-key-id": "synthetic",
            "idempotency-key": key,
          });
        const current = async () =>
          (
            await c.query("SELECT stopiq_read_identity($1,$2,$3) AS state", [
              S.tenantId,
              S.branchId,
              parent,
            ])
          ).rows[0].state;
        assert.equal((await current()).active, false);
        assert.equal(
          (await assign([link(uid(100)), link(uid(101))], "b3-add")).status,
          200,
        );
        assert.equal((await current()).guardianLinks.length, 2);
        assert.equal((await current()).active, true);
        assert.equal(
          (
            await assign(
              [{ ...link(uid(100)), status: "inactive" }],
              "b3-remove-one",
            )
          ).status,
          200,
        );
        assert.equal((await current()).guardianLinks.length, 1);
        assert.equal((await current()).active, true);
        assert.equal(
          (
            await assign(
              [{ ...link(uid(101)), status: "inactive" }],
              "b3-remove-last",
            )
          ).status,
          200,
        );
        assert.equal((await current()).active, false);
        const counts = async () =>
          (
            await c.query(
              "SELECT (SELECT count(*) FROM stopiq_outbox) AS outbox,(SELECT count(*) FROM stopiq_transport_commands) AS commands",
            )
          ).rows[0];
        const before = await counts();
        await c.query("BEGIN");
        await c.query("UPDATE stopiq_student_transport SET status='active'");
        assert.equal((await current()).active, true);
        await c.query("ROLLBACK");
        assert.equal((await current()).active, false);
        assert.deepEqual(await counts(), before);
      },
    );
    await require('./b5-drill.cjs')({t,c,store,S,OTHER,principal,origin,token,secret,signing});
    await require('./b31-drill.cjs')({t,c,store,S,subject:registered.subject,signing});
    await t.test(
      "revocation and regrant change authority; deactivated ERP users cannot assert",
      async () => {
        assert.equal(
          (
            await call("/access/grants", {
              subject: registered.subject,
              role: "driver",
              active: false,
            })
          ).status,
          200,
        );
        assert.equal(
          (
            await call(
              "/identity/driver-assertions",
              { phone: "+15555550123" },
              S,
              secret,
              { "x-stopiq-key-id": "synthetic" },
            )
          ).status,
          403,
        );
        const result = await call("/access/grants", {
          subject: driver,
          role: "transport_admin",
          active: true,
        });
        assert.equal(result.status, 200);
        await c.query("UPDATE users SET phone='+15555550124' WHERE id=$1",[driver]);
        assert.equal((await call('/access/grants',{subject:driver,role:'driver',active:true})).status,200);
        await c.query("INSERT INTO auth_sessions(id,user_id,refresh_token_hash,expires_at) VALUES($1,$2,$3,now()+interval '1 day')",[uid(71),driver,hash('synthetic-driver-session')]);
        const response=await fetch(origin+PREFIX+'/identity/assertions',{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+auth.signAccessToken({id:driver},uid(71))},body:JSON.stringify({})});
        assert.equal(response.status,403);assert.equal((await response.json()).error.code,'no_transport_access');
        await c.query("UPDATE users SET is_active=false WHERE id=$1", [driver]);
        assert.equal((await call('/access/grants',{subject:driver,role:'driver',active:true})).status,403);
        assert.equal((await call('/identity/driver-assertions',{phone:'+15555550124'},S,secret,{'x-stopiq-key-id':'synthetic'})).status,403);
        assert.equal(
          (
            await c.query("SELECT stopiq_read_identity($1,$2,$3) AS state", [
              S.tenantId,
              S.branchId,
              driver,
            ])
          ).rows[0].state.active,
          false,
        );
        await c.query("UPDATE users SET is_active=false WHERE id=$1", [
          principal,
        ]);
        assert.equal((await call("/access")).status, 403);
      },
    );
    await t.test(
      "rollback restores B2.1 functions and leaves ERP data intact",
      async () => {
        await c.query(fs.readFileSync(path.join(dir,'rollback/024_stopiq_revocation_nudge.sql'),'utf8'));
        await c.query(
          fs.readFileSync(
            path.join(dir, "rollback/023_stopiq_access.sql"),
            "utf8",
          ),
        );
        assert.equal(
          (await c.query("SELECT count(*) FROM students")).rows[0].count,
          "2",
        );
        assert.equal(
          (
            await c.query(
              "SELECT to_regclass('stopiq_driver_registrations') AS name",
            )
          ).rows[0].name,
          null,
        );
      },
    );
  },
);
