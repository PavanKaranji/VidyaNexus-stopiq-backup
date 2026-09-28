const API_BASE_URL = import.meta.env.VITE_NEON_API_BASE_URL;

const ACCESS_TOKEN_KEY = 'vidyaNexus.accessToken';
const REFRESH_TOKEN_KEY = 'vidyaNexus.refreshToken';
const CLIENT_TYPE = 'web';
const REQUEST_TIMEOUT_MS = 10000;
let refreshInFlight: Promise<AuthResponse | null> | null = null;

export interface NeonUser {
  id: string;
  email: string;
  name: string;
  role: string;
  organizationId: string | null;
  branchId: string | null;
  requiresPasswordSetup?: boolean;
  passwordResetRequired?: boolean;
}

interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  user: NeonUser;
}

export function getStoredAccessToken() {
  return localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function getStoredRefreshToken() {
  return localStorage.getItem(REFRESH_TOKEN_KEY);
}

export function storeTokens(tokens: { accessToken: string; refreshToken?: string }) {
  localStorage.setItem(ACCESS_TOKEN_KEY, tokens.accessToken);
  if (tokens.refreshToken) {
    localStorage.setItem(REFRESH_TOKEN_KEY, tokens.refreshToken);
  }
}

export function clearTokens() {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}

async function parseResponse<T>(response: Response): Promise<T> {
  const body = await response.json().catch(() => null);
  if (!response.ok) {
    const message = body?.error?.message || body?.message || `Request failed with status ${response.status}.`;
    throw new Error(message);
  }
  return body as T;
}

export async function neonApi<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await neonFetch(path, options);
  return parseResponse<T>(response);
}

export async function neonFetch(path: string, options: RequestInit = {}): Promise<Response> {
  const accessToken = getStoredAccessToken();
  const headers = new Headers(options.headers);
  if (!headers.has('content-type') && options.body && !(options.body instanceof FormData)) {
    headers.set('content-type', 'application/json');
  }
  headers.set('x-vidya-client', CLIENT_TYPE);
  if (accessToken) {
    headers.set('authorization', `Bearer ${accessToken}`);
  }
  return fetchWithTimeout(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });
}

async function fetchWithTimeout(input: RequestInfo | URL, init: RequestInit = {}) {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    return await fetch(input, {
      ...init,
      signal: init.signal ?? controller.signal,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new Error('The Vidya Nexus API did not respond. Check your connection and try again.');
    }
    throw error;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export async function loginWithPassword(email: string, password: string): Promise<AuthResponse> {
  const response = await fetchWithTimeout(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {'content-type': 'application/json', 'x-vidya-client': CLIENT_TYPE},
    body: JSON.stringify({email, password}),
  });
  const result = await parseResponse<AuthResponse>(response);
  storeTokens(result);
  return result;
}

export async function refreshSession(): Promise<AuthResponse | null> {
  if (refreshInFlight) return refreshInFlight;
  refreshInFlight = refreshSessionInternal().finally(() => {
    refreshInFlight = null;
  });
  return refreshInFlight;
}

async function refreshSessionInternal(): Promise<AuthResponse | null> {
  const refreshToken = getStoredRefreshToken();
  if (!refreshToken) return null;
  const response = await fetchWithTimeout(`${API_BASE_URL}/auth/refresh`, {
    method: 'POST',
    headers: {'content-type': 'application/json', 'x-vidya-client': CLIENT_TYPE},
    body: JSON.stringify({refreshToken}),
  });
  const result = await parseResponse<AuthResponse>(response);
  storeTokens(result);
  return result;
}

export async function logoutSession() {
  const refreshToken = getStoredRefreshToken();
  try {
    if (refreshToken) {
      await fetchWithTimeout(`${API_BASE_URL}/auth/logout`, {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify({refreshToken}),
      });
    }
  } finally {
    clearTokens();
  }
}

export async function getCurrentSessionUser(): Promise<NeonUser> {
  const result = await neonApi<{user: NeonUser}>('/auth/me');
  return result.user;
}

export async function requestServerPasswordReset(email: string) {
  await fetchWithTimeout(`${API_BASE_URL}/auth/password-reset/request`, {
    method: 'POST',
    headers: {'content-type': 'application/json'},
    body: JSON.stringify({email}),
  }).then((response) => parseResponse(response));
}

export async function requestServerPasswordSetup(email: string) {
  return fetchWithTimeout(`${API_BASE_URL}/auth/password-reset/request`, {
    method: 'POST',
    headers: {'content-type': 'application/json', 'x-vidya-client': CLIENT_TYPE},
    body: JSON.stringify({email, purpose: 'setup'}),
  }).then((response) => parseResponse<{ok: boolean; resetToken?: string; expiresAt?: string}>(response));
}

export async function confirmServerPasswordSetup(token: string, newPassword: string) {
  return fetchWithTimeout(`${API_BASE_URL}/auth/password/setup`, {
    method: 'POST',
    headers: {'content-type': 'application/json', 'x-vidya-client': CLIENT_TYPE},
    body: JSON.stringify({token, newPassword}),
  }).then((response) => parseResponse<{ok: boolean}>(response));
}

export async function confirmServerPasswordReset(token: string, newPassword: string) {
  return fetchWithTimeout(`${API_BASE_URL}/auth/password-reset/confirm`, {
    method: 'POST',
    headers: {'content-type': 'application/json', 'x-vidya-client': CLIENT_TYPE},
    body: JSON.stringify({token, newPassword}),
  }).then((response) => parseResponse<{ok: boolean}>(response));
}

export type PlatformOrganization = {
  id: string;
  name: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  branch_count: number;
  active_branch_count: number;
  inactive_branch_count: number;
  trialing_branch_count: number;
  demo_branch_count: number;
  subscribed_branch_count: number;
  suspended_branch_count: number;
};

export type SubscriptionStatus = 'trialing' | 'demo' | 'active' | 'past_due' | 'suspended' | 'canceled';
export type BillingCycle = 'monthly' | 'quarterly' | 'annual';
export type DiscountType = 'percentage' | 'fixed_amount';

export type SubscriptionPlan = {
  id: string;
  code: string;
  name: string;
  description: string | null;
  billing_cycle: BillingCycle;
  base_price_amount: string | number;
  currency: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  assigned_branch_count: number;
};

export type SubscriptionPlanPriceHistory = {
  id: string;
  plan_id: string;
  old_price_amount: string | number;
  new_price_amount: string | number;
  currency: string;
  reason: string;
  changed_by: string;
  changed_by_name: string | null;
  changed_at: string;
};

export type PlatformBranch = {
  id: string;
  organization_id: string;
  organization_name: string;
  name: string;
  address: string | null;
  is_active: boolean;
  updated_at: string;
  subscription_id: string | null;
  plan_id: string | null;
  plan_code: string | null;
  plan_name: string | null;
  billing_cycle: BillingCycle | null;
  base_price_amount: string | number | null;
  currency: string | null;
  subscription_status: SubscriptionStatus | null;
  trial_starts_at: string | null;
  trial_ends_at: string | null;
  demo_starts_at: string | null;
  demo_ends_at: string | null;
  current_period_starts_at: string | null;
  current_period_ends_at: string | null;
  renewal_date: string | null;
  subscription_notes: string | null;
  discount_id: string | null;
  discount_type: DiscountType | null;
  discount_value: string | number | null;
  discount_reason: string | null;
  discount_starts_at: string | null;
  discount_expires_at: string | null;
};

export type BranchSubscriptionAudit = {
  id: string;
  branch_id: string;
  branch_subscription_id: string | null;
  actor_user_id: string;
  actor_name: string | null;
  event_type: string;
  before_json: Record<string, unknown> | null;
  after_json: Record<string, unknown> | null;
  reason: string | null;
  created_at: string;
};

export async function guardedCommand<TData>(
  operation: string,
  input: Record<string, unknown>,
): Promise<TData> {
  const result = await neonApi<{data: TData}>('/api/guarded-mutation', {
    method: 'POST',
    body: JSON.stringify({operation, input}),
  });
  return result.data;
}

export function guardedMutation<T extends string>(
  operation: string,
  input: Record<string, unknown>,
): Promise<Record<T, {id: string}>> {
  return guardedCommand<Record<T, {id: string}>>(operation, input);
}

export async function getPlatformOrganizations() {
  return neonApi<{organizations: PlatformOrganization[]}>('/api/platform/organizations');
}

export async function getPlatformBranches(organizationId: string) {
  return neonApi<{branches: PlatformBranch[]}>(`/api/platform/organizations/${organizationId}/branches`);
}

export async function getAllPlatformBranches() {
  return neonApi<{branches: PlatformBranch[]}>('/api/platform/branches');
}

export async function getSubscriptionPlans() {
  return neonApi<{plans: SubscriptionPlan[]}>('/api/platform/subscription-plans');
}

export async function getSubscriptionPlanPriceHistory(planId: string) {
  return neonApi<{priceHistory: SubscriptionPlanPriceHistory[]}>(`/api/platform/subscription-plans/${planId}/price-history`);
}

export async function getBranchSubscriptionAudit(branchId: string) {
  return neonApi<{audit: BranchSubscriptionAudit[]}>(`/api/platform/branches/${branchId}/subscription-audit`);
}

export async function createPlatformOrganization(name: string) {
  return guardedMutation<'organization_insert'>('CreateOrganization', {name});
}

export type InitialBranchUser = {role: 'principal' | 'administrator' | 'accountant'; name: string; email: string};
export type PendingBranchUser = InitialBranchUser & {id: string};

export function getPendingBranchUsers(branchId: string) {
  return neonApi<{users: PendingBranchUser[]}>(`/api/platform/branches/${branchId}/pending-users`);
}

export function resendBranchSetup(branchId: string, userId: string) {
  return neonApi<{ok: boolean}>(`/api/platform/branches/${branchId}/users/${userId}/resend-setup`, {method:'POST'});
}

export async function addPlatformBranchUser(branchId: string, input: InitialBranchUser) {
  const result = await neonApi<{data: {user: InitialBranchUser & {id: string; branchId: string; organizationId: string}}}>('/api/guarded-mutation', {
    method: 'POST', body: JSON.stringify({operation: 'AddBranchUser', input: {...input, branchId}}),
  });
  return result.data.user;
}

export async function createPlatformBranch(input: {organizationId: string; name: string; address?: string; initialUsers?: InitialBranchUser[]}) {
  const result = await neonApi<{data: {branch_insert: {id: string}; initialUsers: Array<InitialBranchUser & {id: string}>}}>('/api/guarded-mutation', {
    method: 'POST', body: JSON.stringify({operation: 'CreateBranch', input}),
  });
  return result.data;
}

export async function updatePlatformOrganizationStatus(organizationId: string, isActive: boolean) {
  return guardedMutation<'organization_update'>('UpdateOrganizationStatus', {organizationId, isActive});
}

export async function updatePlatformBranchStatus(branchId: string, isActive: boolean) {
  return guardedMutation<'branch_update'>('UpdateBranchStatus', {branchId, isActive});
}

export async function createSubscriptionPlan(input: {
  code: string;
  name: string;
  description?: string | null;
  billingCycle: BillingCycle;
  basePriceAmount: number;
  currency?: string;
  isActive?: boolean;
}) {
  return guardedMutation<'subscriptionPlan_insert'>('CreateSubscriptionPlan', input);
}

export async function updateSubscriptionPlan(input: {
  planId: string;
  code: string;
  name: string;
  description?: string | null;
  billingCycle: BillingCycle;
  currency?: string;
  isActive: boolean;
}) {
  return guardedMutation<'subscriptionPlan_update'>('UpdateSubscriptionPlan', input);
}

export async function updateSubscriptionPlanPrice(input: {
  planId: string;
  newPriceAmount: number;
  reason: string;
}) {
  return guardedMutation<'subscriptionPlan_update' | 'subscriptionPlanPriceHistory_insert'>('UpdateSubscriptionPlanPrice', input);
}

export async function deactivateSubscriptionPlan(planId: string) {
  return guardedMutation<'subscriptionPlan_update'>('DeactivateSubscriptionPlan', {planId});
}

export async function assignBranchSubscription(input: {
  branchId: string;
  planId: string;
  subscriptionStatus?: SubscriptionStatus;
  trialStartsAt?: string | null;
  trialEndsAt?: string | null;
  demoStartsAt?: string | null;
  demoEndsAt?: string | null;
  currentPeriodStartsAt?: string | null;
  currentPeriodEndsAt?: string | null;
  renewalDate?: string | null;
  notes?: string | null;
  reason?: string | null;
}) {
  return guardedMutation<'branchSubscription_upsert'>('AssignBranchSubscription', input);
}

export async function updateBranchSubscriptionStatus(input: {
  branchSubscriptionId: string;
  subscriptionStatus: SubscriptionStatus;
  renewalDate?: string | null;
  notes?: string | null;
  reason: string;
}) {
  return guardedMutation<'branchSubscription_update'>('UpdateBranchSubscriptionStatus', input);
}

export async function updateBranchSubscriptionTrialDemo(input: {
  branchSubscriptionId: string;
  trialStartsAt?: string | null;
  trialEndsAt?: string | null;
  demoStartsAt?: string | null;
  demoEndsAt?: string | null;
  currentPeriodStartsAt?: string | null;
  currentPeriodEndsAt?: string | null;
  renewalDate?: string | null;
  notes?: string | null;
  reason: string;
}) {
  return guardedMutation<'branchSubscription_update'>('UpdateBranchSubscriptionTrialDemo', input);
}

export async function createBranchSubscriptionDiscount(input: {
  branchSubscriptionId: string;
  discountType: DiscountType;
  discountValue: number;
  reason: string;
  startsAt?: string | null;
  expiresAt?: string | null;
}) {
  return guardedMutation<'branchSubscriptionDiscount_insert'>('CreateBranchSubscriptionDiscount', input);
}

export async function revokeBranchSubscriptionDiscount(discountId: string, reason: string) {
  return guardedMutation<'branchSubscriptionDiscount_update'>('RevokeBranchSubscriptionDiscount', {discountId, reason});
}

export async function updatePlatformOrganizationSubscription(input: {
  organizationId: string;
  subscriptionStatus: Exclude<SubscriptionStatus, 'demo'>;
  planTier: 'starter' | 'standard' | 'premium' | 'custom';
  renewalDate?: string | null;
  notes?: string | null;
}) {
  return guardedMutation<'organization_update'>('UpdateOrganizationSubscription', input);
}
