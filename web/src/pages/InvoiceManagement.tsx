import { useCallback, useEffect, useState } from 'react';
import { useAuthContext } from '../auth/AuthProvider';
import { getFeeManagementWorkspace, type FeeConfigRecord } from '../services/feeApi';
import { useSetupRefresh } from '../hooks/useSetupRefresh';

export default function InvoiceManagement() {
  const { user } = useAuthContext();
  const [feeConfigs, setFeeConfigs] = useState<FeeConfigRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    if (!user?.branchId) {
      setFeeConfigs([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const data = await getFeeManagementWorkspace(user.branchId);
      setFeeConfigs(data.feeConfigs);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  }, [user?.branchId]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  useSetupRefresh(() => {
    void loadData();
  });

  const cardStyle: React.CSSProperties = {
    background: 'rgba(30, 41, 59, 0.7)', backdropFilter: 'blur(10px)',
    borderRadius: 16, padding: 24,
    border: '1px solid rgba(99, 102, 241, 0.15)',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
  };

  return (
    <div>
      <h1 style={{ fontSize: 24, fontWeight: 800, color: '#1e293b', marginBottom: 8 }}>Fee Management</h1>
      <p style={{ color: '#475569', fontSize: 13, fontWeight: 600, marginBottom: 24 }}>
        Fee invoices are managed per academic year. View active fee configurations below.
      </p>

      {loading ? <p style={{ color: '#64748b' }}>Loading…</p> : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {feeConfigs.length === 0 ? (
            <div style={cardStyle}><p style={{ color: '#64748b' }}>No fee configurations found.</p></div>
          ) : feeConfigs.map(f => (
            <div key={f.id} style={{ ...cardStyle, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ color: '#f1f5f9', fontSize: 16, fontWeight: 600 }}>{f.name}</span>
                <span style={{ color: '#94a3b8', fontSize: 13, marginLeft: 12 }}>
                  ₹{f.amount.toLocaleString('en-IN')} / {f.frequency}
                </span>
              </div>
              <span style={{
                padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 600,
                background: f.isActive ? 'rgba(16,185,129,0.2)' : 'rgba(100,116,139,0.2)',
                color: f.isActive ? '#34d399' : '#94a3b8',
              }}>
                {f.isActive ? 'ACTIVE' : 'INACTIVE'}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
