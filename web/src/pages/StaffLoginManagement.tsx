export default function StaffLoginManagement() {
  return (
    <div>
      <h1 style={{ fontSize: 24, fontWeight: 800, color: '#1e293b', marginBottom: 8 }}>Staff Login Management</h1>
      <p style={{ color: '#475569', fontSize: 13, fontWeight: 600 }}>
        Staff login accounts are now managed through Firebase Authentication.
      </p>
      <div style={{
        marginTop: 24, background: 'rgba(30, 41, 59, 0.7)', backdropFilter: 'blur(10px)',
        borderRadius: 16, padding: 24,
        border: '1px solid rgba(99, 102, 241, 0.15)',
        color: '#64748b', fontSize: 14,
      }}>
        To manage staff logins, go to the Firebase Console → Authentication → Users. You can create, disable, or delete staff accounts there. Each Firebase user must have a matching <code style={{ color: '#818cf8' }}>firebase_uid</code> in the Data Connect users table.
      </div>
    </div>
  );
}
