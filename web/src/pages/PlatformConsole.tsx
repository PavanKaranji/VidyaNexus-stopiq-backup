import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Building2,
  CheckCircle2,
  CircleSlash,
  CreditCard,
  GitBranch,
  History,
  KeyRound,
  LayoutDashboard,
  LogOut,
  Plus,
  RefreshCw,
  Save,
  Search,
  Settings,
  Tag,
} from 'lucide-react';
import { useAuthContext } from '../auth/AuthProvider';
import BranchUserOnboarding from '../components/management/BranchUserOnboarding';
import {
  assignBranchSubscription,
  createBranchSubscriptionDiscount,
  createPlatformBranch,
  createPlatformOrganization,
  createSubscriptionPlan,
  deactivateSubscriptionPlan,
  getAllPlatformBranches,
  getBranchSubscriptionAudit,
  getPlatformOrganizations,
  getSubscriptionPlanPriceHistory,
  getSubscriptionPlans,
  requestServerPasswordReset,
  requestServerPasswordSetup,
  revokeBranchSubscriptionDiscount,
  updateBranchSubscriptionStatus,
  updateBranchSubscriptionTrialDemo,
  updatePlatformBranchStatus,
  updatePlatformOrganizationStatus,
  updateSubscriptionPlan,
  updateSubscriptionPlanPrice,
  type BillingCycle,
  type BranchSubscriptionAudit,
  type DiscountType,
  type PlatformBranch,
  type PlatformOrganization,
  type SubscriptionPlan,
  type SubscriptionPlanPriceHistory,
  type SubscriptionStatus,
  type InitialBranchUser,
} from '../services/neonApi';

type Section = 'dashboard' | 'organizations' | 'branches' | 'plans' | 'settings';

const sections: Array<{id: Section; label: string; icon: typeof Building2}> = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'organizations', label: 'Organizations', icon: Building2 },
  { id: 'branches', label: 'Branches', icon: GitBranch },
  { id: 'plans', label: 'Plans & Pricing', icon: CreditCard },
  { id: 'settings', label: 'Settings/Profile', icon: Settings },
];

const subscriptionStatuses: SubscriptionStatus[] = ['trialing', 'demo', 'active', 'past_due', 'suspended', 'canceled'];
const billingCycles: BillingCycle[] = ['monthly', 'quarterly', 'annual'];
const discountTypes: DiscountType[] = ['percentage', 'fixed_amount'];

function titleCase(value: string) {
  return value
    .split('_')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function money(amount: string | number | null | undefined, currency = 'INR') {
  const value = Number(amount ?? 0);
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency }).format(value);
}

function dateOnly(value: string | null | undefined) {
  if (!value) return '';
  return String(value).slice(0, 10);
}

function StatusBadge({ active, label }: { active: boolean; label?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
      active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
    }`}>
      {active ? <CheckCircle2 className="h-3.5 w-3.5" /> : <CircleSlash className="h-3.5 w-3.5" />}
      {label ?? (active ? 'Active' : 'Inactive')}
    </span>
  );
}

function SubscriptionBadge({ status }: { status: SubscriptionStatus | null }) {
  const palette: Record<string, string> = {
    trialing: 'bg-sky-50 text-sky-700',
    demo: 'bg-violet-50 text-violet-700',
    active: 'bg-emerald-50 text-emerald-700',
    past_due: 'bg-amber-50 text-amber-700',
    suspended: 'bg-red-50 text-red-700',
    canceled: 'bg-slate-100 text-slate-600',
    unassigned: 'bg-slate-100 text-slate-600',
  };
  const key = status ?? 'unassigned';
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${palette[key]}`}>{status ? titleCase(status) : 'Unassigned'}</span>;
}

export default function PlatformConsole() {
  const { user, logout } = useAuthContext();
  const [section, setSection] = useState<Section>('dashboard');
  const [organizations, setOrganizations] = useState<PlatformOrganization[]>([]);
  const [branches, setBranches] = useState<PlatformBranch[]>([]);
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [selectedOrgId, setSelectedOrgId] = useState('');
  const [selectedBranchId, setSelectedBranchId] = useState('');
  const [selectedPlanId, setSelectedPlanId] = useState('');
  const [priceHistory, setPriceHistory] = useState<SubscriptionPlanPriceHistory[]>([]);
  const [audit, setAudit] = useState<BranchSubscriptionAudit[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [orgName, setOrgName] = useState('');
  const [branchName, setBranchName] = useState('');
  const [branchAddress, setBranchAddress] = useState('');
  const [initialUsers, setInitialUsers] = useState<Array<InitialBranchUser & {enabled: boolean}>>(
    ['principal', 'administrator', 'accountant'].map((role) => ({role: role as InitialBranchUser['role'], name: '', email: '', enabled: false})),
  );
  const [setupLinks, setSetupLinks] = useState<Array<{email: string; url?: string; error?: string; requested?: boolean}>>([]);
  const [planForm, setPlanForm] = useState({
    code: '',
    name: '',
    description: '',
    billingCycle: 'monthly' as BillingCycle,
    basePriceAmount: '0',
    currency: 'INR',
    isActive: true,
  });
  const [priceForm, setPriceForm] = useState({ amount: '', reason: '' });
  const [subscriptionForm, setSubscriptionForm] = useState({
    planId: '',
    subscriptionStatus: 'trialing' as SubscriptionStatus,
    renewalDate: '',
    trialStartsAt: '',
    trialEndsAt: '',
    demoStartsAt: '',
    demoEndsAt: '',
    notes: '',
    reason: '',
  });
  const [discountForm, setDiscountForm] = useState({
    discountType: 'percentage' as DiscountType,
    discountValue: '',
    reason: '',
    expiresAt: '',
  });

  const selectedOrg = organizations.find((org) => org.id === selectedOrgId) ?? null;
  const selectedBranch = branches.find((branch) => branch.id === selectedBranchId) ?? null;
  const selectedPlan = plans.find((plan) => plan.id === selectedPlanId) ?? null;

  const filteredOrganizations = useMemo(() => {
    const needle = search.trim().toLowerCase();
    if (!needle) return organizations;
    return organizations.filter((org) => org.name.toLowerCase().includes(needle));
  }, [organizations, search]);

  const orgBranches = useMemo(() => branches.filter((branch) => branch.organization_id === selectedOrgId), [branches, selectedOrgId]);

  const branchesByOrg = useMemo(() => {
    const groups = new Map<string, PlatformBranch[]>();
    for (const branch of branches) {
      groups.set(branch.organization_id, [...(groups.get(branch.organization_id) ?? []), branch]);
    }
    return groups;
  }, [branches]);

  const platformStats = useMemo(() => {
    const statusCount = (status: SubscriptionStatus) => branches.filter((branch) => branch.subscription_status === status).length;
    return {
      totalOrganizations: organizations.length,
      totalBranches: branches.length,
      activeBranches: branches.filter((branch) => branch.is_active).length,
      inactiveBranches: branches.filter((branch) => !branch.is_active).length,
      trialBranches: statusCount('trialing'),
      demoBranches: statusCount('demo'),
      suspendedBranches: statusCount('suspended'),
    };
  }, [branches, organizations.length]);

  async function reload(preferredOrgId = selectedOrgId, preferredBranchId = selectedBranchId, preferredPlanId = selectedPlanId) {
    const [orgResult, branchResult, planResult] = await Promise.all([
      getPlatformOrganizations(),
      getAllPlatformBranches(),
      getSubscriptionPlans(),
    ]);
    setOrganizations(orgResult.organizations);
    setBranches(branchResult.branches);
    setPlans(planResult.plans);

    const nextOrgId = orgResult.organizations.find((org) => org.id === preferredOrgId)?.id ?? orgResult.organizations[0]?.id ?? '';
    const nextBranchId =
      branchResult.branches.find((branch) => branch.id === preferredBranchId)?.id ??
      branchResult.branches.find((branch) => branch.organization_id === nextOrgId)?.id ??
      branchResult.branches[0]?.id ??
      '';
    const nextPlanId = planResult.plans.find((plan) => plan.id === preferredPlanId)?.id ?? planResult.plans[0]?.id ?? '';

    setSelectedOrgId(nextOrgId);
    setSelectedBranchId(nextBranchId);
    setSelectedPlanId(nextPlanId);

    setPriceHistory(nextPlanId ? (await getSubscriptionPlanPriceHistory(nextPlanId)).priceHistory : []);
    setAudit(nextBranchId ? (await getBranchSubscriptionAudit(nextBranchId)).audit : []);
  }

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError('');
      try {
        await reload();
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Unable to load platform data.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!selectedPlan) return;
    setPlanForm({
      code: selectedPlan.code,
      name: selectedPlan.name,
      description: selectedPlan.description ?? '',
      billingCycle: selectedPlan.billing_cycle,
      basePriceAmount: String(selectedPlan.base_price_amount),
      currency: selectedPlan.currency,
      isActive: selectedPlan.is_active,
    });
    setPriceForm({ amount: String(selectedPlan.base_price_amount), reason: '' });
    void getSubscriptionPlanPriceHistory(selectedPlan.id).then((result) => setPriceHistory(result.priceHistory)).catch(() => setPriceHistory([]));
  }, [selectedPlanId]);

  useEffect(() => {
    if (!selectedBranch) return;
    setSubscriptionForm({
      planId: selectedBranch.plan_id ?? plans.find((plan) => plan.is_active)?.id ?? '',
      subscriptionStatus: selectedBranch.subscription_status ?? 'trialing',
      renewalDate: dateOnly(selectedBranch.renewal_date),
      trialStartsAt: dateOnly(selectedBranch.trial_starts_at),
      trialEndsAt: dateOnly(selectedBranch.trial_ends_at),
      demoStartsAt: dateOnly(selectedBranch.demo_starts_at),
      demoEndsAt: dateOnly(selectedBranch.demo_ends_at),
      notes: selectedBranch.subscription_notes ?? '',
      reason: '',
    });
    setDiscountForm({
      discountType: selectedBranch.discount_type ?? 'percentage',
      discountValue: selectedBranch.discount_value ? String(selectedBranch.discount_value) : '',
      reason: '',
      expiresAt: dateOnly(selectedBranch.discount_expires_at),
    });
    void getBranchSubscriptionAudit(selectedBranch.id).then((result) => setAudit(result.audit)).catch(() => setAudit([]));
  }, [selectedBranchId, plans.length]);

  async function runAction(label: string, action: () => Promise<void>) {
    setBusy(label);
    setError('');
    setMessage('');
    try {
      await action();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Request failed.');
    } finally {
      setBusy('');
    }
  }

  async function handleCreateOrganization(event: FormEvent) {
    event.preventDefault();
    if (!orgName.trim()) return;
    await runAction('create-org', async () => {
      const result = await createPlatformOrganization(orgName.trim());
      setOrgName('');
      setMessage('Organization created.');
      await reload(result.organization_insert.id);
    });
  }

  async function handleCreateBranch(event: FormEvent) {
    event.preventDefault();
    if (!selectedOrg || !branchName.trim()) return;
    await runAction('create-branch', async () => {
      const result = await createPlatformBranch({
        organizationId: selectedOrg.id,
        name: branchName.trim(),
        address: branchAddress.trim() || undefined,
        initialUsers: initialUsers.filter((entry) => entry.enabled).map(({role, name, email}) => ({role, name: name.trim(), email: email.trim()})),
      });
      setBranchName('');
      setBranchAddress('');
      setInitialUsers((entries) => entries.map((entry) => ({...entry, enabled: false, name: '', email: ''})));
      setMessage(`Branch created${result.initialUsers.length ? ` with ${result.initialUsers.length} initial user(s)` : ''}.`);
      setSetupLinks(await Promise.all(result.initialUsers.map(async (entry) => {
        try {
          const setup = await requestServerPasswordSetup(entry.email);
          return setup.resetToken
            ? {email: entry.email, url: `${window.location.origin}/login#setupToken=${encodeURIComponent(setup.resetToken)}`}
            : {email: entry.email, requested: true};
        } catch (error) {
          return {email: entry.email, error: error instanceof Error ? error.message : 'Account created; setup link failed.'};
        }
      })));
      await reload(selectedOrg.id, result.branch_insert.id);
    });
  }

  async function handlePlanSave(event: FormEvent) {
    event.preventDefault();
    const payload = {
      code: planForm.code.trim(),
      name: planForm.name.trim(),
      description: planForm.description.trim() || null,
      billingCycle: planForm.billingCycle,
      basePriceAmount: Number(planForm.basePriceAmount),
      currency: planForm.currency.trim().toUpperCase() || 'INR',
      isActive: planForm.isActive,
    };
    await runAction('save-plan', async () => {
      if (selectedPlan) {
        await updateSubscriptionPlan({ planId: selectedPlan.id, ...payload });
        setMessage('Plan updated.');
        await reload(selectedOrgId, selectedBranchId, selectedPlan.id);
      } else {
        const result = await createSubscriptionPlan(payload);
        setMessage('Plan created.');
        await reload(selectedOrgId, selectedBranchId, result.subscriptionPlan_insert.id);
      }
    });
  }

  async function handlePlanPrice(event: FormEvent) {
    event.preventDefault();
    if (!selectedPlan || !priceForm.reason.trim()) return;
    await runAction('price-plan', async () => {
      await updateSubscriptionPlanPrice({
        planId: selectedPlan.id,
        newPriceAmount: Number(priceForm.amount),
        reason: priceForm.reason.trim(),
      });
      setMessage('Price updated.');
      await reload(selectedOrgId, selectedBranchId, selectedPlan.id);
    });
  }

  async function handleSubscriptionSave(event: FormEvent) {
    event.preventDefault();
    if (!selectedBranch || !subscriptionForm.planId) return;
    await runAction('save-subscription', async () => {
      const input = {
        branchId: selectedBranch.id,
        planId: subscriptionForm.planId,
        subscriptionStatus: subscriptionForm.subscriptionStatus,
        renewalDate: subscriptionForm.renewalDate || null,
        trialStartsAt: subscriptionForm.trialStartsAt || null,
        trialEndsAt: subscriptionForm.trialEndsAt || null,
        demoStartsAt: subscriptionForm.demoStartsAt || null,
        demoEndsAt: subscriptionForm.demoEndsAt || null,
        notes: subscriptionForm.notes.trim() || null,
        reason: subscriptionForm.reason.trim() || 'Subscription assignment',
      };
      const planChanged = selectedBranch.plan_id !== input.planId;
      if (!selectedBranch.subscription_id || planChanged) {
        await assignBranchSubscription(input);
      } else {
        await updateBranchSubscriptionStatus({
          branchSubscriptionId: selectedBranch.subscription_id,
          subscriptionStatus: input.subscriptionStatus,
          renewalDate: input.renewalDate,
          notes: input.notes,
          reason: input.reason,
        });
        await updateBranchSubscriptionTrialDemo({
          branchSubscriptionId: selectedBranch.subscription_id,
          trialStartsAt: input.trialStartsAt,
          trialEndsAt: input.trialEndsAt,
          demoStartsAt: input.demoStartsAt,
          demoEndsAt: input.demoEndsAt,
          renewalDate: input.renewalDate,
          notes: input.notes,
          reason: input.reason,
        });
      }
      setMessage('Branch subscription saved.');
      await reload(selectedBranch.organization_id, selectedBranch.id, selectedPlanId);
    });
  }

  async function handleDiscountCreate(event: FormEvent) {
    event.preventDefault();
    if (!selectedBranch?.subscription_id || !discountForm.reason.trim()) return;
    await runAction('create-discount', async () => {
      await createBranchSubscriptionDiscount({
        branchSubscriptionId: selectedBranch.subscription_id!,
        discountType: discountForm.discountType,
        discountValue: Number(discountForm.discountValue),
        reason: discountForm.reason.trim(),
        expiresAt: discountForm.expiresAt || null,
      });
      setMessage('Discount added.');
      await reload(selectedBranch.organization_id, selectedBranch.id, selectedPlanId);
    });
  }

  async function handleChangePassword() {
    if (!user?.email) return;
    await runAction('password-reset', async () => {
      await requestServerPasswordReset(user.email);
      setMessage('Password reset request created.');
    });
  }

  return (
    <div className="min-h-screen bg-[var(--vn-surface-app)]">
      <header className="border-b border-[var(--vn-border-subtle)] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--vn-color-primary-700)] text-sm font-extrabold text-white">VN</div>
            <div>
              <h1 className="text-lg font-bold leading-6 text-[var(--vn-text-strong)]">Platform Admin Console</h1>
              <p className="text-xs font-medium text-[var(--vn-text-muted)]">Tenant lifecycle and subscriptions</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden text-right sm:block">
              <div className="text-sm font-semibold text-[var(--vn-text-strong)]">{user?.name}</div>
              <div className="text-xs text-[var(--vn-text-muted)]">{user?.email}</div>
            </div>
            <button type="button" onClick={handleChangePassword} className="vn-btn vn-btn-ghost px-3" aria-label="Change password">
              <KeyRound className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="platform-console-shell mx-auto max-w-7xl gap-6 px-4 py-6 lg:px-8">
        <aside className="platform-console-sidebar rounded-lg border border-[var(--vn-border-subtle)] bg-white p-2 shadow-[var(--vn-shadow-card)]">
          <div className="space-y-1">
            {sections.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-semibold ${
                    section === item.id ? 'bg-[var(--vn-color-primary-50)] text-[var(--vn-color-primary-800)]' : 'text-[var(--vn-text-muted)] hover:bg-slate-50'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="mt-auto border-t border-[var(--vn-border-subtle)] pt-2">
            <button type="button" onClick={logout} className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-semibold text-[var(--vn-text-muted)] hover:bg-slate-50 hover:text-[var(--vn-text-strong)]" aria-label="Sign out">
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </aside>

        <section className="min-w-0 space-y-6">
          {(message || error) && (
            <div className={`rounded-lg border px-4 py-3 text-sm font-semibold ${
              error ? 'border-red-200 bg-red-50 text-red-700' : 'border-emerald-200 bg-emerald-50 text-emerald-700'
            }`}>
              {error || message}
            </div>
          )}

          {section === 'dashboard' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-extrabold text-[var(--vn-text-strong)]">Dashboard</h2>
                <p className="mt-1 text-sm font-medium text-[var(--vn-text-muted)]">Platform-wide tenant and branch status</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-7">
                {[
                  ['Organizations', platformStats.totalOrganizations],
                  ['Branches', platformStats.totalBranches],
                  ['Active', platformStats.activeBranches],
                  ['Inactive', platformStats.inactiveBranches],
                  ['Trial', platformStats.trialBranches],
                  ['Demo', platformStats.demoBranches],
                  ['Suspended', platformStats.suspendedBranches],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg border border-[var(--vn-border-subtle)] bg-white p-4 shadow-[var(--vn-shadow-card)]">
                    <div className="text-xs font-semibold uppercase text-[var(--vn-text-muted)]">{label}</div>
                    <div className="mt-2 text-3xl font-extrabold text-[var(--vn-text-strong)]">{value}</div>
                  </div>
                ))}
              </div>
              <div className="rounded-lg border border-[var(--vn-border-subtle)] bg-white shadow-[var(--vn-shadow-card)]">
                <div className="border-b border-[var(--vn-border-subtle)] p-5">
                  <h3 className="text-base font-bold text-[var(--vn-text-strong)]">Organizations at a glance</h3>
                </div>
                <div className="divide-y divide-[var(--vn-border-subtle)]">
                  {organizations.length === 0 ? (
                    <div className="p-5 text-sm text-[var(--vn-text-muted)]">No organizations yet.</div>
                  ) : organizations.map((org) => (
                    <button key={org.id} type="button" onClick={() => { setSelectedOrgId(org.id); setSection('organizations'); }} className="flex w-full flex-col gap-3 p-5 text-left md:flex-row md:items-center md:justify-between hover:bg-slate-50">
                      <div>
                        <div className="text-sm font-bold text-[var(--vn-text-strong)]">{org.name}</div>
                        <div className="mt-1 text-xs text-[var(--vn-text-muted)]">{org.branch_count} branches, {org.suspended_branch_count} suspended</div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <StatusBadge active={org.is_active} />
                        <span className="vn-badge vn-badge-primary">{org.trialing_branch_count} trial</span>
                        <span className="vn-badge vn-badge-warning">{org.demo_branch_count} demo</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {section === 'organizations' && (
            <div className="grid gap-6 xl:grid-cols-[340px_minmax(0,1fr)]">
              <div className="rounded-lg border border-[var(--vn-border-subtle)] bg-white shadow-[var(--vn-shadow-card)]">
                <div className="border-b border-[var(--vn-border-subtle)] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="text-base font-bold text-[var(--vn-text-strong)]">Organizations</h2>
                    <button type="button" onClick={() => void runAction('refresh', () => reload())} className="vn-btn vn-btn-ghost px-3 py-2" aria-label="Refresh">
                      <RefreshCw className={`h-4 w-4 ${busy === 'refresh' ? 'animate-spin' : ''}`} />
                    </button>
                  </div>
                  <div className="mt-3 flex items-center gap-2 rounded-md border border-[var(--vn-border-subtle)] px-3">
                    <Search className="h-4 w-4 text-[var(--vn-text-muted)]" />
                    <input value={search} onChange={(event) => setSearch(event.target.value)} className="h-10 min-w-0 flex-1 bg-transparent text-sm outline-none" placeholder="Search organizations" />
                  </div>
                </div>
                <form onSubmit={handleCreateOrganization} className="border-b border-[var(--vn-border-subtle)] p-4">
                  <label className="mb-2 block text-xs font-semibold uppercase text-[var(--vn-text-muted)]">Create organization</label>
                  <div className="flex gap-2">
                    <input value={orgName} onChange={(event) => setOrgName(event.target.value)} className="vn-input" placeholder="School group name" />
                    <button type="submit" disabled={busy === 'create-org'} className="vn-btn vn-btn-primary shrink-0 px-3">
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </form>
                <div className="max-h-[calc(100vh-310px)] overflow-y-auto p-2">
                  {loading ? (
                    <div className="p-4 text-sm text-[var(--vn-text-muted)]">Loading organizations...</div>
                  ) : filteredOrganizations.map((org) => (
                    <button key={org.id} type="button" onClick={() => setSelectedOrgId(org.id)} className={`w-full rounded-md p-3 text-left transition ${selectedOrgId === org.id ? 'bg-[var(--vn-color-primary-50)]' : 'hover:bg-slate-50'}`}>
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="truncate text-sm font-bold text-[var(--vn-text-strong)]">{org.name}</div>
                          <div className="mt-1 text-xs text-[var(--vn-text-muted)]">{org.branch_count} branches</div>
                        </div>
                        <StatusBadge active={org.is_active} />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {selectedOrg && (
                <div className="space-y-6">
                  <div className="rounded-lg border border-[var(--vn-border-subtle)] bg-white p-5 shadow-[var(--vn-shadow-card)]">
                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                      <div>
                        <h2 className="text-xl font-extrabold text-[var(--vn-text-strong)]">{selectedOrg.name}</h2>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <StatusBadge active={selectedOrg.is_active} />
                          <SubscriptionBadge status="trialing" />
                          <SubscriptionBadge status="demo" />
                          <SubscriptionBadge status="suspended" />
                        </div>
                      </div>
                      <button type="button" onClick={() => void runAction('org-status', async () => {
                        await updatePlatformOrganizationStatus(selectedOrg.id, !selectedOrg.is_active);
                        await reload(selectedOrg.id);
                      })} className="vn-btn vn-btn-secondary">
                        {selectedOrg.is_active ? <CircleSlash className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
                        {selectedOrg.is_active ? 'Deactivate org' : 'Activate org'}
                      </button>
                    </div>
                    <div className="mt-5 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
                      {[
                        ['Branches', selectedOrg.branch_count],
                        ['Active', selectedOrg.active_branch_count],
                        ['Inactive', selectedOrg.inactive_branch_count],
                        ['Trial', selectedOrg.trialing_branch_count],
                        ['Demo', selectedOrg.demo_branch_count],
                        ['Suspended', selectedOrg.suspended_branch_count],
                      ].map(([label, value]) => (
                        <div key={label} className="rounded-md border border-[var(--vn-border-subtle)] p-3">
                          <div className="text-xs font-semibold text-[var(--vn-text-muted)]">{label}</div>
                          <div className="mt-1 text-2xl font-extrabold text-[var(--vn-text-strong)]">{value}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-lg border border-[var(--vn-border-subtle)] bg-white shadow-[var(--vn-shadow-card)]">
                    <div className="border-b border-[var(--vn-border-subtle)] p-5">
                      <h3 className="text-base font-bold text-[var(--vn-text-strong)]">Branches under {selectedOrg.name}</h3>
                    </div>
                    <form onSubmit={handleCreateBranch} className="grid gap-3 border-b border-[var(--vn-border-subtle)] p-5 md:grid-cols-[1fr_1fr_auto]">
                      <input required aria-label="Branch name" value={branchName} onChange={(event) => setBranchName(event.target.value)} className="vn-input" placeholder="Branch name" />
                      <input value={branchAddress} onChange={(event) => setBranchAddress(event.target.value)} className="vn-input" placeholder="Address" />
                      <button type="submit" disabled={busy === 'create-branch'} className="vn-btn vn-btn-primary">
                        <Plus className="h-4 w-4" />
                        Add
                      </button>
                      <fieldset className="grid gap-3 md:col-span-3">
                        <legend className="mb-2 text-sm font-semibold">Initial users (optional)</legend>
                        {initialUsers.map((entry, index) => (
                          <div key={entry.role} className="grid gap-2 md:grid-cols-[160px_1fr_1fr]">
                            <label className="flex items-center gap-2 capitalize">
                              <input type="checkbox" checked={entry.enabled} onChange={(event) => setInitialUsers((entries) => entries.map((item, i) => i === index ? {...item, enabled: event.target.checked} : item))} />
                              {entry.role}
                            </label>
                            {entry.enabled && <>
                              <input required className="vn-input" aria-label={`${entry.role} name`} placeholder="Full name" value={entry.name} onChange={(event) => setInitialUsers((entries) => entries.map((item, i) => i === index ? {...item, name: event.target.value} : item))} />
                              <input required type="email" className="vn-input" aria-label={`${entry.role} email`} placeholder="Email" value={entry.email} onChange={(event) => setInitialUsers((entries) => entries.map((item, i) => i === index ? {...item, email: event.target.value} : item))} />
                            </>}
                          </div>
                        ))}
                      </fieldset>
                    </form>
                    {setupLinks.length > 0 && <div className="grid gap-3 border-b border-[var(--vn-border-subtle)] p-5">
                      <h4 className="font-semibold">Password setup</h4>
                      {setupLinks.map((entry) => <div key={entry.email} className="grid gap-2">
                        <label className="text-sm">{entry.email}
                          {entry.url && <input readOnly className="vn-input mt-1 w-full" aria-label={`Password setup link for ${entry.email}`} value={entry.url} onFocus={(event) => event.target.select()} />}
                        </label>
                        {entry.requested && <p role="status" className="text-sm">Setup email requested. Ask the user to check their inbox.</p>}
                        {entry.error && <>
                          <p role="alert" className="text-sm text-red-700">{entry.error}</p>
                          <button type="button" className="vn-btn vn-btn-secondary justify-self-start" disabled={Boolean(busy)} onClick={() => void runAction('setup-link', async () => {
                            const setup = await requestServerPasswordSetup(entry.email);
                            const url = setup.resetToken ? `${window.location.origin}/login#setupToken=${encodeURIComponent(setup.resetToken)}` : undefined;
                            setSetupLinks((links) => links.map((link) => link.email === entry.email ? {email: entry.email, url, requested: !url} : link));
                          })}>Retry setup link</button>
                        </>}
                      </div>)}
                    </div>}
                    <div className="divide-y divide-[var(--vn-border-subtle)]">
                      {orgBranches.length === 0 ? (
                        <div className="p-5 text-sm text-[var(--vn-text-muted)]">No branches yet.</div>
                      ) : orgBranches.map((branch) => (
                        <div key={branch.id} className="flex flex-col gap-3 p-5 lg:flex-row lg:items-center lg:justify-between">
                          <button type="button" onClick={() => { setSelectedBranchId(branch.id); setSection('branches'); }} className="min-w-0 text-left">
                            <div className="text-sm font-bold text-[var(--vn-text-strong)]">{branch.name}</div>
                            <div className="mt-1 text-xs text-[var(--vn-text-muted)]">{branch.plan_name ?? 'No plan assigned'} {branch.renewal_date ? `- renews ${dateOnly(branch.renewal_date)}` : ''}</div>
                          </button>
                          <div className="flex flex-wrap items-center gap-2">
                            <StatusBadge active={branch.is_active} />
                            <SubscriptionBadge status={branch.subscription_status} />
                            {branch.discount_id && <span className="vn-badge vn-badge-warning">Discount</span>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {section === 'branches' && (
            <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_390px]">
              <div className="space-y-6">
                {organizations.map((org) => (
                  <div key={org.id} className="rounded-lg border border-[var(--vn-border-subtle)] bg-white shadow-[var(--vn-shadow-card)]">
                    <div className="border-b border-[var(--vn-border-subtle)] p-5">
                      <h2 className="text-base font-bold text-[var(--vn-text-strong)]">{org.name}</h2>
                    </div>
                    <div className="divide-y divide-[var(--vn-border-subtle)]">
                      {(branchesByOrg.get(org.id) ?? []).map((branch) => (
                        <button key={branch.id} type="button" onClick={() => setSelectedBranchId(branch.id)} className={`flex w-full flex-col gap-3 p-5 text-left md:flex-row md:items-center md:justify-between ${selectedBranchId === branch.id ? 'bg-[var(--vn-color-primary-50)]' : 'hover:bg-slate-50'}`}>
                          <div>
                            <div className="text-sm font-bold text-[var(--vn-text-strong)]">{branch.name}</div>
                            <div className="mt-1 text-xs text-[var(--vn-text-muted)]">{branch.plan_name ?? 'No plan'} {branch.base_price_amount ? `- ${money(branch.base_price_amount, branch.currency ?? 'INR')}` : ''}</div>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <StatusBadge active={branch.is_active} />
                            <SubscriptionBadge status={branch.subscription_status} />
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-6">
                {selectedBranch && (
                  <>
                    <div className="rounded-lg border border-[var(--vn-border-subtle)] bg-white p-5 shadow-[var(--vn-shadow-card)]">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h2 className="text-lg font-extrabold text-[var(--vn-text-strong)]">{selectedBranch.name}</h2>
                          <p className="mt-1 text-xs font-medium text-[var(--vn-text-muted)]">{selectedBranch.organization_name}</p>
                        </div>
                        <button type="button" onClick={() => void runAction('branch-status', async () => {
                          await updatePlatformBranchStatus(selectedBranch.id, !selectedBranch.is_active);
                          await reload(selectedBranch.organization_id, selectedBranch.id, selectedPlanId);
                        })} className="vn-btn vn-btn-ghost px-3">
                          {selectedBranch.is_active ? 'Deactivate' : 'Activate'}
                        </button>
                      </div>
                    </div>

                    <BranchUserOnboarding key={selectedBranch.id} branchId={selectedBranch.id}/>

                    <form onSubmit={handleSubscriptionSave} className="rounded-lg border border-[var(--vn-border-subtle)] bg-white p-5 shadow-[var(--vn-shadow-card)]">
                      <h3 className="text-base font-bold text-[var(--vn-text-strong)]">Subscription</h3>
                      <div className="mt-4 space-y-3">
                        <select value={subscriptionForm.planId} onChange={(event) => setSubscriptionForm((prev) => ({ ...prev, planId: event.target.value }))} className="vn-input">
                          <option value="">Select plan</option>
                          {plans.filter((plan) => plan.is_active || plan.id === selectedBranch.plan_id).map((plan) => (
                            <option key={plan.id} value={plan.id}>{plan.name} - {money(plan.base_price_amount, plan.currency)}</option>
                          ))}
                        </select>
                        <select value={subscriptionForm.subscriptionStatus} onChange={(event) => setSubscriptionForm((prev) => ({ ...prev, subscriptionStatus: event.target.value as SubscriptionStatus }))} className="vn-input">
                          {subscriptionStatuses.map((status) => <option key={status} value={status}>{titleCase(status)}</option>)}
                        </select>
                        <input type="date" value={subscriptionForm.renewalDate} onChange={(event) => setSubscriptionForm((prev) => ({ ...prev, renewalDate: event.target.value }))} className="vn-input" />
                        <div className="grid gap-3 sm:grid-cols-2">
                          <input type="date" value={subscriptionForm.trialStartsAt} onChange={(event) => setSubscriptionForm((prev) => ({ ...prev, trialStartsAt: event.target.value }))} className="vn-input" />
                          <input type="date" value={subscriptionForm.trialEndsAt} onChange={(event) => setSubscriptionForm((prev) => ({ ...prev, trialEndsAt: event.target.value }))} className="vn-input" />
                          <input type="date" value={subscriptionForm.demoStartsAt} onChange={(event) => setSubscriptionForm((prev) => ({ ...prev, demoStartsAt: event.target.value }))} className="vn-input" />
                          <input type="date" value={subscriptionForm.demoEndsAt} onChange={(event) => setSubscriptionForm((prev) => ({ ...prev, demoEndsAt: event.target.value }))} className="vn-input" />
                        </div>
                        <textarea value={subscriptionForm.notes} onChange={(event) => setSubscriptionForm((prev) => ({ ...prev, notes: event.target.value }))} className="vn-input min-h-[72px]" placeholder="Notes" />
                        <input value={subscriptionForm.reason} onChange={(event) => setSubscriptionForm((prev) => ({ ...prev, reason: event.target.value }))} className="vn-input" placeholder="Change reason" />
                        <button type="submit" disabled={busy === 'save-subscription'} className="vn-btn vn-btn-primary w-full">
                          <Save className="h-4 w-4" />
                          Save subscription
                        </button>
                      </div>
                    </form>

                    <form onSubmit={handleDiscountCreate} className="rounded-lg border border-[var(--vn-border-subtle)] bg-white p-5 shadow-[var(--vn-shadow-card)]">
                      <h3 className="flex items-center gap-2 text-base font-bold text-[var(--vn-text-strong)]"><Tag className="h-4 w-4" /> Discount</h3>
                      {selectedBranch.discount_id ? (
                        <div className="mt-4 space-y-3">
                          <div className="rounded-md bg-amber-50 p-3 text-sm font-semibold text-amber-800">
                            {titleCase(selectedBranch.discount_type ?? '')}: {selectedBranch.discount_value}{selectedBranch.discount_type === 'percentage' ? '%' : ` ${selectedBranch.currency ?? 'INR'}`}
                          </div>
                          <input value={discountForm.reason} onChange={(event) => setDiscountForm((prev) => ({ ...prev, reason: event.target.value }))} className="vn-input" placeholder="Revocation reason" />
                          <button type="button" onClick={() => void runAction('revoke-discount', async () => {
                            await revokeBranchSubscriptionDiscount(selectedBranch.discount_id!, discountForm.reason.trim());
                            await reload(selectedBranch.organization_id, selectedBranch.id, selectedPlanId);
                          })} disabled={!discountForm.reason.trim()} className="vn-btn vn-btn-secondary w-full">
                            Revoke discount
                          </button>
                        </div>
                      ) : (
                        <div className="mt-4 space-y-3">
                          <select value={discountForm.discountType} onChange={(event) => setDiscountForm((prev) => ({ ...prev, discountType: event.target.value as DiscountType }))} className="vn-input">
                            {discountTypes.map((type) => <option key={type} value={type}>{titleCase(type)}</option>)}
                          </select>
                          <input type="number" min="0" step="0.01" value={discountForm.discountValue} onChange={(event) => setDiscountForm((prev) => ({ ...prev, discountValue: event.target.value }))} className="vn-input" placeholder="Discount value" />
                          <input type="date" value={discountForm.expiresAt} onChange={(event) => setDiscountForm((prev) => ({ ...prev, expiresAt: event.target.value }))} className="vn-input" />
                          <input value={discountForm.reason} onChange={(event) => setDiscountForm((prev) => ({ ...prev, reason: event.target.value }))} className="vn-input" placeholder="Reason" />
                          <button type="submit" disabled={!selectedBranch.subscription_id || busy === 'create-discount'} className="vn-btn vn-btn-primary w-full">
                            Add discount
                          </button>
                        </div>
                      )}
                    </form>

                    <div className="rounded-lg border border-[var(--vn-border-subtle)] bg-white p-5 shadow-[var(--vn-shadow-card)]">
                      <h3 className="flex items-center gap-2 text-base font-bold text-[var(--vn-text-strong)]"><History className="h-4 w-4" /> Audit trail</h3>
                      <div className="mt-4 space-y-3">
                        {audit.length === 0 ? <div className="text-sm text-[var(--vn-text-muted)]">No audit rows.</div> : audit.map((row) => (
                          <div key={row.id} className="rounded-md border border-[var(--vn-border-subtle)] p-3">
                            <div className="text-xs font-bold text-[var(--vn-text-strong)]">{titleCase(row.event_type)}</div>
                            <div className="mt-1 text-xs text-[var(--vn-text-muted)]">{row.reason ?? 'No reason'} - {new Date(row.created_at).toLocaleString()}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {section === 'plans' && (
            <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_390px]">
              <div className="rounded-lg border border-[var(--vn-border-subtle)] bg-white shadow-[var(--vn-shadow-card)]">
                <div className="border-b border-[var(--vn-border-subtle)] p-5">
                  <h2 className="text-base font-bold text-[var(--vn-text-strong)]">Plans & Pricing</h2>
                </div>
                <div className="divide-y divide-[var(--vn-border-subtle)]">
                  {plans.map((plan) => (
                    <button key={plan.id} type="button" onClick={() => setSelectedPlanId(plan.id)} className={`flex w-full flex-col gap-3 p-5 text-left md:flex-row md:items-center md:justify-between ${selectedPlanId === plan.id ? 'bg-[var(--vn-color-primary-50)]' : 'hover:bg-slate-50'}`}>
                      <div>
                        <div className="text-sm font-bold text-[var(--vn-text-strong)]">{plan.name}</div>
                        <div className="mt-1 text-xs text-[var(--vn-text-muted)]">{plan.code} - {titleCase(plan.billing_cycle)} - {plan.assigned_branch_count} branches</div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-extrabold text-[var(--vn-text-strong)]">{money(plan.base_price_amount, plan.currency)}</span>
                        <StatusBadge active={plan.is_active} />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <form onSubmit={handlePlanSave} className="rounded-lg border border-[var(--vn-border-subtle)] bg-white p-5 shadow-[var(--vn-shadow-card)]">
                  <h3 className="text-base font-bold text-[var(--vn-text-strong)]">{selectedPlan ? 'Edit plan' : 'Create plan'}</h3>
                  <div className="mt-4 space-y-3">
                    <input value={planForm.code} onChange={(event) => setPlanForm((prev) => ({ ...prev, code: event.target.value }))} className="vn-input" placeholder="Code" />
                    <input value={planForm.name} onChange={(event) => setPlanForm((prev) => ({ ...prev, name: event.target.value }))} className="vn-input" placeholder="Name" />
                    <textarea value={planForm.description} onChange={(event) => setPlanForm((prev) => ({ ...prev, description: event.target.value }))} className="vn-input min-h-[72px]" placeholder="Description" />
                    <select value={planForm.billingCycle} onChange={(event) => setPlanForm((prev) => ({ ...prev, billingCycle: event.target.value as BillingCycle }))} className="vn-input">
                      {billingCycles.map((cycle) => <option key={cycle} value={cycle}>{titleCase(cycle)}</option>)}
                    </select>
                    {!selectedPlan && <input type="number" min="0" step="0.01" value={planForm.basePriceAmount} onChange={(event) => setPlanForm((prev) => ({ ...prev, basePriceAmount: event.target.value }))} className="vn-input" placeholder="Base price" />}
                    <input value={planForm.currency} onChange={(event) => setPlanForm((prev) => ({ ...prev, currency: event.target.value }))} className="vn-input" placeholder="Currency" />
                    <label className="flex items-center gap-2 text-sm font-semibold text-[var(--vn-text-strong)]">
                      <input type="checkbox" checked={planForm.isActive} onChange={(event) => setPlanForm((prev) => ({ ...prev, isActive: event.target.checked }))} />
                      Active
                    </label>
                    <button type="submit" disabled={busy === 'save-plan'} className="vn-btn vn-btn-primary w-full">
                      <Save className="h-4 w-4" />
                      Save plan
                    </button>
                    <button type="button" onClick={() => { setSelectedPlanId(''); setPlanForm({ code: '', name: '', description: '', billingCycle: 'monthly', basePriceAmount: '0', currency: 'INR', isActive: true }); }} className="vn-btn vn-btn-ghost w-full">
                      New plan
                    </button>
                    {selectedPlan?.is_active && (
                      <button type="button" onClick={() => void runAction('deactivate-plan', async () => {
                        await deactivateSubscriptionPlan(selectedPlan.id);
                        await reload(selectedOrgId, selectedBranchId, selectedPlan.id);
                      })} className="vn-btn vn-btn-secondary w-full">
                        Deactivate plan
                      </button>
                    )}
                  </div>
                </form>

                {selectedPlan && (
                  <form onSubmit={handlePlanPrice} className="rounded-lg border border-[var(--vn-border-subtle)] bg-white p-5 shadow-[var(--vn-shadow-card)]">
                    <h3 className="text-base font-bold text-[var(--vn-text-strong)]">Price change</h3>
                    <div className="mt-4 space-y-3">
                      <input type="number" min="0" step="0.01" value={priceForm.amount} onChange={(event) => setPriceForm((prev) => ({ ...prev, amount: event.target.value }))} className="vn-input" placeholder="New price" />
                      <input value={priceForm.reason} onChange={(event) => setPriceForm((prev) => ({ ...prev, reason: event.target.value }))} className="vn-input" placeholder="Reason" />
                      <button type="submit" disabled={!priceForm.reason.trim()} className="vn-btn vn-btn-primary w-full">Update price</button>
                    </div>
                    <div className="mt-5 space-y-3">
                      {priceHistory.map((row) => (
                        <div key={row.id} className="rounded-md border border-[var(--vn-border-subtle)] p-3 text-xs">
                          <div className="font-bold text-[var(--vn-text-strong)]">{money(row.old_price_amount, row.currency)} to {money(row.new_price_amount, row.currency)}</div>
                          <div className="mt-1 text-[var(--vn-text-muted)]">{row.reason} - {new Date(row.changed_at).toLocaleString()}</div>
                        </div>
                      ))}
                    </div>
                  </form>
                )}
              </div>
            </div>
          )}

          {section === 'settings' && (
            <div className="rounded-lg border border-[var(--vn-border-subtle)] bg-white p-6 shadow-[var(--vn-shadow-card)]">
              <h2 className="text-lg font-extrabold text-[var(--vn-text-strong)]">Settings/Profile</h2>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <div className="rounded-md border border-[var(--vn-border-subtle)] p-4">
                  <div className="text-xs font-semibold uppercase text-[var(--vn-text-muted)]">Name</div>
                  <div className="mt-1 text-sm font-bold text-[var(--vn-text-strong)]">{user?.name}</div>
                </div>
                <div className="rounded-md border border-[var(--vn-border-subtle)] p-4">
                  <div className="text-xs font-semibold uppercase text-[var(--vn-text-muted)]">Email</div>
                  <div className="mt-1 text-sm font-bold text-[var(--vn-text-strong)]">{user?.email}</div>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <button type="button" onClick={handleChangePassword} className="vn-btn vn-btn-primary">
                  <KeyRound className="h-4 w-4" />
                  Change password
                </button>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
