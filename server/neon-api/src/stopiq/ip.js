const { BlockList, isIP } = require("node:net");
// No DNS lookup. Normalize mapped IPv4 and group IPv6 by /64 to resist address churn.
function address(value) {
  if (typeof value !== "string" || value.includes("%") || !isIP(value))
    return null;
  if (isIP(value) === 4) return { ip: value, family: "ipv4", bucket: value };
  const canonical = new URL(`http://[${value}]/`).hostname.slice(1, -1);
  const halves = canonical.split("::");
  const left = halves[0] ? halves[0].split(":") : [],
    right = halves.length === 2 && halves[1] ? halves[1].split(":") : [];
  const words =
    halves.length === 2
      ? [...left, ...Array(8 - left.length - right.length).fill("0"), ...right]
      : left;
  const nums = words.map((w) => parseInt(w, 16));
  if (nums.slice(0, 5).every((n) => n === 0) && nums[5] === 65535) {
    const ip = [nums[6] >> 8, nums[6] & 255, nums[7] >> 8, nums[7] & 255].join(
      ".",
    );
    return { ip, family: "ipv4", bucket: ip };
  }
  return {
    ip: canonical,
    family: "ipv6",
    bucket:
      nums
        .slice(0, 4)
        .map((n) => n.toString(16))
        .join(":") + "::/64",
  };
}
function ipPolicy(env = process.env) {
  const hops = env.TRUST_PROXY_HOPS ?? "0";
  if (!["0", "1"].includes(hops))
    throw Error(
      "StopIQ supports only direct or reviewed single-ingress proxy mode",
    );
  const trusted = new BlockList();
  if (hops === "1") {
    const cidrs = (env.STOPIQ_TRUSTED_INGRESS_CIDRS ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (!cidrs.length)
      throw Error("StopIQ proxy mode requires STOPIQ_TRUSTED_INGRESS_CIDRS");
    for (const cidr of cidrs) {
      const parts = cidr.split("/"),
        a = address(parts[0]);
      const bits = Number(parts[1]);
      if (
        parts.length !== 2 ||
        !a ||
        !/^\d+$/.test(parts[1]) ||
        !Number.isInteger(bits) ||
        bits < 1 ||
        bits > (a.family === "ipv4" ? 32 : 128)
      )
        throw Error("Invalid trusted ingress CIDR");
      trusted.addSubnet(a.ip, bits, a.family);
    }
  }
  return { hops: Number(hops), trusted };
}
function limiterIp(req, policy) {
  const peer = address(req.socket.remoteAddress);
  if (!peer) return "unknown-peer";
  if (policy.hops !== 1 || !policy.trusted.check(peer.ip, peer.family))
    return peer.bucket;
  const raw = req.headers["x-forwarded-for"];
  // Only the nearest entry appended/overwritten by the approved ingress is eligible.
  // Invalid/missing headers share the socket bucket; never trust the attacker-controlled left side.
  if (typeof raw !== "string" || raw.length > 2048) return peer.bucket;
  return address(raw.split(",").at(-1).trim())?.bucket ?? peer.bucket;
}
module.exports = { address, ipPolicy, limiterIp };
