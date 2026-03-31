/**
 * API Configuration for Vidya Nexus NestJS Backend
 */
export const API_CONFIG = {
    // Development URL - use localhost for web browser
    baseUrl: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
    timeout: 30000,

    // API Endpoints
    endpoints: {
        auth: {
            login: '/auth/login',
            register: '/auth/register',
            refresh: '/auth/refresh',
            logout: '/auth/logout',
            me: '/auth/me',
        },
        organizations: '/organizations',
        branches: '/branches',
        academicYears: '/academic-years',
        students: '/students',
        attendance: '/attendance',
        invoices: '/invoices',
        assets: '/assets',
        memos: '/memos',
    },
} as const;

const TOKEN_KEY = 'vidyanexus_access_token';
const REFRESH_TOKEN_KEY = 'vidyanexus_refresh_token';

/**
 * Get stored access token
 */
export const getAccessToken = (): string | null => {
    return localStorage.getItem(TOKEN_KEY);
};

/**
 * Store access token
 */
export const setAccessToken = (token: string): void => {
    localStorage.setItem(TOKEN_KEY, token);
};

/**
 * Get stored refresh token
 */
export const getRefreshToken = (): string | null => {
    return localStorage.getItem(REFRESH_TOKEN_KEY);
};

/**
 * Store refresh token
 */
export const setRefreshToken = (token: string): void => {
    localStorage.setItem(REFRESH_TOKEN_KEY, token);
};

/**
 * Clear all tokens
 */
export const clearTokens = (): void => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
};

/**
 * API Error class
 */
export class ApiError extends Error {
    constructor(
        public statusCode: number,
        message: string
    ) {
        super(message);
        this.name = 'ApiError';
    }

    get isUnauthorized(): boolean {
        return this.statusCode === 401;
    }

    get isForbidden(): boolean {
        return this.statusCode === 403;
    }
}

/**
 * Make an API request with JWT authentication
 */
async function request<T>(
    endpoint: string,
    options: RequestInit = {},
    requiresAuth = true
): Promise<T> {
    const url = `${API_CONFIG.baseUrl}${endpoint}`;

    const headers: HeadersInit = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...options.headers,
    };

    if (requiresAuth) {
        const token = getAccessToken();
        if (token) {
            (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
        }
    }

    const response = await fetch(url, {
        ...options,
        headers,
    });

    const body = response.headers.get('content-type')?.includes('application/json')
        ? await response.json()
        : {};

    if (!response.ok) {
        const message = Array.isArray(body.message)
            ? body.message.join(', ')
            : body.message || 'An error occurred';
        throw new ApiError(response.status, message);
    }

    return body as T;
}

/**
 * API Client with typed methods
 */
export const apiClient = {
    get: <T>(endpoint: string, requiresAuth = true) =>
        request<T>(endpoint, { method: 'GET' }, requiresAuth),

    post: <T>(endpoint: string, data?: unknown, requiresAuth = true) =>
        request<T>(endpoint, {
            method: 'POST',
            body: data ? JSON.stringify(data) : undefined
        }, requiresAuth),

    patch: <T>(endpoint: string, data?: unknown, requiresAuth = true) =>
        request<T>(endpoint, {
            method: 'PATCH',
            body: data ? JSON.stringify(data) : undefined
        }, requiresAuth),

    delete: <T>(endpoint: string, requiresAuth = true) =>
        request<T>(endpoint, { method: 'DELETE' }, requiresAuth),
};
