// Runs unchanged tracked ERP tests in a scrubbed, loopback-only environment, both feature states.
const { spawnSync, spawn } = require("node:child_process"),
  fs = require("node:fs"),
  path = require("node:path");
const root = path.resolve(__dirname, "../..");
const pkg = require("../../package.json");
const guard = path.join(__dirname, "local-only.cjs");
const logDir = process.env.STOPIQ_TEST_LOG_DIR ?? "/tmp/stopiq-b2-results";
fs.mkdirSync(logDir, { recursive: true });
async function main() {
  let failures = 0;
  for (const flag of ["false", "true"]) {
    const env = {
      PATH: process.env.PATH,
      NODE_ENV: "test",
      STOPIQ_ENABLED: flag,
      STOPIQ_ACCESS_ENABLED: flag,
      STOPIQ_OUTBOX_DELIVERY_ENABLED: "false",
      FCM_ENABLED: "false",
      NODE_OPTIONS: `--require=${guard}`,
    };
    for (const [name, command] of Object.entries(pkg.scripts).filter(
      ([name]) => name.startsWith("test:") && !name.startsWith("test:stopiq"),
    )) {
      const result = spawnSync(command, {
        cwd: root,
        env,
        shell: true,
        encoding: "utf8",
        timeout: 120000,
      });
      fs.writeFileSync(
        path.join(logDir, `${flag}-${name.replaceAll(":", "-")}.log`),
        `${result.stdout ?? ""}\n${result.stderr ?? ""}`,
      );
      console.log(
        `${flag} ${name}: ${result.status === 0 ? "PASS" : "FAIL"} (run on ${process.version})`,
      );
      if (result.status !== 0) failures++;
    }
    const school = spawnSync(
      process.execPath,
      ["--test", "scripts/school-routes-regression.mjs"],
      { cwd: root, env, encoding: "utf8", timeout: 120000 },
    );
    fs.writeFileSync(
      path.join(logDir, `${flag}-school-routes.log`),
      `${school.stdout ?? ""}\n${school.stderr ?? ""}`,
    );
    console.log(
      `${flag} school routes: ${school.status === 0 ? "PASS" : "FAIL"}`,
    );
    if (school.status !== 0) failures++;
    const web = spawnSync(process.execPath, ["scripts/test-fee-sync.mjs"], {
      cwd: path.join(root, "web"),
      env,
      encoding: "utf8",
      timeout: 120000,
    });
    fs.writeFileSync(
      path.join(logDir, `${flag}-web-fees.log`),
      `${web.stdout ?? ""}\n${web.stderr ?? ""}`,
    );
    console.log(`${flag} web:fees: ${web.status === 0 ? "PASS" : "FAIL"}`);
    if (web.status !== 0) failures++;
    // Start the real Express app without index.js, env loading, workers, or database access.
    const server = spawn(
      process.execPath,
      [
        "-e",
        "require('./server/neon-api/src/app').createApp().listen(0,'127.0.0.1',function(){console.log(this.address().port);})",
      ],
      { cwd: root, env, stdio: ["ignore", "pipe", "pipe"] },
    );
    try {
      const port = await new Promise((resolve, reject) => {
        const timeout = setTimeout(
          () => reject(Error("app startup timeout")),
          10000,
        );
        server.stdout.once("data", (chunk) => {
          clearTimeout(timeout);
          resolve(Number(String(chunk).trim()));
        });
        server.once("exit", () => {
          clearTimeout(timeout);
          reject(Error("app startup failed"));
        });
      });
      const structural = spawnSync(
        process.execPath,
        ["scripts/neon-api-structural-checks.mjs"],
        {
          cwd: root,
          env: { ...env, API_BASE_URL: `http://127.0.0.1:${port}` },
          encoding: "utf8",
          timeout: 120000,
        },
      );
      fs.writeFileSync(
        path.join(logDir, `${flag}-structural.log`),
        `${structural.stdout ?? ""}\n${structural.stderr ?? ""}`,
      );
      console.log(
        `${flag} API structural: ${structural.status === 0 ? "PASS" : "FAIL"}`,
      );
      if (structural.status !== 0) failures++;
    } catch (e) {
      console.log(`${flag} API structural: FAIL (${e.message})`);
      failures++;
    } finally {
      server.kill();
    }
  }
  console.log(`Failures: ${failures}. Logs: ${logDir}`);
  process.exitCode = failures ? 1 : 0;
}
main().catch((e) => {
  console.error(e.message);
  process.exitCode = 1;
});
