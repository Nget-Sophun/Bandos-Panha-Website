import { NextResponse } from 'next/server';

import { destroyCurrentAdminSession } from '@/lib/auth';

export async function POST() {
  await destroyCurrentAdminSession();

  return NextResponse.json({
    ok: true,
    redirectTo: '/admin/login',
  });
}
