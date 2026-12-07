import { useCallback, useEffect, useState } from "react";
import { useAuthContext } from "../auth/AuthProvider";
import { neonApi } from "../services/neonApi";
type Grant = {
  subject: string;
  name: string;
  phone: string | null;
  role: string;
  active: boolean;
  revoked_at: string | null;
};
type Page = { items: Grant[]; nextCursor: string | null };
export default function TransportAccess() {
  const { user } = useAuthContext();
  const [rows, setRows] = useState<Grant[]>([]),
    [cursor, setCursor] = useState<string | null>(null),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const [name, setName] = useState(""),
    [phone, setPhone] = useState(""),
    [subject, setSubject] = useState(""),
    [role, setRole] = useState("transport_admin");
  const base = `/api/integrations/stopiq/v1/tenants/${user?.organizationId}/branches/${user?.branchId}`;
  const load = useCallback(
    async (after?: string) => {
      setBusy(true);
      setError("");
      try {
        const p = await neonApi<Page>(
          `${base}/access?limit=50${after ? `&after=${encodeURIComponent(after)}` : ""}`,
        );
        setRows((old) => (after ? [...old, ...p.items] : p.items));
        setCursor(p.nextCursor);
      } catch {
        setError("Transport access is unavailable or permission was revoked.");
      } finally {
        setBusy(false);
      }
    },
    [base],
  );
  useEffect(() => {
    void load();
  }, [load]);
  async function send(path: string, body: unknown) {
    setBusy(true);
    setError("");
    try {
      await neonApi(`${base}${path}`, {
        method: "POST",
        body: JSON.stringify(body),
      });
      await load();
    } catch {
      setError("Change rejected. Check scope, session and input, then retry.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="space-y-6 rounded-xl border bg-white p-6 text-slate-900">
      <h1 className="text-2xl font-semibold">Transport access</h1>
      <p>
        Only this branch. Existing ERP roles are unchanged. Parent access
        follows active student assignments automatically.
      </p>
      {error && (
        <p role="alert" className="text-red-700">
          {error}
        </p>
      )}
      <form
        className="flex flex-wrap gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          void send("/access/drivers", { name, phone });
        }}
      >
        <label>
          Driver name
          <input
            className="block rounded border p-3"
            required
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <label>
          Phone (international format)
          <input
            className="block rounded border p-3"
            required
            type="tel"
            pattern="\+[1-9][0-9]{7,14}"
            placeholder="+91…"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </label>
        <button
          disabled={busy}
          className="rounded-lg bg-blue-800 px-4 py-3 text-white"
        >
          Register and grant driver
        </button>
      </form>
      <form
        className="flex flex-wrap gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          void send("/access/grants", { subject, role, active: true });
        }}
      >
        <label>
          Existing ERP user ID
          <input
            className="block rounded border p-3"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
        </label>
        <label>
          Capability
          <select
            className="block rounded border p-3"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="transport_admin">Transport admin</option>
            <option value="driver">Driver</option>
          </select>
        </label>
        <button disabled={busy} className="rounded-lg border px-4 py-3">
          Grant access
        </button>
      </form>
      <div aria-live="polite">
        {busy
          ? "Loading…"
          : rows.length === 0
            ? "No grants in this branch."
            : null}
      </div>
      <ul className="space-y-3">
        {rows.map((r) => (
          <li
            key={r.subject}
            className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4"
          >
            <div>
              {r.name} · {r.role} · {r.phone}
              <div>{r.active ? "Active" : `Revoked ${r.revoked_at ?? ""}`}</div>
            </div>
            {r.role !== "parent" && (
              <button
                className="rounded border px-4 py-3"
                disabled={busy}
                onClick={() => {
                  if (
                    window.confirm(
                      `${r.active ? "Revoke" : "Grant"} transport access for ${r.name}?`,
                    )
                  )
                    void send("/access/grants", {
                      subject: r.subject,
                      role: r.role,
                      active: !r.active,
                    });
                }}
              >
                {r.active ? "Revoke" : "Grant"}
              </button>
            )}
          </li>
        ))}
      </ul>
      {cursor && (
        <button
          disabled={busy}
          className="rounded border px-4 py-3"
          onClick={() => void load(cursor)}
        >
          Load more
        </button>
      )}
    </section>
  );
}
