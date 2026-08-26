import type { ReactNode } from 'react';

type AdminPageHeaderProps = {
  eyebrow?: string;
  title: string;
  description: string;
  actions?: ReactNode;
};

export function AdminPageHeader({ eyebrow = 'Admin', title, description, actions }: AdminPageHeaderProps) {
  return (
    <header className="flex flex-col gap-4 border-b border-[#d9e5de] pb-6 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#92783d]">{eyebrow}</p>
        <h1 className="mt-2 text-3xl font-bold text-[#0f3d2e]">{title}</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-[#4f6258]">{description}</p>
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </header>
  );
}
