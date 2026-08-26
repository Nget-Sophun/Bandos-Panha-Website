'use client';

import { useState } from 'react';

export function LogoutButton() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleLogout() {
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/admin/auth/logout', {
        method: 'POST',
      });
      const result = await response.json();

      window.location.assign(result.redirectTo ?? '/admin/login');
    } catch {
      window.location.assign('/admin/login');
    }
  }

  return (
    <button
      className="rounded-md border border-[#c8d8ce] bg-white px-4 py-2 text-sm font-semibold text-[#0f3d2e] transition hover:border-[#00502e] hover:text-[#00502e] disabled:cursor-not-allowed disabled:opacity-60"
      disabled={isSubmitting}
      onClick={handleLogout}
      type="button"
    >
      {isSubmitting ? 'Signing out...' : 'Logout'}
    </button>
  );
}
