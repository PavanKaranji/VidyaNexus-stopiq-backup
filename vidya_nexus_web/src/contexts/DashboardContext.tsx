import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { apiClient, API_CONFIG, getAccessToken } from '../lib/apiClient';
import { useAuth } from '../auth/useAuth';

interface DashboardStats {
    totalStudents: number;
    totalStaff: number;
    totalFees: number;
    collectedFees: number;
    pendingFees: number;
    overdueInvoices: number;
    academicYear: {
        id: string;
        name: string;
        startDate: string;
        endDate: string;
        isActive: boolean;
    } | null;
    recentMemos: Array<{
        id: string;
        title: string;
        priority: string;
        createdAt: string;
    }>;
}

interface DashboardContextValue {
    stats: DashboardStats;
    isLoading: boolean;
    error: string | null;
    refetch: () => Promise<void>;
}

const defaultStats: DashboardStats = {
    totalStudents: 0,
    totalStaff: 0,
    totalFees: 0,
    collectedFees: 0,
    pendingFees: 0,
    overdueInvoices: 0,
    academicYear: null,
    recentMemos: [],
};

const DashboardContext = createContext<DashboardContextValue | undefined>(undefined);

export function DashboardProvider({ children }: { children: ReactNode }) {
    const { user } = useAuth();
    const [stats, setStats] = useState<DashboardStats>(defaultStats);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchDashboardData = useCallback(async () => {
        const token = getAccessToken();
        if (!token || !user) {
            setIsLoading(false);
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            // Fetch students count
            let totalStudents = 0;
            try {
                const students = await apiClient.get<any[]>(API_CONFIG.endpoints.students);
                totalStudents = Array.isArray(students) ? students.length : 0;
            } catch {
                // Ignore - may not have permission
            }

            // Fetch invoice summary
            let totalFees = 0;
            let collectedFees = 0;
            let pendingFees = 0;
            let overdueInvoices = 0;
            try {
                const invoices = await apiClient.get<any[]>(API_CONFIG.endpoints.invoices);
                if (Array.isArray(invoices)) {
                    totalFees = invoices.reduce((sum, inv) => sum + (inv.amount || 0), 0);
                    collectedFees = invoices.reduce((sum, inv) => sum + (inv.paidAmount || 0), 0);
                    pendingFees = totalFees - collectedFees;
                    overdueInvoices = invoices.filter(
                        (inv) => new Date(inv.dueDate) < new Date() && inv.paidAmount < inv.amount
                    ).length;
                }
            } catch {
                // Ignore
            }

            // Fetch academic year
            let academicYear = null;
            try {
                const years = await apiClient.get<any[]>(`${API_CONFIG.endpoints.academicYears}?branchId=${user.branchId}`);
                academicYear = Array.isArray(years) ? years.find((y: any) => y.isActive) || null : null;
            } catch {
                // Ignore
            }

            // Fetch memos
            let recentMemos: any[] = [];
            try {
                const memos = await apiClient.get<any[]>(API_CONFIG.endpoints.memos);
                recentMemos = Array.isArray(memos) ? memos.slice(0, 5) : [];
            } catch {
                // Ignore
            }

            setStats({
                totalStudents,
                totalStaff: 0, // Would need separate endpoint
                totalFees,
                collectedFees,
                pendingFees,
                overdueInvoices,
                academicYear,
                recentMemos,
            });
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load dashboard data');
        } finally {
            setIsLoading(false);
        }
    }, [user]);

    useEffect(() => {
        fetchDashboardData();
    }, [fetchDashboardData]);

    const value = useMemo<DashboardContextValue>(
        () => ({
            stats,
            isLoading,
            error,
            refetch: fetchDashboardData,
        }),
        [stats, isLoading, error, fetchDashboardData]
    );

    return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>;
}

export function useDashboard() {
    const context = useContext(DashboardContext);
    if (!context) {
        throw new Error('useDashboard must be used within a DashboardProvider');
    }
    return context;
}
