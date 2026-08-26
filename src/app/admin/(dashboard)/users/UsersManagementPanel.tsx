'use client';

import { Edit, Save, Trash2, UserPlus, X } from 'lucide-react';
import { useState } from 'react';
import type { ReactNode } from 'react';

type UserStatusValue = 'ACTIVE' | 'INVITED' | 'DISABLED';

type RoleOption = {
  id: string;
  key: string;
  name: string;
};

type UserListItem = {
  id: string;
  name: string;
  email: string;
  status: UserStatusValue;
  roleKeys: string[];
  roleNames: string[];
  isCurrentUser: boolean;
  canDelete: boolean;
  canEdit: boolean;
};

type UsersManagementPanelProps = {
  roles: RoleOption[];
  users: UserListItem[];
};

const statusOptions: { label: string; value: UserStatusValue }[] = [
  { label: 'Active', value: 'ACTIVE' },
  { label: 'Invited', value: 'INVITED' },
  { label: 'Disabled', value: 'DISABLED' },
];

function fieldClassName() {
  return 'w-full rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm text-[#10231b] outline-none transition focus:border-[#00502e] focus:ring-2 focus:ring-[#00502e]/20';
}

function labelClassName() {
  return 'block text-sm font-semibold text-[#0f3d2e]';
}

function statusClassName(status: UserStatusValue) {
  switch (status) {
    case 'ACTIVE':
      return 'bg-emerald-50 text-emerald-700 ring-emerald-200';
    case 'DISABLED':
      return 'bg-stone-100 text-stone-600 ring-stone-200';
    default:
      return 'bg-amber-50 text-amber-700 ring-amber-200';
  }
}

function statusLabel(status: UserStatusValue) {
  return status.toLowerCase();
}

export function UsersManagementPanel({ roles, users }: UsersManagementPanelProps) {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserListItem | null>(null);

  function renderRoleCheckboxes(selectedRoleKeys: string[] = []) {
    const selected = new Set(selectedRoleKeys);

    return (
      <div className="grid gap-2 sm:grid-cols-2">
        {roles.map((role) => (
          <label className="flex items-center gap-2 rounded-md border border-[#edf3ef] bg-[#f8faf9] px-3 py-2 text-sm font-semibold text-[#0f3d2e]" key={role.id}>
            <input
              className="h-4 w-4 accent-[#00502e]"
              defaultChecked={selected.has(role.key)}
              name="roleKeys"
              type="checkbox"
              value={role.key}
            />
            {role.name}
          </label>
        ))}
      </div>
    );
  }

  return (
    <>
      <div className="flex justify-end">
        <button
          className="inline-flex items-center gap-2 rounded-md bg-[#00502e] px-4 py-2 text-sm font-semibold !text-white transition hover:bg-[#0f3d2e]"
          onClick={() => setIsCreateOpen(true)}
          type="button"
        >
          <UserPlus className="h-4 w-4" />
          Create New User
        </button>
      </div>

      <div className="overflow-hidden rounded-lg border border-[#d9e5de] bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse text-left text-sm">
            <thead className="border-b border-[#d9e5de] bg-[#f8faf9] text-xs uppercase tracking-[0.08em] text-[#607268]">
              <tr>
                <th className="px-5 py-4">User</th>
                <th className="px-5 py-4">Email</th>
                <th className="px-5 py-4">Roles</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf3ef]">
              {users.map((user) => (
                <tr className="bg-white align-top transition hover:bg-[#fbfcfb]" key={user.id}>
                  <td className="px-5 py-4">
                    <div className="font-semibold text-[#0f3d2e]">{user.name}</div>
                    {user.isCurrentUser ? <div className="mt-1 text-xs text-[#607268]">Current user</div> : null}
                    {!user.canEdit ? <div className="mt-1 text-xs font-semibold text-[#8a6b00]">Protected account</div> : null}
                  </td>
                  <td className="px-5 py-4 text-[#42544b]">{user.email}</td>
                  <td className="px-5 py-4 text-[#42544b]">{user.roleNames.join(', ') || 'No roles'}</td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${statusClassName(user.status)}`}>
                      {statusLabel(user.status)}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      {user.canEdit ? (
                        <button
                          className="inline-flex items-center gap-2 rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-xs font-semibold text-[#0f3d2e] transition hover:border-[#00502e] hover:text-[#00502e]"
                          onClick={() => setEditingUser(user)}
                          type="button"
                        >
                          <Edit className="h-3.5 w-3.5" />
                          Edit
                        </button>
                      ) : (
                        <span className="rounded-md border border-[#e5d7aa] bg-[#fff8df] px-3 py-2 text-xs font-semibold text-[#8a6b00]">
                          Locked
                        </span>
                      )}
                      {user.canDelete ? (
                        <form
                          action={`/api/admin/users/${user.id}`}
                          method="POST"
                          onSubmit={(event) => {
                            if (!window.confirm(`Delete ${user.name}? This cannot be undone.`)) {
                              event.preventDefault();
                            }
                          }}
                        >
                          <input name="_action" type="hidden" value="delete" />
                          <button className="inline-flex items-center gap-2 rounded-md border border-red-200 bg-white px-3 py-2 text-xs font-semibold text-[#8a2f22] transition hover:bg-red-50" type="submit">
                            <Trash2 className="h-3.5 w-3.5" />
                            Delete
                          </button>
                        </form>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isCreateOpen ? (
        <UserDrawer title="Create Admin User" onClose={() => setIsCreateOpen(false)}>
          <form action="/api/admin/users" className="space-y-5" method="POST">
            <div className="space-y-2">
              <label className={labelClassName()} htmlFor="create-name">Name</label>
              <input className={fieldClassName()} id="create-name" maxLength={120} name="name" required />
            </div>
            <div className="space-y-2">
              <label className={labelClassName()} htmlFor="create-email">Email</label>
              <input className={fieldClassName()} id="create-email" maxLength={180} name="email" required type="email" />
            </div>
            <div className="space-y-2">
              <label className={labelClassName()} htmlFor="create-password">Temporary Password</label>
              <input className={fieldClassName()} id="create-password" minLength={10} name="password" required type="password" />
            </div>
            <fieldset className="space-y-2">
              <legend className={labelClassName()}>Roles</legend>
              {renderRoleCheckboxes()}
            </fieldset>
            <DrawerActions onClose={() => setIsCreateOpen(false)} submitLabel="Create User" submitIcon={<UserPlus className="h-4 w-4" />} />
          </form>
        </UserDrawer>
      ) : null}

      {editingUser ? (
        <UserDrawer title="Edit Admin User" subtitle={editingUser.email} onClose={() => setEditingUser(null)}>
          <form action={`/api/admin/users/${editingUser.id}`} className="space-y-5" method="POST">
            <div className="space-y-2">
              <label className={labelClassName()} htmlFor={`name-${editingUser.id}`}>Name</label>
              <input className={fieldClassName()} defaultValue={editingUser.name} id={`name-${editingUser.id}`} maxLength={120} name="name" required />
            </div>
            <div className="space-y-2">
              <label className={labelClassName()} htmlFor={`email-${editingUser.id}`}>Email</label>
              <input className={fieldClassName()} defaultValue={editingUser.email} id={`email-${editingUser.id}`} maxLength={180} name="email" required type="email" />
            </div>
            <div className="space-y-2">
              <label className={labelClassName()} htmlFor={`status-${editingUser.id}`}>Status</label>
              <select className={fieldClassName()} defaultValue={editingUser.status} id={`status-${editingUser.id}`} name="status">
                {statusOptions.map((status) => (
                  <option key={status.value} value={status.value}>{status.label}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className={labelClassName()} htmlFor={`password-${editingUser.id}`}>New Password</label>
              <input className={fieldClassName()} id={`password-${editingUser.id}`} minLength={10} name="password" placeholder="Leave blank to keep current password" type="password" />
            </div>
            <fieldset className="space-y-2">
              <legend className={labelClassName()}>Roles</legend>
              {renderRoleCheckboxes(editingUser.roleKeys)}
            </fieldset>
            <DrawerActions onClose={() => setEditingUser(null)} submitLabel="Save User" submitIcon={<Save className="h-4 w-4" />} />
          </form>
        </UserDrawer>
      ) : null}
    </>
  );
}

function UserDrawer({
  children,
  onClose,
  subtitle,
  title,
}: {
  children: ReactNode;
  onClose: () => void;
  subtitle?: string;
  title: string;
}) {
  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#10231b]/45" role="dialog" aria-modal="true">
      <button aria-label="Close user panel" className="absolute inset-0 h-full w-full cursor-default" onClick={onClose} type="button" />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-xl flex-col bg-white shadow-2xl animate-in slide-in-from-right duration-300">
        <div className="flex items-start justify-between gap-4 border-b border-[#edf3ef] px-5 py-4">
          <div>
            <h2 className="text-lg font-bold text-[#0f3d2e]">{title}</h2>
            {subtitle ? <p className="mt-1 text-sm text-[#607268]">{subtitle}</p> : null}
          </div>
          <button className="rounded-md border border-[#c8d8ce] p-2 text-[#0f3d2e]" onClick={onClose} type="button" title="Close">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto p-5">{children}</div>
      </aside>
    </div>
  );
}

function DrawerActions({
  onClose,
  submitIcon,
  submitLabel,
}: {
  onClose: () => void;
  submitIcon: ReactNode;
  submitLabel: string;
}) {
  return (
    <div className="sticky bottom-0 -mx-5 flex justify-end gap-2 border-t border-[#edf3ef] bg-white px-5 py-4">
      <button className="rounded-md border border-[#c8d8ce] bg-white px-4 py-2 text-sm font-semibold text-[#0f3d2e]" onClick={onClose} type="button">
        Cancel
      </button>
      <button className="inline-flex items-center gap-2 rounded-md bg-[#00502e] px-4 py-2 text-sm font-semibold !text-white transition hover:bg-[#0f3d2e]" type="submit">
        {submitIcon}
        {submitLabel}
      </button>
    </div>
  );
}
