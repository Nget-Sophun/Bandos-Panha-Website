import type { LucideIcon } from 'lucide-react';

import { AdminPageHeader } from './AdminPageHeader';
import { EmptyState } from './EmptyState';

type ModulePlaceholderProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  nextSteps: string[];
};

export function ModulePlaceholder({ title, description, icon, nextSteps }: ModulePlaceholderProps) {
  return (
    <div className="space-y-6">
      <AdminPageHeader title={title} description={description} />
      <EmptyState
        icon={icon}
        title={`${title} module is ready for CRUD screens`}
        description="The protected route, navigation entry, and page shell are in place. Forms, tables, filters, and publish actions will be added in the module build phase."
      />
      <section className="rounded-lg border border-[#d9e5de] bg-white p-5">
        <h2 className="text-base font-bold text-[#0f3d2e]">Remaining Tasks</h2>
        <ul className="mt-4 grid gap-3 text-sm text-[#4f6258] md:grid-cols-2">
          {nextSteps.map((step) => (
            <li className="rounded-md border border-[#edf3ef] bg-[#f8faf9] px-4 py-3" key={step}>
              {step}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
