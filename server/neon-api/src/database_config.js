function verifiedDatabaseConfig(connectionString) {
  if (!connectionString) throw new Error('A PostgreSQL connection URL is required.');
  let url;
  try { url = new URL(connectionString); } catch { throw new Error('Invalid PostgreSQL connection URL.'); }
  if (!['postgres:', 'postgresql:'].includes(url.protocol) || !url.hostname) {
    throw new Error('A PostgreSQL TCP connection URL is required.');
  }
  // pg reparses connectionString after merging options. Remove every TLS override
  // so sslmode=require/libpq compatibility cannot weaken the explicit policy.
  for (const key of [...url.searchParams.keys()]) {
    if (key.toLowerCase().startsWith('ssl') || key.toLowerCase() === 'uselibpqcompat') url.searchParams.delete(key);
  }
  return {connectionString: url.href, ssl: {rejectUnauthorized: true}, enableChannelBinding: true};
}

module.exports = {verifiedDatabaseConfig};
