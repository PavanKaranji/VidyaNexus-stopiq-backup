export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-10 pt-6 border-t border-[var(--vn-border-subtle)] text-xs text-[var(--vn-text-subtle)] flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
      <p>© {year} Vidyanexus SchoolOS. All rights reserved.</p>
      <p className="font-medium text-[var(--vn-text-muted)]">Version 1.0.0</p>
    </footer>
  );
}
