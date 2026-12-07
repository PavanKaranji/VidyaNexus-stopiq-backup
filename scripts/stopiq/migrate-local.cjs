// Applies ONLY B2 forward/rollback SQL to a confirmed, local synthetic database.
const { Pool } = require("pg"),
  fs = require("node:fs"),
  path = require("node:path");
const { connection } = require("./operator.cjs");
async function main() {
  const action = process.argv[2];
  if (!["up", "down"].includes(action)) throw Error("Use up or down");
  const pool = new Pool({
    connectionString: connection(process.env),
    ssl: false,
    connectionTimeoutMillis: 2000,
  });
  try {
    const c = await pool.connect();
    try {
      await c.query("BEGIN");
      const paths =
        action === "up"
          ? [
              "020_stopiq_transport.sql",
              "021_stopiq_capture.sql",
              "022_stopiq_read_identity.sql",
              "023_stopiq_access.sql",
              "024_stopiq_revocation_nudge.sql",
            ]
          : [
              "rollback/024_stopiq_revocation_nudge.sql",
              "rollback/023_stopiq_access.sql",
              "rollback/022_stopiq_read_identity.sql",
              "rollback/021_stopiq_capture.sql",
              "rollback/020_stopiq_transport.sql",
            ];
      for (const p of paths)
        await c.query(
          fs.readFileSync(
            path.resolve(__dirname, "../../server/neon-api/migrations", p),
            "utf8",
          ),
        );
      await c.query("COMMIT");
      console.log(
        `Local synthetic B2 ${action} committed. No master-data rows changed.`,
      );
    } catch (e) {
      await c.query("ROLLBACK");
      throw e;
    } finally {
      c.release();
    }
  } finally {
    await pool.end();
  }
}
main().catch(() => {
  console.error(
    "Local B2 migration failed; transaction rolled back. Check local prerequisites.",
  );
  process.exitCode = 1;
});
