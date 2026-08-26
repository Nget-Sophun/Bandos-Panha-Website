import type { LucideIcon } from 'lucide-react';

import { AdminCard } from './AdminCard';

type StatCardProps = {
  label: string;
  value: string | number;
  detail: string;
  icon: LucideIcon;
};

export function StatCard({ label, value, detail, icon: Icon }: StatCardProps) {
  return (
    <AdminCard className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-[#607268]">{label}</p>
          <p className="mt-3 text-3xl font-bold text-[#0f3d2e]">{value}</p>
          <p className="mt-2 text-sm text-[#607268]">{detail}</p>
        </div>
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-[#e6f0ea] text-[#00502e]">
          <Icon aria-hidden className="h-5 w-5" />
        </span>
      </div>
    </AdminCard>
  );
}
