import type { Metadata } from 'next';

import { LoginForm } from './LoginForm';

export const metadata: Metadata = {
  title: 'Admin Login',
};

export default function AdminLoginPage() {
  return (
    <main className="min-h-screen bg-[#f5f8f6] px-4 py-10 text-[#10231b]">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-md items-center">
        <section className="w-full rounded-lg border border-[#d9e5de] bg-white p-8 shadow-sm">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#92783d]">
              Bandos Panha
            </p>
            <h1 className="mt-3 text-3xl font-bold text-[#0f3d2e]">Admin Login</h1>
          </div>
          <LoginForm />
        </section>
      </div>
    </main>
  );
}
