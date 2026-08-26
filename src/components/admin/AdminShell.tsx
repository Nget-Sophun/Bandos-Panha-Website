'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Award,
  CalendarDays,
  ChevronRight,
  FileText,
  GraduationCap,
  Home,
  Image,
  LayoutDashboard,
  MapPin,
  Menu,
  Newspaper,
  ReceiptText,
  Settings,
  ShieldCheck,
  PanelsTopLeft,
  UserRoundCog,
  UsersRound,
  X,
} from 'lucide-react';
import { useState } from 'react';

import type { CurrentAdminUser } from '@/lib/auth';
import type { AdminNavIconKey, VisibleAdminNavItem } from './admin-navigation';
import { LogoutButton } from '@/app/admin/LogoutButton';

type AdminShellProps = {
  admin: CurrentAdminUser;
  navItems: VisibleAdminNavItem[];
  children: ReactNode;
};

const navIcons: Record<AdminNavIconKey, typeof LayoutDashboard> = {
  award: Award,
  calendar: CalendarDays,
  dashboard: LayoutDashboard,
  file: FileText,
  graduation: GraduationCap,
  home: Home,
  image: Image,
  map: MapPin,
  news: Newspaper,
  receipt: ReceiptText,
  settings: Settings,
  shield: ShieldCheck,
  userSettings: UserRoundCog,
  users: UsersRound,
  webPages: PanelsTopLeft,
};

function isActivePath(pathname: string, href?: string) {
  if (!href) {
    return false;
  }

  if (href === '/') {
    return false;
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

function isActiveItem(pathname: string, item: VisibleAdminNavItem) {
  return isActivePath(pathname, item.href) || Boolean(item.children?.some((child) => isActiveItem(pathname, child)));
}

export function AdminShell({ admin, navItems, children }: AdminShellProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f5f8f6] text-[#10231b]">
      <button
        aria-label={isOpen ? 'Close admin navigation' : 'Open admin navigation'}
        className="fixed left-4 top-4 z-50 inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#c8d8ce] bg-white text-[#0f3d2e] shadow-sm lg:hidden"
        onClick={() => setIsOpen((value) => !value)}
        type="button"
      >
        {isOpen ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
      </button>

      {isOpen ? (
        <button
          aria-label="Close admin navigation overlay"
          className="fixed inset-0 z-30 bg-[#10231b]/30 lg:hidden"
          onClick={() => setIsOpen(false)}
          type="button"
        />
      ) : null}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 transform flex-col border-r border-[#d9e5de] bg-white transition-transform lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="border-b border-[#d9e5de] px-5 py-5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#92783d]">
            Bandos Panha
          </p>
          <h1 className="mt-2 text-xl font-bold text-[#0f3d2e]">Admin</h1>
        </div>

        <nav className="flex-1 px-3 py-4" aria-label="Admin navigation">
          <div className="space-y-1">
            {navItems.map((item) => {
              const Icon = navIcons[item.iconKey];
              const isActive = isActiveItem(pathname, item);

              if (item.children?.length) {
                return (
                  <div className="group relative" key={item.label}>
                    <button
                      aria-haspopup="menu"
                      className={`flex w-full items-center gap-3 rounded-md px-3 py-3 text-left text-sm transition ${
                        isActive
                          ? 'bg-[#e6f0ea] text-[#00502e]'
                          : 'text-[#42544b] hover:bg-[#f2f6f3] hover:text-[#0f3d2e]'
                      }`}
                      title={item.description}
                      type="button"
                    >
                      <Icon aria-hidden className="h-5 w-5 shrink-0" />
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold">{item.label}</span>
                        <span className="block truncate text-xs text-[#6d7e75]">{item.description}</span>
                      </span>
                      <ChevronRight aria-hidden className="h-4 w-4 shrink-0 text-[#6d7e75]" />
                    </button>

                    <div
                      className="invisible absolute left-full top-0 z-50 w-64 pl-2 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"
                      role="menu"
                    >
                      <div className="rounded-md border border-[#d9e5de] bg-white p-2 shadow-lg">
                        {item.children.map((child) => {
                          const ChildIcon = navIcons[child.iconKey];
                          const isChildActive = isActiveItem(pathname, child);

                          return (
                            <Link
                              className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition ${
                                isChildActive
                                  ? 'bg-[#e6f0ea] text-[#00502e]'
                                  : 'text-[#42544b] hover:bg-[#f2f6f3] hover:text-[#0f3d2e]'
                              }`}
                              href={child.href ?? '#'}
                              key={child.href ?? child.label}
                              onClick={() => setIsOpen(false)}
                              role="menuitem"
                              title={child.description}
                            >
                              <ChildIcon aria-hidden className="h-4 w-4 shrink-0" />
                              <span className="min-w-0">
                                <span className="block font-semibold">{child.label}</span>
                                <span className="block truncate text-xs text-[#6d7e75]">{child.description}</span>
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  className={`flex items-center gap-3 rounded-md px-3 py-3 text-sm transition ${
                    isActive
                      ? 'bg-[#e6f0ea] text-[#00502e]'
                      : 'text-[#42544b] hover:bg-[#f2f6f3] hover:text-[#0f3d2e]'
                  }`}
                  href={item.href ?? '#'}
                  key={item.href ?? item.label}
                  onClick={() => setIsOpen(false)}
                  title={item.description}
                >
                  <Icon aria-hidden className="h-5 w-5 shrink-0" />
                  <span className="min-w-0">
                    <span className="block font-semibold">{item.label}</span>
                    <span className="block truncate text-xs text-[#6d7e75]">{item.description}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </nav>

        <div className="border-t border-[#d9e5de] p-4">
          <p className="truncate text-sm font-semibold text-[#0f3d2e]">{admin.name}</p>
          <p className="truncate text-xs text-[#607268]">{admin.email}</p>
        </div>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-[#d9e5de] bg-[#f5f8f6]/95 px-5 py-4 backdrop-blur lg:px-8">
          <div className="flex min-h-10 items-center justify-end gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-[#0f3d2e]">{admin.name}</p>
              <p className="text-xs text-[#607268]">{admin.roleKeys.join(', ') || 'No role'}</p>
            </div>
            <LogoutButton />
          </div>
        </header>

        <div className="px-5 py-6 lg:px-8">{children}</div>
      </div>
    </div>
  );
}
