export const colors = {
  primary: {
    50: '#EFF4FF',
    100: '#DBE4FE',
    200: '#BFCFFC',
    300: '#93B2F8',
    400: '#6B8EF2',
    500: '#4F6DFF',
    600: '#3B5BDB',
    700: '#1E3A8A',
    800: '#1A327A',
    900: '#162A66',
  },
  secondary: {
    600: '#4F6DFF',
  },
  slate: {
    50: '#F5F7FB',
    100: '#F0F2F7',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
  },
  status: {
    success: '#22C55E',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B5BDB',
  },
  surface: {
    app: '#F5F7FB',
    card: '#FFFFFF',
    muted: '#F0F2F7',
    elevated: '#FFFFFF',
  },
} as const;

export const gradients = {
  primary: 'linear-gradient(135deg, #1E3A8A 0%, #4F6DFF 100%)',
  primarySoft: 'linear-gradient(135deg, #1E3A8A 0%, #3B5BDB 100%)',
  banner: 'linear-gradient(135deg, #1E3A8A 0%, #4F6DFF 50%, #3B5BDB 100%)',
  cardHeader: 'linear-gradient(135deg, #1E3A8A 0%, #3B5BDB 100%)',
} as const;

export const typography = {
  fontFamily: {
    base: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    heading: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  size: {
    h1: 28,
    h2: 22,
    h3: 18,
    title: 16,
    body: 14,
    caption: 12,
  },
  lineHeight: {
    h1: 36,
    h2: 30,
    h3: 26,
    title: 24,
    body: 22,
    caption: 18,
  },
  weight: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
} as const;

export const spacing = {
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
} as const;

export const radii = {
  sm: 8,
  md: 10,
  lg: 16,
  xl: 20,
  full: 9999,
} as const;

export const shadows = {
  card: '0 1px 3px rgba(30, 58, 138, 0.04), 0 4px 16px rgba(30, 58, 138, 0.06)',
  cardHover: '0 4px 12px rgba(30, 58, 138, 0.08), 0 8px 28px rgba(30, 58, 138, 0.10)',
  overlay: '0 12px 40px rgba(30, 58, 138, 0.18)',
  sidebar: '2px 0 16px rgba(30, 58, 138, 0.06)',
  button: '0 2px 8px rgba(30, 58, 138, 0.20)',
} as const;

export const layout = {
  sidebarExpanded: 272,
  sidebarCollapsed: 84,
  topbarHeight: 72,
  cardPaddingMobile: 16,
  cardPaddingDesktop: 20,
  pageGutterMobile: 16,
  pageGutterDesktop: 32,
} as const;

export const labels = {
  students: 'Students',
  staff: 'Staff',
  payments: 'Payments',
  invoices: 'Invoices',
  attendance: 'Attendance',
  assignments: 'Assignments',
  messages: 'Messages',
  reports: 'Reports',
  assets: 'Assets',
  inventory: 'Inventory',
  notices: 'Notices',
  settings: 'Settings',
} as const;

export type ShellRole =
  | 'platform_admin'
  | 'org_admin'
  | 'administrator'
  | 'principal'
  | 'teacher'
  | 'parent'
  | 'accountant'
  | 'librarian';
