import type { ReactNode } from 'react';

import { AdminShell } from '@/components/admin/AdminShell';
import { getVisibleAdminNavItems } from '@/components/admin/admin-navigation';
import { requireAdminUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardLayout({ children }: { children: ReactNode }) {
  const admin = await requireAdminUser();
  const navItems = getVisibleAdminNavItems(admin);

  return (
    <AdminShell admin={admin} navItems={navItems}>
      {children}
    </AdminShell>
  );
}
