class PgAuthStore {
  constructor(client) {
    this.client = client;
  }

  async findUserByEmail(email) {
    const result = await this.client.query(
      `
        select u.id, u.email, u.name, u.role, u.organization_id, u.branch_id, u.password_hash,
               u.failed_login_count, u.locked_until, u.is_active, u.requires_password_setup,
               u.password_reset_required, u.password_set_at,
               coalesce(o.is_active, true) as organization_is_active,
               coalesce(b.is_active, true) as branch_is_active
        from users u
        left join organizations o on o.id = u.organization_id
        left join branches b on b.id = u.branch_id
        where lower(u.email::text) = lower($1::text)
        limit 1
      `,
      [email],
    );
    return result.rows[0] ?? null;
  }

  async findUserById(userId) {
    const result = await this.client.query(
      `
        select u.id, u.email, u.name, u.role, u.organization_id, u.branch_id, u.is_active,
               u.requires_password_setup, u.password_reset_required,
               coalesce(o.is_active, true) as organization_is_active,
               coalesce(b.is_active, true) as branch_is_active
        from users u
        left join organizations o on o.id = u.organization_id
        left join branches b on b.id = u.branch_id
        where u.id = $1::uuid
        limit 1
      `,
      [userId],
    );
    return result.rows[0] ?? null;
  }

  async countRecentFailedLogins({email, ipAddress, windowMinutes}) {
    const result = await this.client.query(
      `
        select
          count(*) filter (where lower(email) = lower($1))::integer as email_failures,
          count(*) filter (where $2::text is not null and ip_address = $2)::integer as ip_failures
        from login_attempts
        where success = false
          and created_at >= now() - ($3::int * interval '1 minute')
          and (lower(email) = lower($1) or ($2::text is not null and ip_address = $2))
      `,
      [email, ipAddress, windowMinutes],
    );
    return result.rows[0] ?? {email_failures: 0, ip_failures: 0};
  }

  async recordLoginAttempt({email, ipAddress, success, reason}) {
    await this.client.query(
      'insert into login_attempts (email, ip_address, success, reason) values ($1, $2, $3, $4)',
      [email, ipAddress ?? null, Boolean(success), reason ?? null],
    );
  }

  async recordFailedPassword(userId, {lock, lockMinutes}) {
    const result = await this.client.query(
      `
        update users
        set failed_login_count = failed_login_count + 1,
            locked_until = case
              when $2::boolean then now() + ($3::int * interval '1 minute')
              else locked_until
            end,
            updated_at = now()
        where id = $1::uuid
        returning failed_login_count, locked_until
      `,
      [userId, Boolean(lock), lockMinutes],
    );
    return result.rows[0];
  }

  async recordSuccessfulLogin(userId) {
    await this.client.query(
      `
        update users
        set failed_login_count = 0,
            locked_until = null,
            last_login_at = now(),
            updated_at = now()
        where id = $1::uuid
      `,
      [userId],
    );
  }

  async createSession({userId, refreshTokenHash, expiresAt, userAgent, ipAddress}) {
    const result = await this.client.query(
      `
        insert into auth_sessions (user_id, refresh_token_hash, expires_at, user_agent, ip_address)
        values ($1::uuid, $2, $3::timestamptz, $4, $5)
        returning id, user_id, expires_at
      `,
      [userId, refreshTokenHash, expiresAt, userAgent ?? null, ipAddress ?? null],
    );
    return result.rows[0];
  }

  async findSessionByRefreshHash(refreshTokenHash) {
    const result = await this.client.query(
      `
        select id, user_id, expires_at, revoked_at, rotated_at, superseded_by
        from auth_sessions
        where refresh_token_hash = $1
        limit 1
      `,
      [refreshTokenHash],
    );
    return result.rows[0] ?? null;
  }

  async rotateSession({oldSessionId, newSessionId, userId, refreshTokenHash, expiresAt, userAgent, ipAddress}) {
    await this.client.query('begin');
    try {
      const oldResult = await this.client.query(
        `
          select id, user_id, expires_at, revoked_at, rotated_at
          from auth_sessions
          where id = $1::uuid
          for update
        `,
        [oldSessionId],
      );
      const old = oldResult.rows[0];
      if (!old || old.user_id !== userId) {
        await this.client.query('rollback');
        return {inactive: true};
      }
      if (old.rotated_at) {
        await this.client.query('rollback');
        return {reuseDetected: true};
      }
      if (old.revoked_at || new Date(old.expires_at).getTime() <= Date.now()) {
        await this.client.query('rollback');
        return {inactive: true};
      }
      const inserted = await this.client.query(
        `
          insert into auth_sessions (id, user_id, refresh_token_hash, expires_at, user_agent, ip_address)
          values ($1::uuid, $2::uuid, $3, $4::timestamptz, $5, $6)
          returning id, user_id, expires_at
        `,
        [newSessionId, userId, refreshTokenHash, expiresAt, userAgent ?? null, ipAddress ?? null],
      );
      await this.client.query(
        `
          update auth_sessions
          set rotated_at = now(),
              superseded_by = $2::uuid,
              last_used_at = now()
          where id = $1::uuid
        `,
        [oldSessionId, newSessionId],
      );
      await this.client.query('commit');
      return inserted.rows[0];
    } catch (error) {
      await this.client.query('rollback');
      throw error;
    }
  }

  async revokeSession(sessionId, reason = 'logout') {
    await this.client.query(
      `
        update auth_sessions
        set revoked_at = coalesce(revoked_at, now()),
            revoked_reason = coalesce(revoked_reason, $2)
        where id = $1::uuid
      `,
      [sessionId, reason],
    );
  }

  async revokeAllSessionsForUser(userId, reason) {
    await this.client.query(
      `
        update auth_sessions
        set revoked_at = coalesce(revoked_at, now()),
            revoked_reason = coalesce(revoked_reason, $2)
        where user_id = $1::uuid
          and revoked_at is null
      `,
      [userId, reason],
    );
  }

  async reservePasswordEmailRequest({email, ipAddress}) {
    await this.client.query('begin');
    try {
      // Serialize requests sharing either key across API processes without new tables.
      for (const key of [`password-email:${email}`, `password-ip:${ipAddress ?? 'unknown'}`].sort()) {
        await this.client.query('select pg_advisory_xact_lock(hashtextextended($1,0))', [key]);
      }
      const {rows: [counts]} = await this.client.query(`select
        count(*) filter(where lower(email)=lower($1))::int as email_count,
        count(*) filter(where ip_address=$2)::int as ip_count
        from login_attempts where reason='password_email_request' and created_at>now()-interval '15 minutes'
        and (lower(email)=lower($1) or ip_address=$2)`, [email, ipAddress ?? null]);
      if (counts.email_count >= 5 || counts.ip_count >= 20) {
        const {ApiError} = require('./errors');
        throw new ApiError('resource-exhausted', 'Too many password email requests. Please try again later.', 429);
      }
      await this.recordLoginAttempt({email, ipAddress, success: true, reason: 'password_email_request'});
      await this.client.query('commit');
    } catch (error) {
      await this.client.query('rollback');
      throw error;
    }
  }

  async invalidatePasswordResetToken(id) {
    await this.client.query('update password_reset_tokens set used_at=coalesce(used_at,now()) where id=$1::uuid', [id]);
  }

  async createPasswordResetToken({userId, tokenHash, purpose, expiresAt, ipAddress, invitation}) {
    await this.client.query('begin');
    try {
      if (purpose === 'setup') {
        const {rows: [user]} = await this.client.query('select id, branch_id, role, is_active, password_hash, password_set_at from users where id=$1::uuid for update', [userId]);
        if (!user || !user.is_active || user.password_hash || user.password_set_at ||
            (invitation && (user.id !== invitation.userId || user.branch_id !== invitation.branchId || !['principal','administrator','accountant'].includes(user.role)))) {
          const {ApiError} = require('./errors');
          throw new ApiError('permission-denied', 'Only pending users of this branch can receive setup invitations.');
        }
        await this.client.query("update password_reset_tokens set used_at=now() where user_id=$1::uuid and purpose='setup' and used_at is null", [userId]);
      }
      const result = await this.client.query(
      `
        insert into password_reset_tokens (user_id, token_hash, purpose, expires_at, requested_ip)
        values ($1::uuid, $2, $3, $4::timestamptz, $5)
        returning id, expires_at
      `,
      [userId, tokenHash, purpose, expiresAt, ipAddress ?? null],
    );
      if (invitation) await this.client.query('insert into setup_invitation_audit (actor_id,target_user_id,branch_id,token_id) values ($1::uuid,$2::uuid,$3::uuid,$4::uuid)', [invitation.actorId,userId,invitation.branchId,result.rows[0].id]);
      await this.client.query('commit');
      return result.rows[0];
    } catch (error) {await this.client.query('rollback');throw error;}
  }

  async consumePasswordResetToken({tokenHash, purpose}, complete) {
    await this.client.query('begin');
    try {
      const {rows: [target]} = await this.client.query('select user_id from password_reset_tokens where token_hash=$1 and purpose=$2', [tokenHash,purpose]);
      if (!target) {await this.client.query('rollback');return null;}
      // All invitation issuance/completion locks the user first, then its tokens.
      const {rows: [user]} = await this.client.query('select is_active,password_hash,password_set_at from users where id=$1::uuid for update', [target.user_id]);
      if (!user?.is_active || (purpose === 'setup' && (user.password_hash || user.password_set_at))) {await this.client.query('rollback');return null;}
      const result = await this.client.query(
        `
          select id, user_id, expires_at, used_at
          from password_reset_tokens
          where token_hash = $1
            and purpose = $2
          for update
        `,
        [tokenHash, purpose],
      );
      const row = result.rows[0] ?? null;
      if (!row || row.used_at || new Date(row.expires_at).getTime() <= Date.now()) {
        await this.client.query('rollback');
        return null;
      }
      await this.client.query(
        'update password_reset_tokens set used_at = now() where id = $1::uuid',
        [row.id],
      );
      await complete(row.user_id);
      await this.client.query('commit');
      return row;
    } catch (error) {
      await this.client.query('rollback');
      throw error;
    }
  }

  async setUserPassword({userId, passwordHash}) {
    await this.client.query(
      `
        update users
        set password_hash = $2,
            password_hash_algorithm = 'argon2id',
            password_set_at = now(),
            requires_password_setup = false,
            password_reset_required = false,
            failed_login_count = 0,
            locked_until = null,
            updated_at = now()
        where id = $1::uuid
      `,
      [userId, passwordHash],
    );
  }
}

module.exports = {
  PgAuthStore,
};
