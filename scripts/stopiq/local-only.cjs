// Preload for tests. No credentials/env files and no non-loopback network destinations.
const net = require("node:net"),
  fs = require("node:fs");
const connect = net.Socket.prototype.connect;
net.Socket.prototype.connect = function (...args) {
  const options = net._normalizeArgs(args)[0];
  if (options.path) throw Error("Test socket paths disabled");
  const host = options.host ?? "localhost";
  if (!["localhost", "127.0.0.1", "::1", "[::1]"].includes(host))
    throw Error("Non-loopback test connection blocked");
  return connect.apply(this, args);
};
const read = fs.readFileSync;
fs.readFileSync = function (file, ...args) {
  if (typeof file === "string" && /(?:^|[/\\])\.env(?:\.[^/\\]+)?$/.test(file))
    throw Error("Real environment files disabled in tests");
  return read.call(this, file, ...args);
};
delete process.env.DATABASE_URL;
delete process.env.DATABASE_URL_DIRECT;
