async function loadCallerContext(client, authContext) {
  const userId = typeof authContext === 'string' ?
    String(authContext).trim() :
    String(authContext?.userId ?? authContext?.uid ?? '').trim();

  if (userId) {
    const userResult = await client.query(
      `
        select u.id, u.role, u.branch_id, u.organization_id,
               coalesce(o.is_active, true) as organization_is_active,
               coalesce(b.is_active, true) as branch_is_active
        from users u
        left join organizations o on o.id = u.organization_id
        left join branches b on b.id = u.branch_id
        where u.id = $1::uuid
          and u.is_active = true
        limit 1
      `,
      [userId],
    );
    const user = userResult.rows[0];
    if (user) {
      if (isPlatformRole(user.role)) return user;
      if (user.organization_is_active === false || user.branch_is_active === false) return null;
      return user;
    }
  }

  return null;
}

function normalizeRole(value) {
  return String(value ?? '').trim().toLowerCase();
}

function isPlatformRole(role) {
  const normalized = normalizeRole(role);
  return normalized === 'platform_admin' ||
    normalized === 'super_admin';
}

module.exports = {
  loadCallerContext,
  normalizeRole,
  isPlatformRole,
};
