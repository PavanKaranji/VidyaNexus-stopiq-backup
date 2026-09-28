import {useState, type FormEvent} from 'react';
import {Mail, UserPlus} from 'lucide-react';
import {addPlatformBranchUser, requestServerPasswordSetup, type InitialBranchUser} from '../../services/neonApi';

export default function BranchUserOnboarding({branchId}: {branchId: string}) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<InitialBranchUser>({role: 'principal', name: '', email: ''});
  const [created, setCreated] = useState<InitialBranchUser | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [emailRequested, setEmailRequested] = useState(false);
  const [setupUrl, setSetupUrl] = useState('');

  async function sendSetup(email: string) {
    setEmailError(''); setEmailRequested(false); setSetupUrl('');
    try {
      const result = await requestServerPasswordSetup(email);
      if (result.resetToken) setSetupUrl(`${window.location.origin}/login#setupToken=${encodeURIComponent(result.resetToken)}`);
      else setEmailRequested(true);
    } catch (e) {setEmailError(e instanceof Error ? e.message : 'Password setup email could not be sent.');}
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (busy) return;
    setBusy(true); setError(''); setCreated(null); setEmailError(''); setEmailRequested(false); setSetupUrl('');
    try {
      const user = await addPlatformBranchUser(branchId, {...form, name: form.name.trim(), email: form.email.trim()});
      setCreated(user); setForm({role: 'principal', name: '', email: ''}); setOpen(false);
      await sendSetup(user.email);
    } catch (e) {setError(e instanceof Error ? e.message : 'User could not be created.');}
    finally {setBusy(false);}
  }

  return <section aria-label="Branch user onboarding" className="border-y border-[var(--vn-border-subtle)] py-5">
    <div className="flex items-center justify-between gap-3">
      <h3 className="text-base font-bold">Branch access</h3>
      <button type="button" className="vn-btn vn-btn-secondary" disabled={busy} onClick={() => setOpen(!open)}><UserPlus size={16}/>{open ? 'Cancel' : 'Add User'}</button>
    </div>
    {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
    {open && <form onSubmit={submit} className="mt-4 grid gap-3">
      <label className="text-sm">Role<select aria-label="New branch user role" className="vn-input mt-1 w-full" value={form.role} disabled={busy} onChange={e => setForm({...form, role: e.target.value as InitialBranchUser['role']})}>
        <option value="principal">Principal</option><option value="administrator">Administrator</option><option value="accountant">Accountant</option>
      </select></label>
      <label className="text-sm">Name<input aria-label="New branch user name" className="vn-input mt-1 w-full" required disabled={busy} value={form.name} onChange={e => setForm({...form, name: e.target.value})}/></label>
      <label className="text-sm">Email<input aria-label="New branch user email" className="vn-input mt-1 w-full" type="email" required disabled={busy} value={form.email} onChange={e => setForm({...form, email: e.target.value})}/></label>
      <button className="vn-btn vn-btn-primary" disabled={busy || !form.name.trim() || !form.email.trim()}><UserPlus size={16}/>{busy ? 'Creating...' : 'Create user'}</button>
    </form>}
    {created && <div className="mt-4 grid gap-2 text-sm break-words">
      <p role="status">{created.name} ({created.role}) created: {created.email}</p>
      {emailRequested && <p role="status">Setup email requested. Ask the user to check their inbox.</p>}
      {setupUrl && <label>Development setup link<input aria-label="New user setup link" className="vn-input mt-1 w-full" readOnly value={setupUrl} onFocus={e => e.target.select()}/></label>}
      {emailError && <><p role="alert">Account created, but email failed: {emailError}</p>
        <button type="button" className="vn-btn vn-btn-secondary" disabled={busy} onClick={async () => {setBusy(true);try {await sendSetup(created.email);} finally {setBusy(false);}}}><Mail size={16}/>Retry setup email</button></>}
    </div>}
  </section>;
}
