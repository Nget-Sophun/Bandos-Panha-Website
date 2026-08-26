export const roleKeys = {
  superAdmin: 'super_admin',
  contentManager: 'content_manager',
  editor: 'editor',
  viewer: 'viewer',
} as const;

export type RoleKey = (typeof roleKeys)[keyof typeof roleKeys];

export const permissionKeys = {
  contentRead: 'content.read',
  contentCreate: 'content.create',
  contentUpdate: 'content.update',
  contentPublish: 'content.publish',
  contentArchive: 'content.archive',
  mediaUpload: 'media.upload',
  mediaUpdate: 'media.update',
  settingsUpdate: 'settings.update',
  usersManage: 'users.manage',
} as const;

export type PermissionKey = (typeof permissionKeys)[keyof typeof permissionKeys];

export const rolePermissionMap: Record<RoleKey, PermissionKey[]> = {
  [roleKeys.superAdmin]: Object.values(permissionKeys),
  [roleKeys.contentManager]: Object.values(permissionKeys).filter(
    (permission) => permission !== permissionKeys.usersManage,
  ),
  [roleKeys.editor]: [
    permissionKeys.contentRead,
    permissionKeys.contentCreate,
    permissionKeys.contentUpdate,
    permissionKeys.mediaUpload,
  ],
  [roleKeys.viewer]: [permissionKeys.contentRead],
};

export type AdminAccessProfile = {
  roleKeys: string[];
  permissionKeys: string[];
};

export function hasRole(profile: AdminAccessProfile, roleKey: RoleKey) {
  return profile.roleKeys.includes(roleKey);
}

export function hasPermission(profile: AdminAccessProfile, permissionKey: PermissionKey) {
  return profile.permissionKeys.includes(permissionKey);
}
