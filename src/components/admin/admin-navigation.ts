import { hasPermission, permissionKeys, type CurrentAdminUser } from '@/lib/auth';

export type AdminNavIconKey =
  | 'award'
  | 'calendar'
  | 'file'
  | 'graduation'
  | 'home'
  | 'image'
  | 'map'
  | 'news'
  | 'receipt'
  | 'settings'
  | 'shield'
  | 'users'
  | 'webPages'
  | 'userSettings'
  | 'dashboard';

export type AdminNavItem = {
  href?: string;
  label: string;
  description: string;
  iconKey: AdminNavIconKey;
  isVisible: (admin: CurrentAdminUser) => boolean;
  children?: AdminNavItem[];
};

export type VisibleAdminNavItem = Omit<AdminNavItem, 'children' | 'isVisible'> & {
  children?: VisibleAdminNavItem[];
};

const canReadContent = (admin: CurrentAdminUser) =>
  hasPermission(admin, permissionKeys.contentRead);

const canUseMedia = (admin: CurrentAdminUser) =>
  hasPermission(admin, permissionKeys.contentRead) ||
  hasPermission(admin, permissionKeys.mediaUpload);

export const adminNavItems: AdminNavItem[] = [
  {
    href: '/admin',
    label: 'Dashboard',
    description: 'Overview',
    iconKey: 'dashboard',
    isVisible: canReadContent,
  },
  {
    href: '/admin/news',
    label: 'News',
    description: 'Articles and notices',
    iconKey: 'news',
    isVisible: canReadContent,
  },
  {
    href: '/admin/calendar',
    label: 'Calendar',
    description: 'Events and terms',
    iconKey: 'calendar',
    isVisible: canReadContent,
  },
  {
    label: 'Web Pages',
    description: 'Website page content',
    iconKey: 'webPages',
    isVisible: canReadContent,
    children: [
      {
        href: '/admin/home',
        label: 'Home Page',
        description: 'Homepage content',
        iconKey: 'home',
        isVisible: canReadContent,
      },
      {
        href: '/admin/about-bandos-panha',
        label: 'About Bandos Panha',
        description: 'About page content',
        iconKey: 'file',
        isVisible: canReadContent,
      },
      {
        href: '/admin/admission',
        label: 'Admission',
        description: 'Enrollment content',
        iconKey: 'file',
        isVisible: canReadContent,
      },
      {
        href: '/admin/tuition',
        label: 'Tuition',
        description: 'Fees and payment rules',
        iconKey: 'receipt',
        isVisible: canReadContent,
      },
      {
        href: '/admin/government-and-staff-display',
        label: 'Gov & Staff Display',
        description: 'Public staff sections',
        iconKey: 'users',
        isVisible: canReadContent,
      },
      {
        href: '/admin/award-and-certification',
        label: 'Awards Page',
        description: 'Page content',
        iconKey: 'award',
        isVisible: canReadContent,
      },
      {
        href: '/admin/policies',
        label: 'Policies',
        description: 'Terms and documents',
        iconKey: 'shield',
        isVisible: canReadContent,
      },
    ],
  },
  {
    label: 'Templates',
    description: 'Reusable content records',
    iconKey: 'file',
    isVisible: canReadContent,
    children: [
      {
        href: '/admin/campuses',
        label: 'Campuses',
        description: 'Locations',
        iconKey: 'map',
        isVisible: canReadContent,
      },
      {
        href: '/admin/programs',
        label: 'Programs',
        description: 'Learning pathways',
        iconKey: 'graduation',
        isVisible: canReadContent,
      },
      {
        href: '/admin/staff',
        label: 'Staff',
        description: 'Profiles',
        iconKey: 'users',
        isVisible: canReadContent,
      },
      {
        href: '/admin/awards',
        label: 'Awards',
        description: 'Recognition',
        iconKey: 'award',
        isVisible: canReadContent,
      },
    ],
  },
  {
    href: '/admin/media',
    label: 'Media',
    description: 'Images and files',
    iconKey: 'image',
    isVisible: canUseMedia,
  },
  {
    href: '/admin/settings',
    label: 'Settings',
    description: 'Global site settings',
    iconKey: 'settings',
    isVisible: (admin) => hasPermission(admin, permissionKeys.settingsUpdate),
  },
  {
    href: '/admin/users',
    label: 'Users',
    description: 'Admin access',
    iconKey: 'userSettings',
    isVisible: (admin) => hasPermission(admin, permissionKeys.usersManage),
  },
  {
    href: '/',
    label: 'Public Site',
    description: 'Back to website',
    iconKey: 'home',
    isVisible: () => true,
  },
];

export function getVisibleAdminNavItems(admin: CurrentAdminUser) {
  return adminNavItems
    .map((item) => toVisibleAdminNavItem(item, admin))
    .filter((item): item is VisibleAdminNavItem => Boolean(item));
}

function toVisibleAdminNavItem(item: AdminNavItem, admin: CurrentAdminUser): VisibleAdminNavItem | null {
  if (!item.isVisible(admin)) {
    return null;
  }

  const children = item.children
    ?.map((child) => toVisibleAdminNavItem(child, admin))
    .filter((child): child is VisibleAdminNavItem => Boolean(child));

  if (item.children && !children?.length) {
    return null;
  }

  const { isVisible, children: _children, ...visibleItem } = item;

  return children?.length ? { ...visibleItem, children } : visibleItem;
}
