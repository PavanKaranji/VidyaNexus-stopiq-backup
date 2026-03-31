# Vidyanexus cPanel Deployment Guide

## 📋 Prerequisites

Before starting deployment:

- [ ] cPanel account with SSH access
- [ ] MySQL 8.0+ available
- [ ] PHP 7.4+ with PDO MySQL extension
- [ ] At least 500MB disk space
- [ ] Domain with SSL certificate
- [ ] Backup of current Supabase data
- [ ] This migration package downloaded

---

## 🚀 STEP-BY-STEP DEPLOYMENT

### STEP 1: Create MySQL Database (5 minutes)

1. **Log into cPanel**
   - Navigate to your cPanel URL
   - Enter your credentials

2. **Create Database**
   - Go to **MySQL® Databases**
   - Under "Create New Database":
     - Name: `vidyanex_main`
     - Click **Create Database**
   - Note: cPanel will prefix with your username (e.g., `username_vidyanex_main`)

3. **Create Database User**
   - Under "MySQL Users" → "Add New User":
     - Username: `vidyanex_user`
     - Password: Click **Password Generator**
     - **SAVE THIS PASSWORD SECURELY**
     - Strength: Should be 100%
     - Click **Create User**

4. **Grant Privileges**
   - Under "Add User To Database":
     - User: Select `vidyanex_user`
     - Database: Select `vidyanex_main`
     - Click **Add**
   - On privileges page:
     - Check **ALL PRIVILEGES**
     - Click **Make Changes**

5. **Verify Database Connection**
   - Go to **phpMyAdmin** in cPanel
   - Select your database from left sidebar
   - You should see an empty database

**Credentials to Save**:
```
DB_HOST: localhost (or cpanel hostname)
DB_NAME: username_vidyanex_main (replace 'username')
DB_USER: username_vidyanex_user (replace 'username')
DB_PASS: <the generated password>
DB_PORT: 3306
```

---

### STEP 2: Import Database Schema (10 minutes)

#### Option A: Via phpMyAdmin (Recommended for beginners)

1. **Open phpMyAdmin**
   - cPanel → Databases section → phpMyAdmin

2. **Select Database**
   - Click `username_vidyanex_main` in left sidebar

3. **Import Schema**
   - Click **Import** tab at top
   - Click **Choose File**
   - Select `schema_mysql.sql` from migration folder
   - Scroll down, click **Go**
   - Wait for success message (green checkmark)

4. **Import Helper Views**
   - Repeat above for `views_and_helpers.sql`

5. **Import Sample Data** (Optional, for testing)
   - Repeat above for `seed_sample.sql`

6. **Verify Import**
   - Click database name in left sidebar
   - You should see 24 tables
   - Click "Browse" on `users` table
   - Should see 2 admin users

#### Option B: Via SSH (Advanced users)

```bash
# Connect to cPanel via SSH
ssh your_username@yourdomain.com

# Navigate to home directory
cd ~

# Upload files (use FileZilla/WinSCP or wget)
# Then import:

mysql -u username_vidyanex_user -p username_vidyanex_main < schema_mysql.sql
mysql -u username_vidyanex_user -p username_vidyanex_main < views_and_helpers.sql
mysql -u username_vidyanex_user -p username_vidyanex_main < seed_sample.sql

# Enter your database password when prompted
```

**Verification Query**:
```sql
-- Run in phpMyAdmin SQL tab
SELECT COUNT(*) as table_count
FROM information_schema.tables
WHERE table_schema = 'username_vidyanex_main';

-- Should return: table_count = 24
```

---

### STEP 3: Upload PHP Backend Files (15 minutes)

#### Using File Manager (Easiest):

1. **Compress Backend Files Locally**
   - On your computer, zip the `php-backend` folder
   - Name it: `vidyanexus-backend.zip`

2. **Upload via File Manager**
   - cPanel → File Manager
   - Navigate to `public_html`
   - Click **Upload** (top right)
   - Select `vidyanexus-backend.zip`
   - Wait for upload to complete

3. **Extract Files**
   - Right-click `vidyanexus-backend.zip`
   - Select **Extract**
   - Extract to: `public_html/`
   - Click **Extract Files**

4. **Rename Folder** (optional)
   - Right-click `php-backend` folder
   - Rename to `api`

**Final Structure**:
```
public_html/
└── api/
    ├── includes/
    │   ├── config.php
    │   ├── db.php
    │   ├── auth_helper.php
    │   └── permissions.php
    ├── public/
    │   └── index.php
    └── api/
        ├── auth.php
        ├── students.php
        └── ... (other endpoints)
```

#### Using FTP (Alternative):

1. **Use FileZilla or WinSCP**
   - Host: ftp.yourdomain.com (or provided FTP host)
   - Username: Your cPanel username
   - Password: Your cPanel password
   - Port: 21

2. **Navigate to Remote Directory**
   - Remote path: `/public_html/`

3. **Upload Files**
   - Drag `php-backend` folder from local to remote
   - Wait for transfer to complete
   - Rename to `api` if desired

---

### STEP 4: Configure Application Settings (10 minutes)

1. **Edit config.php**
   - File Manager → Navigate to `public_html/api/includes/`
   - Right-click `config.php` → **Edit**

2. **Update Database Settings** (Lines 14-19):
   ```php
   define('DB_HOST', 'localhost');
   define('DB_NAME', 'username_vidyanex_main');  // ← Your actual DB name
   define('DB_USER', 'username_vidyanex_user');  // ← Your actual DB user
   define('DB_PASS', 'YOUR_SAVED_PASSWORD_HERE'); // ← Paste saved password
   define('DB_PORT', 3306);
   define('DB_CHARSET', 'utf8mb4');
   ```

3. **Generate JWT Secret**
   - Option A: Use online generator (search "random string generator")
   - Option B: Use command: `openssl rand -base64 32`
   - Copy the generated string

4. **Update Security Settings** (Lines 25-30):
   ```php
   define('JWT_SECRET', 'PASTE_YOUR_GENERATED_SECRET_HERE');
   define('APP_ENV', 'production');
   define('APP_DEBUG', false);  // IMPORTANT: Set to false
   define('APP_URL', 'https://yourdomain.com');  // ← Your domain
   ```

5. **Update Upload Path** (Lines 38-40):
   ```php
   define('UPLOAD_PATH', '/home/your_cpanel_username/uploads');
   define('UPLOAD_URL', 'https://yourdomain.com/uploads');
   ```

6. **Update Email Settings** (Lines 48-53) - Optional:
   ```php
   define('SMTP_HOST', 'mail.yourdomain.com');
   define('SMTP_USERNAME', 'noreply@yourdomain.com');
   define('SMTP_PASSWORD', 'your_email_password');
   ```

7. **Save Changes**
   - Click **Save Changes** (top right)
   - Close editor

---

### STEP 5: Set File Permissions (5 minutes)

**Correct Permissions**:
- Directories: `755` (rwxr-xr-x)
- PHP Files: `644` (rw-r--r--)
- Writable directories: `755` or `775`

1. **Via File Manager**:
   - Select `api` folder
   - Right-click → **Change Permissions**
   - Set to `755`
   - Check **Recurse into subdirectories**
   - Click **Change Permissions**

2. **For Individual Files** (if needed):
   - Right-click file → **Change Permissions**
   - Directories: `755`
   - PHP files: `644`

3. **Create Upload Directory**:
   - Navigate to `/home/your_cpanel_username/`
   - Click **+ Folder**
   - Name: `uploads`
   - Set permissions: `755`

4. **Create Logs Directory**:
   - Same location
   - Name: `logs`
   - Permissions: `755`

---

### STEP 6: Configure URL Rewriting (10 minutes)

1. **Check if .htaccess exists**
   - File Manager → `public_html`
   - Look for `.htaccess` file
   - If not visible, click **Settings** (top right) → Show Hidden Files

2. **Create/Edit .htaccess**
   - If exists: Right-click → Edit
   - If not: Click **+ File** → Name: `.htaccess`

3. **Add Rewrite Rules**:
   ```apache
   # Enable rewrite engine
   <IfModule mod_rewrite.c>
       RewriteEngine On
       RewriteBase /

       # Force HTTPS (recommended)
       RewriteCond %{HTTPS} off
       RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

       # API routing
       RewriteCond %{REQUEST_URI} ^/api/
       RewriteCond %{REQUEST_FILENAME} !-f
       RewriteCond %{REQUEST_FILENAME} !-d
       RewriteRule ^api/(.*)$ api/public/index.php [QSA,L]

       # Protect sensitive files
       <FilesMatch "(config\.php|\.env|\.sql|\.log)$">
           Order allow,deny
           Deny from all
       </FilesMatch>
   </IfModule>

   # Security headers
   <IfModule mod_headers.c>
       Header set X-Content-Type-Options "nosniff"
       Header set X-Frame-Options "SAMEORIGIN"
       Header set X-XSS-Protection "1; mode=block"
   </IfModule>

   # Disable directory browsing
   Options -Indexes

   # Set PHP settings
   php_value upload_max_filesize 10M
   php_value post_max_size 10M
   php_value memory_limit 256M
   php_value max_execution_time 300
   ```

4. **Save .htaccess**

---

### STEP 7: Enable HTTPS/SSL (10 minutes)

1. **Install SSL Certificate**
   - cPanel → **SSL/TLS Status**
   - Click **Run AutoSSL** (if available)
   - Wait for green checkmark next to your domain

   **OR**

   - cPanel → **Let's Encrypt SSL**
   - Select your domain
   - Click **Install**

2. **Verify HTTPS**
   - Visit: `https://yourdomain.com`
   - Should see padlock icon in browser

3. **Force HTTPS Redirect**
   - Already added in .htaccess above
   - Test by visiting: `http://yourdomain.com` (should redirect to https)

---

### STEP 8: Test Deployment (15 minutes)

1. **Test Database Connection**
   ```
   https://yourdomain.com/api/test-db
   ```
   **Expected Response**:
   ```json
   {
       "status": "success",
       "message": "Database connection successful",
       "test": {"test": "1"}
   }
   ```

2. **Test API Root**
   ```
   https://yourdomain.com/api/
   ```
   **Expected Response**:
   ```json
   {
       "name": "Vidyanexus",
       "version": "1.0.0",
       "status": "running"
   }
   ```

3. **Test Login Endpoint**
   - Use tool like **Postman** or **curl**:
   ```bash
   curl -X POST https://yourdomain.com/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"username":"admin","password":"vidya@123"}'
   ```
   **Expected Response**:
   ```json
   {
       "success": true,
       "token": "eyJ0eXAiOiJKV1QiLC...",
       "user": {
           "id": "...",
           "username": "admin",
           "user_type": "admin",
           ...
       }
   }
   ```

4. **Test Protected Endpoint**
   ```bash
   # Replace <token> with token from login response
   curl -X GET https://yourdomain.com/api/students \
     -H "Authorization: Bearer <token>"
   ```
   **Expected**: List of students (if sample data was imported)

---

### STEP 9: Change Default Passwords (5 minutes)

**CRITICAL SECURITY STEP**:

1. **Change Admin Password**
   - Log into application
   - Go to Settings → Change Password
   - Old: `vidya@123`
   - New: (strong password)

2. **Change Sample User Passwords**
   ```sql
   -- Run in phpMyAdmin
   UPDATE users
   SET password_hash = '$2y$10$YOUR_NEW_HASH_HERE',
       must_change_password = 1
   WHERE username LIKE 'sample%';
   ```

3. **Or Delete Sample Users**
   ```sql
   -- Run in phpMyAdmin (safer option)
   DELETE FROM users WHERE username LIKE 'sample%';
   DELETE FROM students WHERE student_id LIKE 'SAMPLE%';
   DELETE FROM staff WHERE staff_id LIKE 'SAMPLE%';
   ```

---

### STEP 10: Setup Automated Backups (10 minutes)

1. **Database Backup via Cron Job**
   - cPanel → **Cron Jobs**
   - Under "Add New Cron Job":
     - Common Settings: **Once Per Day** (3:00 AM)
     - Command:
     ```bash
     /usr/bin/mysqldump -u username_vidyanex_user -p'YOUR_DB_PASSWORD' username_vidyanex_main | gzip > /home/your_cpanel_username/backups/vidyanexus_$(date +\%Y\%m\%d).sql.gz
     ```
   - Click **Add New Cron Job**

2. **Create Backups Directory**
   - File Manager → Navigate to home directory
   - **+ Folder** → Name: `backups`
   - Permissions: `755`

3. **Cleanup Old Backups** (keep last 30 days)
   - Add another cron job (weekly):
   ```bash
   find /home/your_cpanel_username/backups/*.sql.gz -mtime +30 -delete
   ```

4. **Test Backup**
   - Wait for cron to run, or manually execute:
   ```bash
   # Via SSH
   cd ~/backups
   /usr/bin/mysqldump -u username_vidyanex_user -p username_vidyanex_main | gzip > test_backup.sql.gz
   ls -lh test_backup.sql.gz
   ```

---

## ✅ POST-DEPLOYMENT CHECKLIST

### Functionality Tests:
- [ ] Can login as admin
- [ ] Can create new student
- [ ] Can create new staff
- [ ] Can generate invoice
- [ ] Can upload file
- [ ] Parent can view only own student
- [ ] INR currency displays correctly (₹)
- [ ] All API endpoints return proper responses
- [ ] Error messages are generic (no stack traces)

### Security Tests:
- [ ] HTTPS is working (padlock icon)
- [ ] Cannot access /includes/ directory directly
- [ ] Cannot access .sql files via browser
- [ ] JWT secret is not default value
- [ ] Database password is strong
- [ ] Admin password is changed from default
- [ ] File uploads are validated
- [ ] SQL injection attempts are blocked (test with ' OR '1'='1)

### Performance Tests:
- [ ] Page loads in < 2 seconds
- [ ] Database queries are indexed
- [ ] No N+1 query problems
- [ ] Static assets are cached
- [ ] gzip compression enabled

### Monitoring Setup:
- [ ] Error logs are writable (`/home/username/logs/`)
- [ ] Check logs daily for errors
- [ ] Setup uptime monitoring (e.g., UptimeRobot)
- [ ] Setup backup verification (weekly)

---

## 🔧 TROUBLESHOOTING

### Issue: "Database connection failed"

**Solution**:
1. Check `config.php` credentials match cPanel MySQL Database
2. Verify database user has ALL PRIVILEGES
3. Test connection in phpMyAdmin
4. Check error log: `/home/username/logs/error.log`

### Issue: "404 Not Found" on API routes

**Solution**:
1. Verify `.htaccess` file exists in `/public_html/`
2. Check if mod_rewrite is enabled (ask hosting provider)
3. Test direct access: `https://yourdomain.com/api/public/index.php`
4. Check file permissions (755 for directories, 644 for files)

### Issue: "JWT token invalid"

**Solution**:
1. Verify JWT_SECRET is set in config.php
2. Check token is sent in header: `Authorization: Bearer <token>`
3. Token might be expired (default: 2 hours)
4. Re-login to get fresh token

### Issue: "Permission denied" errors

**Solution**:
1. Check file permissions (755 for dirs, 644 for files)
2. Verify `/home/username/uploads/` exists and is writable (755)
3. Verify `/home/username/logs/` exists and is writable (755)
4. Run: `chmod -R 755 /home/username/public_html/api/`

### Issue: "Cannot upload files"

**Solution**:
1. Check `UPLOAD_PATH` in config.php is correct absolute path
2. Create uploads directory if missing: `/home/username/uploads/`
3. Set permissions: `chmod 755 /home/username/uploads/`
4. Check PHP upload settings in `.htaccess`:
   ```apache
   php_value upload_max_filesize 10M
   php_value post_max_size 10M
   ```

### Issue: "Blank page" or "500 Internal Server Error"

**Solution**:
1. Check PHP error log: cPanel → **Errors**
2. Enable debug mode temporarily:
   - Edit `config.php`
   - Set `define('APP_DEBUG', true);`
   - Refresh page
   - Read error message
   - **DISABLE DEBUG MODE** after fixing

3. Common causes:
   - Syntax error in PHP file
   - Missing required extension (PDO MySQL)
   - File permissions incorrect
   - PHP version too old (need 7.4+)

### Issue: "Parent cannot see student data"

**Solution**:
1. Verify user type is 'parent' in database
2. Check `student_id` column in `users` table is set correctly
3. Verify `PermissionsHelper::canAccessEntity()` logic in code
4. Check API logs for permission denied errors

---

## 📊 MONITORING & MAINTENANCE

### Daily Tasks:
- Check error logs for critical issues
- Monitor disk space usage (backups can grow large)

### Weekly Tasks:
- Review backup files (ensure they're being created)
- Check database size (run: `SELECT table_schema, SUM(data_length + index_length) / 1024 / 1024 AS "Size (MB)" FROM information_schema.tables GROUP BY table_schema;`)
- Test backup restoration in staging

### Monthly Tasks:
- Update PHP dependencies (if using Composer)
- Review user access logs for suspicious activity
- Optimize database tables:
  ```sql
  OPTIMIZE TABLE students, staff, users, invoices;
  ```
- Rotate JWT secret (requires all users to re-login)

### Quarterly Tasks:
- Review and update SSL certificates
- Audit user permissions
- Performance optimization (check slow queries)

---

## 🆘 SUPPORT CONTACTS

### cPanel Support:
- Contact your hosting provider's support
- Most cPanel issues are hosting-specific

### Database Issues:
- phpMyAdmin documentation: https://docs.phpmyadmin.net/
- MySQL documentation: https://dev.mysql.com/doc/

### PHP Issues:
- PHP.net manual: https://www.php.net/manual/
- Check PHP version: Create file `info.php` with `<?php phpinfo(); ?>` and visit it

### Application Issues:
- Check error logs first: `/home/username/logs/`
- Review this README troubleshooting section
- Search error message online

---

## 📝 APPENDIX A: Manual SQL Queries

### Check User Roles:
```sql
SELECT username, user_type, status FROM users;
```

### Reset Admin Password:
```sql
-- New password: 'newpassword123'
-- Generate hash using: https://bcrypt-generator.com/
UPDATE users
SET password_hash = '$2y$10$<your_bcrypt_hash_here>',
    must_change_password = 0
WHERE username = 'admin';
```

### View All Tables:
```sql
SHOW TABLES;
```

### Check Database Size:
```sql
SELECT
    table_name,
    ROUND(((data_length + index_length) / 1024 / 1024), 2) AS "Size (MB)"
FROM information_schema.TABLES
WHERE table_schema = "username_vidyanex_main"
ORDER BY (data_length + index_length) DESC;
```

### Find Slow Queries:
```sql
-- Enable slow query log first
SET GLOBAL slow_query_log = 'ON';
SET GLOBAL long_query_time = 2; -- 2 seconds

-- View slow queries log file location
SHOW VARIABLES LIKE 'slow_query_log_file';
```

---

## 📝 APPENDIX B: Environment Variables

If your hosting supports `.env` files (Laravel-style), create `.env` in project root:

```env
# Database
DB_HOST=localhost
DB_NAME=username_vidyanex_main
DB_USER=username_vidyanex_user
DB_PASS=your_password_here
DB_PORT=3306

# App
APP_NAME=Vidyanexus
APP_ENV=production
APP_DEBUG=false
APP_URL=https://yourdomain.com

# Security
JWT_SECRET=your_random_secret_here
JWT_EXPIRY=7200
SESSION_LIFETIME=120

# Uploads
UPLOAD_PATH=/home/username/uploads
UPLOAD_MAX_SIZE=10485760

# Email
SMTP_HOST=mail.yourdomain.com
SMTP_PORT=587
SMTP_USERNAME=noreply@yourdomain.com
SMTP_PASSWORD=your_email_password
```

Then modify `config.php` to read from `.env` using a library like `vlucas/phpdotenv`.

---

**END OF CPANEL DEPLOYMENT GUIDE**

**Version**: 1.0.0
**Last Updated**: 2025-10-06
**Estimated Total Deployment Time**: 90-120 minutes
