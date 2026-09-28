import {useEffect, useState, type FormEvent} from 'react';
import {Mail, RefreshCw, UserPlus} from 'lucide-react';
import {addPlatformBranchUser, getPendingBranchUsers, resendBranchSetup, type InitialBranchUser, type PendingBranchUser} from '../../services/neonApi';

export default function BranchUserOnboarding({branchId}: {branchId: string}) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<InitialBranchUser>({role:'principal', name:'', email:''});
  const [pending, setPending] = useState<PendingBranchUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [readError, setReadError] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [existing, setExisting] = useState<PendingBranchUser | null>(null);

  async function refresh() {
    setLoading(true); setReadError('');
    try {const {users} = await getPendingBranchUsers(branchId); setPending(users); return users;}
    catch (e) {setReadError(e instanceof Error ? e.message : 'Pending users could not be loaded.'); return null;}
    finally {setLoading(false);}
  }

  useEffect(() => {
    let active = true;
    getPendingBranchUsers(branchId).then(({users}) => {if (active) setPending(users);})
      .catch(e => {if (active) setReadError(e instanceof Error ? e.message : 'Pending users could not be loaded.');})
      .finally(() => {if (active) setLoading(false);});
    return () => {active = false;};
  }, [branchId]);

  async function resend(user: PendingBranchUser) {
    if (busy) return;
    setBusy(true); setError(''); setMessage('');
    try {await resendBranchSetup(branchId, user.id); setMessage(`Setup email sent to ${user.email}. Earlier setup links are no longer valid.`); setExisting(null); setOpen(false);}
    catch(e) {setError(e instanceof Error ? e.message : 'Setup email could not be sent.');}
    finally {await refresh(); setBusy(false);}
  }

  async function submit(event: FormEvent) {
    event.preventDefault(); if (busy) return;
    setBusy(true); setError(''); setMessage(''); setExisting(null);
    let created: PendingBranchUser | null = null;
    try {
      created = await addPlatformBranchUser(branchId, {...form, name:form.name.trim(), email:form.email.trim()});
      setForm({role:'principal', name:'', email:''}); setOpen(false);
      await resendBranchSetup(branchId, created.id);
      setMessage(`${created.name} created. Setup email sent to ${created.email}.`);
    } catch (e) {
      if (created) setError(`Account created, but setup email failed: ${e instanceof Error ? e.message : 'Please retry.'}`);
      else {
        const users = await refresh();
        const match = users?.find(user => user.email.toLowerCase() === form.email.trim().toLowerCase());
        if (match) {setExisting(match); setError('This user already has a pending invitation in this branch.');}
        else setError(e instanceof Error ? e.message : 'User could not be created.');
      }
    } finally {await refresh(); setBusy(false);}
  }

  return <section aria-label="Branch user onboarding" className="border-y border-[var(--vn-border-subtle)] py-5">
    <div className="flex items-center justify-between gap-3">
      <h3 className="text-base font-bold">Branch access</h3>
      <button type="button" className="vn-btn vn-btn-secondary" disabled={busy} onClick={() => setOpen(!open)}><UserPlus size={16}/>{open ? 'Cancel' : 'Add User'}</button>
    </div>
    {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
    {existing && <button type="button" className="vn-btn vn-btn-secondary mt-2" disabled={busy} onClick={() => void resend(existing)}><Mail size={16}/>Resend setup link</button>}
    {message && <p role="status" className="mt-3 break-words text-sm">{message}</p>}
    {open && <form onSubmit={submit} className="mt-4 grid gap-3">
      <label className="text-sm">Role<select aria-label="New branch user role" className="vn-input mt-1 w-full" value={form.role} disabled={busy} onChange={e => setForm({...form, role:e.target.value as InitialBranchUser['role']})}>
        <option value="principal">Principal</option><option value="administrator">Administrator</option><option value="accountant">Accountant</option>
      </select></label>
      <label className="text-sm">Name<input aria-label="New branch user name" className="vn-input mt-1 w-full" required disabled={busy} value={form.name} onChange={e => setForm({...form,name:e.target.value})}/></label>
      <label className="text-sm">Email<input aria-label="New branch user email" className="vn-input mt-1 w-full" type="email" required disabled={busy} value={form.email} onChange={e => setForm({...form,email:e.target.value})}/></label>
      <button className="vn-btn vn-btn-primary" disabled={busy || !form.name.trim() || !form.email.trim()}><UserPlus size={16}/>{busy ? 'Creating...' : 'Create user'}</button>
    </form>}
    <div className="mt-5 flex items-center justify-between"><h4 className="text-sm font-semibold">Pending invitations</h4><button type="button" aria-label="Refresh pending users" title="Refresh pending users" className="vn-btn vn-btn-ghost" disabled={busy || loading} onClick={() => void refresh()}><RefreshCw size={16}/></button></div>
    {readError ? <p role="alert" className="text-sm text-red-700">{readError}</p> : loading ? <p role="status" className="text-sm">Loading pending users...</p> : pending.length === 0 ? <p className="mt-2 text-sm">No pending invitations.</p> : <ul className="mt-2 divide-y divide-[var(--vn-border-subtle)]">
      {pending.map(user => <li key={user.id} className="grid gap-2 py-3 text-sm">
        <div className="min-w-0 break-words"><strong>{user.name}</strong> ({user.role})<br/>{user.email}</div>
        <button type="button" aria-label={`Resend setup link to ${user.email}`} className="vn-btn vn-btn-secondary justify-self-start" disabled={busy} onClick={() => void resend(user)}><Mail size={16}/>Resend setup link</button>
      </li>)}
    </ul>}
  </section>;
}
