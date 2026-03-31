import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, UserPlus, Key, Trash2, Lock, CheckCircle } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import Card from '../components/Card';
import Toast, { ToastType } from '../components/Toast';
import { staffService } from '../lib/mockApi';
import { useAuth } from '../auth/useAuth';

interface StaffMember {
  id: string;
  staff_id: string;
  full_name: string;
  contact_email: string;
  role: string;
  department: string;
  has_login: boolean;
  username?: string;
  last_login?: string;
  status?: string;
}

const LOGIN_STORAGE_KEY = 'vidyanexus_staff_logins';

export default function StaffLoginManagement() {
  const navigate = useNavigate();
  const { hasPermission } = useAuth();
  const [staffList, setStaffList] = useState<StaffMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [logins, setLogins] = useState<Record<string, { username: string; lastLogin?: string; status?: string }>>({});

  const canManage = hasPermission('manageFaculty');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const raw = window.localStorage.getItem(LOGIN_STORAGE_KEY);
      if (raw) {
        setLogins(JSON.parse(raw));
      }
    } catch (error) {
      console.error('Failed to load stored logins', error);
      window.localStorage.removeItem(LOGIN_STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(LOGIN_STORAGE_KEY, JSON.stringify(logins));
  }, [logins]);

  const fetchStaffList = useCallback(async () => {
    setIsLoading(true);
    try {
      const staffData = await staffService.getAll();
      const staffWithLogins = staffData.map((staff) => {
        const login = logins[staff.id] ?? null;
        return {
          id: staff.id,
          staff_id: staff.staff_id,
          full_name: staff.full_name,
          contact_email: staff.email ?? `${staff.staff_id.toLowerCase()}@example.com`,
          role: staff.role,
          department: staff.department ?? 'General',
          has_login: !!login,
          username: login?.username,
          last_login: login?.lastLogin,
          status: login?.status ?? (login ? 'active' : 'not_created'),
        } as StaffMember;
      });
      setStaffList(staffWithLogins);
    } catch (error) {
      console.error('Error fetching staff:', error);
      setToast({ message: 'Failed to load staff list', type: 'error' });
    } finally {
      setIsLoading(false);
    }
  }, [logins]);

  useEffect(() => {
    fetchStaffList();
  }, [fetchStaffList]);

  if (!canManage) {
    return (
      <div className="min-h-screen bg-[var(--color-background)] p-6">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => navigate('/dashboard')}
            className="mb-4 flex items-center gap-2 text-gray-600 transition-colors hover:text-blue-600"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Dashboard</span>
          </button>
          <Card>
            <div className="py-12 text-center">
              <h2 className="mb-4 text-2xl font-bold text-gray-800">Access Restricted</h2>
              <p className="text-gray-600">You need elevated permissions to manage staff logins.</p>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  const handleCreateLogin = (staff: StaffMember) => {
    if (!canManage) {
      setToast({ message: 'Only Head of Department can create logins', type: 'error' });
      return;
    }

    if (logins[staff.id]) {
      setToast({ message: 'Login already exists for this staff member', type: 'error' });
      return;
    }

    const defaultPassword = `${staff.staff_id.toLowerCase()}@vidya`;
    setLogins((previous) => ({
      ...previous,
      [staff.id]: {
        username: staff.staff_id,
        status: 'active',
        lastLogin: new Date().toISOString(),
      },
    }));

    setToast({
      message: `Login created! Username: ${staff.staff_id}, Password: ${defaultPassword}`,
      type: 'success',
    });
  };

  const handleResetPassword = () => {
    if (!canManage || !selectedStaff) {
      setToast({ message: 'Only Head of Department can reset passwords', type: 'error' });
      return;
    }

    if (newPassword !== confirmPassword) {
      setToast({ message: 'Passwords do not match', type: 'error' });
      return;
    }

    if (newPassword.length < 6) {
      setToast({ message: 'Password must be at least 6 characters', type: 'error' });
      return;
    }

    setLogins((previous) => ({
      ...previous,
      [selectedStaff.id]: {
        username: selectedStaff.username ?? selectedStaff.staff_id,
        status: 'active',
        lastLogin: new Date().toISOString(),
      },
    }));

    setToast({
      message: `Password reset successfully for ${selectedStaff.full_name}`,
      type: 'success',
    });

    setShowResetModal(false);
    setNewPassword('');
    setConfirmPassword('');
    setSelectedStaff(null);
  };

  const handleDeleteLogin = (staff: StaffMember) => {
    if (!canManage) {
      setToast({ message: 'Only Head of Department can delete logins', type: 'error' });
      return;
    }

    if (!confirm(`Are you sure you want to delete login for ${staff.full_name}?`)) {
      return;
    }

    setLogins((previous) => {
      const updated = { ...previous };
      delete updated[staff.id];
      return updated;
    });

    setToast({ message: 'Login deleted successfully', type: 'success' });
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)] p-6">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div className="max-w-7xl mx-auto">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Dashboard</span>
        </button>

        <Breadcrumb items={[
          { label: 'Dashboard', href: '#' },
          { label: 'Admin', href: '#' },
          { label: 'Staff Login Management' }
        ]} />

        <div className="flex items-center justify-between mt-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Staff Login Management</h1>
            <p className="text-gray-600 mt-1">Create and manage staff login credentials</p>
          </div>
        </div>

        <Card>
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Staff Details
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Login Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Last Login
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {staffList.map((staff) => (
                    <tr key={staff.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-gray-900">{staff.full_name}</p>
                          <p className="text-sm text-gray-500">{staff.staff_id}</p>
                          <p className="text-sm text-gray-500">{staff.role} - {staff.department}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {staff.has_login ? (
                          <div>
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Active
                            </span>
                            <p className="text-sm text-gray-600 mt-1">Username: {staff.username}</p>
                          </div>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                            No Login
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {staff.last_login ? new Date(staff.last_login).toLocaleDateString() : 'Never'}
                      </td>
                      <td className="px-6 py-4 text-right text-sm font-medium">
                        <div className="flex items-center justify-end gap-2">
                          {!staff.has_login ? (
                            <button
                              onClick={() => handleCreateLogin(staff)}
                              disabled={!canManage}
                              className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
                            >
                              <UserPlus className="w-4 h-4 mr-1" />
                              Create Login
                            </button>
                          ) : (
                            <>
                              <button
                                onClick={() => {
                                  setSelectedStaff(staff);
                                  setShowResetModal(true);
                                }}
                                disabled={!canManage}
                                className="inline-flex items-center px-3 py-1.5 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:bg-gray-100 disabled:cursor-not-allowed"
                              >
                                <Key className="w-4 h-4 mr-1" />
                                Reset Password
                              </button>
                              <button
                                onClick={() => handleDeleteLogin(staff)}
                                disabled={!canManage}
                                className="inline-flex items-center px-3 py-1.5 border border-red-300 text-sm font-medium rounded-md text-red-700 bg-white hover:bg-red-50 disabled:bg-gray-100 disabled:cursor-not-allowed"
                              >
                                <Trash2 className="w-4 h-4 mr-1" />
                                Delete
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {staffList.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500">No staff members found</p>
                </div>
              )}
            </div>
          )}
        </Card>

        {!canManage && (
          <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">
              <Lock className="w-4 h-4 inline mr-1" />
              You need Head of Department privileges to create, reset, or delete staff logins.
            </p>
          </div>
        )}
      </div>

      {/* Reset Password Modal */}
      {showResetModal && selectedStaff && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Reset Password for {selectedStaff.full_name}
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  New Password
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter new password"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Confirm new password"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => {
                  setShowResetModal(false);
                  setNewPassword('');
                  setConfirmPassword('');
                  setSelectedStaff(null);
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleResetPassword}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Reset Password
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
