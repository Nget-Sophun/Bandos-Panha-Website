import type { ReactNode } from 'react';

type AdminCardProps = {
  children: ReactNode;
  className?: string;
};

export function AdminCard({ children, className = '' }: AdminCardProps) {
  return (
    <section className={`rounded-lg border border-[#d9e5de] bg-white shadow-sm ${className}`}>
      {children}
    </section>
  );
}
