import type { LucideIcon } from 'lucide-react';

type EmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export function EmptyState({ icon: Icon, title, description }: EmptyStateProps) {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center rounded-lg border border-dashed border-[#c8d8ce] bg-white px-6 py-12 text-center">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-[#e6f0ea] text-[#00502e]">
        <Icon aria-hidden className="h-6 w-6" />
      </span>
      <h2 className="mt-4 text-lg font-bold text-[#0f3d2e]">{title}</h2>
      <p className="mt-2 max-w-md text-sm leading-6 text-[#607268]">{description}</p>
    </div>
  );
}
