/**
 * API Services for Vidya Nexus Web Dashboard
 * These services connect to the NestJS backend
 */
import { apiClient, API_CONFIG, setAccessToken, setRefreshToken, clearTokens, getRefreshToken } from './apiClient';
import type { Role } from '../auth/roles';

// ====================
// Type Definitions
// ====================

export interface LoginResponse {
    accessToken: string;
    refreshToken: string;
    expiresIn: string;
    user: {
        id: string;
        name: string;
        email: string;
        role: string;
        branchId: string;
        branchName: string;
        organizationName: string;
    };
}

export interface StudentRecord {
    id: string;
    admissionNo: string;
    fullName: string;
    dateOfBirth?: string;
    gender?: string;
    bloodGroup?: string;
    address?: string;
    enrollment?: {
        id: string;
        rollNumber?: string;
        status: string;
        classSection: {
            id: string;
            section: string;
            grade: { label: string };
        };
    };
}

export interface AttendanceRecord {
    id: string;
    studentId: string;
    date: string;
    status: 'PRESENT' | 'ABSENT';
    notes?: string;
}

export interface Invoice {
    id: string;
    invoiceNo: string;
    type: 'RECEIVABLE' | 'PAYABLE';
    amount: number;
    paidAmount: number;
    dueDate: string;
    status: 'PENDING' | 'PAID' | 'OVERDUE';
    description?: string;
    student?: { id: string; fullName: string };
    payments: Array<{
        id: string;
        amount: number;
        method: string;
        paymentDate: string;
    }>;
}

export interface Memo {
    id: string;
    title: string;
    content: string;
    priority: 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT';
    createdAt: string;
    sender: { id: string; name: string };
    acknowledged?: boolean;
    acknowledgedAt?: string;
}

// ====================
// Auth Service
// ====================

export const authService = {
    async login(email: string, password: string): Promise<LoginResponse> {
        const response = await apiClient.post<LoginResponse>(
            API_CONFIG.endpoints.auth.login,
            { email, password },
            false
        );

        setAccessToken(response.accessToken);
        setRefreshToken(response.refreshToken);

        return response;
    },

    async register(data: {
        name: string;
        email: string;
        password: string;
        branchId: string;
        role: string;
    }): Promise<LoginResponse> {
        const response = await apiClient.post<LoginResponse>(
            API_CONFIG.endpoints.auth.register,
            data,
            false
        );

        setAccessToken(response.accessToken);
        setRefreshToken(response.refreshToken);

        return response;
    },

    async refreshToken(): Promise<string> {
        const refreshToken = getRefreshToken();
        if (!refreshToken) throw new Error('No refresh token available');

        const response = await apiClient.post<LoginResponse>(
            API_CONFIG.endpoints.auth.refresh,
            { refreshToken },
            false
        );

        setAccessToken(response.accessToken);
        setRefreshToken(response.refreshToken);

        return response.accessToken;
    },

    async logout(): Promise<void> {
        try {
            const refreshToken = getRefreshToken();
            if (refreshToken) {
                await apiClient.post(API_CONFIG.endpoints.auth.logout, { refreshToken });
            }
        } catch {
            // Ignore errors during logout
        } finally {
            clearTokens();
        }
    },

    async getCurrentUser() {
        return apiClient.get<LoginResponse['user']>(API_CONFIG.endpoints.auth.me);
    },
};

// ====================
// Student Service
// ====================

export const studentApiService = {
    async getAll(academicYearId: string, classSectionId?: string): Promise<StudentRecord[]> {
        const params = new URLSearchParams({ academicYearId });
        if (classSectionId) params.append('classSectionId', classSectionId);

        return apiClient.get<StudentRecord[]>(`${API_CONFIG.endpoints.students}?${params}`);
    },

    async getById(id: string): Promise<StudentRecord> {
        return apiClient.get<StudentRecord>(`${API_CONFIG.endpoints.students}/${id}`);
    },

    async create(data: Omit<StudentRecord, 'id' | 'enrollment'>): Promise<StudentRecord> {
        return apiClient.post<StudentRecord>(API_CONFIG.endpoints.students, data);
    },

    async enroll(data: {
        studentId: string;
        academicYearId: string;
        classSectionId: string;
        rollNumber?: string;
    }) {
        return apiClient.post(`${API_CONFIG.endpoints.students}/enroll`, data);
    },
};

// ====================
// Attendance Service
// ====================

export const attendanceApiService = {
    async getByDate(academicYearId: string, classSectionId: string, date: string) {
        const params = new URLSearchParams({ academicYearId, classSectionId, date });
        return apiClient.get<AttendanceRecord[]>(`${API_CONFIG.endpoints.attendance}/by-date?${params}`);
    },

    async markBulk(data: {
        academicYearId: string;
        classSectionId: string;
        date: string;
        records: Array<{ studentId: string; status: string }>;
    }) {
        return apiClient.post(`${API_CONFIG.endpoints.attendance}/bulk`, data);
    },

    async getSummary(studentId: string, academicYearId: string) {
        const params = new URLSearchParams({ academicYearId });
        return apiClient.get<{ present: number; absent: number; percentage: number }>(
            `${API_CONFIG.endpoints.attendance}/summary/${studentId}?${params}`
        );
    },
};

// ====================
// Invoice Service
// ====================

export const invoiceApiService = {
    async getAll(academicYearId: string, type?: string, status?: string): Promise<Invoice[]> {
        const params = new URLSearchParams({ academicYearId });
        if (type) params.append('type', type);
        if (status) params.append('status', status);

        return apiClient.get<Invoice[]>(`${API_CONFIG.endpoints.invoices}?${params}`);
    },

    async getByStudent(studentId: string, academicYearId?: string): Promise<Invoice[]> {
        const params = academicYearId ? `?academicYearId=${academicYearId}` : '';
        return apiClient.get<Invoice[]>(`${API_CONFIG.endpoints.invoices}/student/${studentId}${params}`);
    },

    async getSummary(academicYearId: string) {
        const params = new URLSearchParams({ academicYearId });
        return apiClient.get<{
            totalReceivables: number;
            collectedReceivables: number;
            pendingReceivables: number;
        }>(`${API_CONFIG.endpoints.invoices}/summary?${params}`);
    },

    async recordPayment(data: {
        invoiceId: string;
        amount: number;
        method: string;
        reference?: string;
        notes?: string;
    }) {
        return apiClient.post(`${API_CONFIG.endpoints.invoices}/payment`, data);
    },
};

// ====================
// Memo Service
// ====================

export const memoApiService = {
    async getAll(): Promise<Memo[]> {
        return apiClient.get<Memo[]>(API_CONFIG.endpoints.memos);
    },

    async getById(id: string): Promise<Memo> {
        return apiClient.get<Memo>(`${API_CONFIG.endpoints.memos}/${id}`);
    },

    async acknowledge(memoId: string) {
        return apiClient.post(`${API_CONFIG.endpoints.memos}/${memoId}/acknowledge`);
    },

    async create(data: { title: string; content: string; recipientIds: string[]; priority?: string }) {
        return apiClient.post(API_CONFIG.endpoints.memos, data);
    },
};

// ====================
// Academic Year Service
// ====================

export const academicYearService = {
    async getAll(branchId: string) {
        const params = new URLSearchParams({ branchId });
        return apiClient.get<Array<{
            id: string;
            name: string;
            startDate: string;
            endDate: string;
            isActive: boolean;
        }>>(`${API_CONFIG.endpoints.academicYears}?${params}`);
    },

    async getActive(branchId: string) {
        const params = new URLSearchParams({ branchId });
        return apiClient.get<{
            id: string;
            name: string;
            classSections: Array<{
                id: string;
                section: string;
                grade: { label: string };
            }>;
        }>(`${API_CONFIG.endpoints.academicYears}/active?${params}`);
    },
};
