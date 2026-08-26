'use client';

import { useFormStatus } from 'react-dom';

type CalendarSubmitButtonProps = {
  value: 'draft' | 'publish';
  children: string;
  variant?: 'primary' | 'secondary';
};

export function CalendarSubmitButton({ value, children, variant = 'secondary' }: CalendarSubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <button
      className={
        variant === 'primary'
          ? 'rounded-md bg-[#00502e] px-4 py-2 text-sm font-semibold !text-white transition hover:bg-[#073f28] disabled:cursor-not-allowed disabled:bg-[#7b9489]'
          : 'rounded-md border border-[#c8d8ce] bg-white px-4 py-2 text-sm font-semibold text-[#0f3d2e] transition hover:border-[#00502e] hover:text-[#00502e] disabled:cursor-not-allowed disabled:opacity-60'
      }
      disabled={pending}
      name="intent"
      type="submit"
      value={value}
    >
      {pending ? 'Saving...' : children}
    </button>
  );
}
