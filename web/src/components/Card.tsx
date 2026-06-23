import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
}

export default function Card({ children, className = '', onClick, hoverable = false }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={`
        rounded-2xl border border-[var(--vn-border-subtle)] bg-white p-5
        shadow-[var(--vn-shadow-card)]
        transition-all duration-300 ease-out
        ${hoverable ? 'hover:shadow-[var(--vn-shadow-card-hover)] hover:-translate-y-0.5 cursor-pointer' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
