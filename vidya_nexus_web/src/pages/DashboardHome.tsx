import { useEffect, useState } from 'react';
import { PieChart, TrendingUp, AlertCircle, Users, GraduationCap, Calendar, Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/useAuth';
import { apiClient, API_CONFIG, getAccessToken } from '../lib/apiClient';

interface DashboardStats {
  totalStudents: number;
  totalFees: number;
  collectedFees: number;
  pendingFees: number;
  overdueInvoices: number;
  academicYear: string;
  recentMemos: Array<{ id: string; title: string; priority: string }>;
}

export default function DashboardHome() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats>({
    totalStudents: 0,
    totalFees: 0,
    collectedFees: 0,
    pendingFees: 0,
    overdueInvoices: 0,
    academicYear: '',
    recentMemos: [],
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      const token = getAccessToken();
      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        // Fetch students
        let totalStudents = 0;
        try {
          const students = await apiClient.get<any[]>(API_CONFIG.endpoints.students);
          totalStudents = Array.isArray(students) ? students.length : 0;
        } catch { /* ignore */ }

        // Fetch invoices
        let totalFees = 0, collectedFees = 0, overdueInvoices = 0;
        try {
          const invoices = await apiClient.get<any[]>(API_CONFIG.endpoints.invoices);
          if (Array.isArray(invoices)) {
            totalFees = invoices.reduce((sum, inv) => sum + (inv.amount || 0), 0);
            collectedFees = invoices.reduce((sum, inv) => sum + (inv.paidAmount || 0), 0);
            overdueInvoices = invoices.filter(
              (inv) => new Date(inv.dueDate) < new Date() && inv.paidAmount < inv.amount
            ).length;
          }
        } catch { /* ignore */ }

        // Fetch academic year
        let academicYear = '';
        try {
          const years = await apiClient.get<any[]>(`${API_CONFIG.endpoints.academicYears}?branchId=${user?.branchId}`);
          const active = Array.isArray(years) ? years.find((y) => y.isActive) : null;
          academicYear = active?.name || '';
        } catch { /* ignore */ }

        // Fetch memos
        let recentMemos: any[] = [];
        try {
          const memos = await apiClient.get<any[]>(API_CONFIG.endpoints.memos);
          recentMemos = Array.isArray(memos) ? memos.slice(0, 3) : [];
        } catch { /* ignore */ }

        setStats({
          totalStudents,
          totalFees,
          collectedFees,
          pendingFees: totalFees - collectedFees,
          overdueInvoices,
          academicYear,
          recentMemos,
        });
      } catch (err) {
        console.error('Dashboard fetch error:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, [user?.branchId]);

  const collectionPercentage = stats.totalFees > 0
    ? Math.round((stats.collectedFees / stats.totalFees) * 100)
    : 0;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-br from-blue-50 via-white to-blue-50 p-6 border border-blue-100">
        <h1 className="text-2xl font-bold text-gray-900">School Dashboard</h1>
        <p className="mt-1 text-sm text-gray-600">
          Welcome back, {user?.name || 'User'}. Academic Year: <span className="font-semibold text-blue-600">{stats.academicYear || 'Not set'}</span>
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Students */}
        <div
          onClick={() => navigate('/students')}
          className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow cursor-pointer"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <GraduationCap className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{stats.totalStudents}</p>
              <p className="text-sm text-gray-500">Total Students</p>
            </div>
          </div>
        </div>

        {/* Total Fees */}
        <div
          onClick={() => navigate('/invoices')}
          className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow cursor-pointer"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <PieChart className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                ₹{Math.round(stats.totalFees / 1000)}K
              </p>
              <p className="text-sm text-gray-500">Total Fees</p>
            </div>
          </div>
        </div>

        {/* Collected */}
        <div
          onClick={() => navigate('/invoices')}
          className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow cursor-pointer"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{collectionPercentage}%</p>
              <p className="text-sm text-gray-500">Collection Rate</p>
            </div>
          </div>
          <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all"
              style={{ width: `${collectionPercentage}%` }}
            />
          </div>
        </div>

        {/* Overdue */}
        <div
          onClick={() => navigate('/invoices')}
          className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow cursor-pointer"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-red-100 rounded-lg">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{stats.overdueInvoices}</p>
              <p className="text-sm text-gray-500">Overdue Invoices</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Notices */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Bell className="w-5 h-5 text-blue-600" />
              Recent Notices
            </h2>
          </div>
          {stats.recentMemos.length > 0 ? (
            <div className="space-y-3">
              {stats.recentMemos.map((memo) => (
                <div key={memo.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className={`w-2 h-2 mt-2 rounded-full ${memo.priority === 'HIGH' ? 'bg-red-500' : 'bg-blue-500'}`} />
                  <div>
                    <p className="font-medium text-gray-900">{memo.title}</p>
                    <p className="text-xs text-gray-500">{memo.priority} priority</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-sm">No recent notices</p>
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => navigate('/students')}
              className="p-4 bg-blue-50 hover:bg-blue-100 rounded-lg text-left transition-colors"
            >
              <Users className="w-6 h-6 text-blue-600 mb-2" />
              <p className="font-medium text-gray-900">View Students</p>
            </button>
            <button
              onClick={() => navigate('/invoices')}
              className="p-4 bg-green-50 hover:bg-green-100 rounded-lg text-left transition-colors"
            >
              <PieChart className="w-6 h-6 text-green-600 mb-2" />
              <p className="font-medium text-gray-900">Manage Fees</p>
            </button>
            <button
              onClick={() => navigate('/assets')}
              className="p-4 bg-purple-50 hover:bg-purple-100 rounded-lg text-left transition-colors"
            >
              <Calendar className="w-6 h-6 text-purple-600 mb-2" />
              <p className="font-medium text-gray-900">Assets</p>
            </button>
            <button
              onClick={() => navigate('/academic-year')}
              className="p-4 bg-orange-50 hover:bg-orange-100 rounded-lg text-left transition-colors"
            >
              <Calendar className="w-6 h-6 text-orange-600 mb-2" />
              <p className="font-medium text-gray-900">Academic Year</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
