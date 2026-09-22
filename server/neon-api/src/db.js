const {Pool} = require('pg');
const {verifiedDatabaseConfig} = require('./database_config');

let pool;

function getPool() {
  if (!pool) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error('DATABASE_URL is required for the Neon API server.');
    }
    pool = new Pool({
      ...verifiedDatabaseConfig(connectionString),
      max: Number(process.env.DATABASE_POOL_MAX ?? 8),
      connectionTimeoutMillis: 10000,
    });
    pool.on('error', (error) => {
      console.warn('[db] idle client error', error.code || error.message);
    });
  }
  return pool;
}

async function withClient(action) {
  const client = await getPool().connect();
  try {
    return await action(client);
  } finally {
    client.release();
  }
}

module.exports = {
  getPool,
  withClient,
};
