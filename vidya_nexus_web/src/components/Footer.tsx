export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-8 text-xs text-gray-500 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
      <p>© {year} Vidyanexus SchoolOS. All rights reserved.</p>
      <p className="font-medium text-gray-400">Version 1.0.0</p>
    </footer>
  );
}
