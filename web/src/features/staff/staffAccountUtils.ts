import { getFirebaseApiKey } from '../../services/firebase';

export function normalizeIndianPhone(phone: string) {
  const trimmed = phone.trim();
  const hasPlus = trimmed.startsWith('+');
  const digits = trimmed.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 12 && digits.startsWith('91')) return `+${digits}`;
  if (hasPlus) return `+${digits}`;
  return digits;
}

export function temporaryPassword(phone: string) {
  const suffix = phone.replace(/\D/g, '').slice(-4).padStart(4, '0');
  return `Vidya@${suffix}`;
}

export function defaultDesignationForRole(role: string) {
  const normalizedRole = role.trim().toLowerCase();
  if (normalizedRole === 'teacher') return 'Teacher';
  if (normalizedRole === 'principal') return 'Principal';
  if (normalizedRole === 'administrator') return 'Administrator';
  return 'Accountant';
}

export async function createFirebaseStaffAccount(email: string, password: string) {
  const response = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${getFirebaseApiKey()}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, returnSecureToken: true }),
  });
  const payload = await response.json();
  if (!response.ok) {
    throw new Error(payload?.error?.message ?? 'Firebase staff account creation failed.');
  }
  return payload.localId as string;
}
