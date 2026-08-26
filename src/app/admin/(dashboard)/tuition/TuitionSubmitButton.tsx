'use client';

import { useFormStatus } from 'react-dom';

type TuitionSubmitButtonProps = {
  children: string;
  value: 'draft' | 'publish';
  variant?: 'default' | 'primary';
};

export function TuitionSubmitButton({ children, value, variant = 'default' }: TuitionSubmitButtonProps) {
  const { pending } = useFormStatus();
  const className =
    variant === 'primary'
      ? 'rounded-md bg-[#00502e] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0f3d2e] disabled:cursor-not-allowed disabled:opacity-60'
      : 'rounded-md border border-[#c8d8ce] bg-white px-4 py-2 text-sm font-semibold text-[#0f3d2e] transition hover:border-[#00502e] hover:text-[#00502e] disabled:cursor-not-allowed disabled:opacity-60';

  return (
    <button className={className} disabled={pending} name="intent" type="submit" value={value}>
      {pending ? 'Saving...' : children}
    </button>
  );
}
