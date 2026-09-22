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
