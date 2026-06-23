import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="flex items-center space-x-2 text-sm text-[var(--vn-text-muted)] mb-4">
      <Home className="w-4 h-4 text-[var(--vn-text-subtle)]" />
      {items.map((item, index) => (
        <div key={index} className="flex items-center space-x-2">
          <ChevronRight className="w-4 h-4 text-[var(--vn-text-subtle)]" />
          {item.href ? (
            <a
              href={item.href}
              className="hover:text-[var(--vn-color-primary-700)] transition-colors"
            >
              {item.label}
            </a>
          ) : (
            <span className="text-[var(--vn-text-strong)] font-medium">{item.label}</span>
          )}
        </div>
      ))}
    </nav>
  );
}
