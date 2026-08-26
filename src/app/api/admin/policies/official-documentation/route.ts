import { SettingValueType } from '../../../../../../generated/prisma/client';
import { getPoliciesPageConfig, policiesPageSettingKey } from '@/lib/about-content';
import { permissionKeys } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { recordMediaUsage } from '@/lib/media';
import {
  buildPolicyData,
  redirectTo,
  redirectWithError,
  requirePermission,
  revalidateAboutPaths,
} from '../../about-content-helpers';

function appendUnique(ids: string[], id: string) {
  return Array.from(new Set([...ids, id]));
}

export async function POST(request: Request) {
  const formData = await request.formData();
  const intent = formData.get('intent') === 'publish' ? 'publish' : 'draft';
  const permission = intent === 'publish' ? permissionKeys.contentPublish : permissionKeys.contentCreate;
  const permissionResult = await requirePermission(permission);

  if (!permissionResult.ok) return permissionResult.response;

  const documentMediaId = formData.get('documentMediaId');

  if (typeof documentMediaId !== 'string' || !documentMediaId) {
    return redirectWithError(request, '/admin/policies', 'Document is required.');
  }

  const built = await buildPolicyData({
    request,
    formData,
    pathOnError: '/admin/policies',
    admin: permissionResult.admin,
  });

  if (!built.ok) return built.response;

  const policy = await prisma.policy.create({
    data: {
      ...built.data,
      status: intent === 'publish' ? 'PUBLISHED' : 'DRAFT',
      publishedAt: intent === 'publish' ? new Date() : null,
      publishedById: intent === 'publish' ? permissionResult.admin.id : null,
      createdById: permissionResult.admin.id,
    },
  });

  await recordMediaUsage({
    mediaId: policy.documentMediaId,
    entityType: 'Policy',
    entityId: policy.id,
    fieldName: 'documentMediaId',
  });

  const { config } = await getPoliciesPageConfig();
  const destinations = new Set(
    formData.getAll('displayDestinations').filter((value): value is string => typeof value === 'string'),
  );
  const updatedConfig = {
    ...config,
    generalPolicyIds: destinations.has('general') ? appendUnique(config.generalPolicyIds, policy.id) : config.generalPolicyIds,
    academicPolicyIds: destinations.has('academic') ? appendUnique(config.academicPolicyIds, policy.id) : config.academicPolicyIds,
    conductPolicyIds: destinations.has('conduct') ? appendUnique(config.conductPolicyIds, policy.id) : config.conductPolicyIds,
    privacyPolicyIds: destinations.has('privacy') ? appendUnique(config.privacyPolicyIds, policy.id) : config.privacyPolicyIds,
    documentPolicyIds: destinations.has('official') ? appendUnique(config.documentPolicyIds, policy.id) : config.documentPolicyIds,
  };

  await prisma.siteSetting.upsert({
    where: { key: policiesPageSettingKey },
    update: {
      label: 'Policies And Terms Page',
      group: 'about',
      valueType: SettingValueType.JSON,
      valueString: null,
      valueNumber: null,
      valueBoolean: null,
      valueJson: updatedConfig,
      mediaId: null,
      isPublic: true,
      updatedById: permissionResult.admin.id,
    },
    create: {
      key: policiesPageSettingKey,
      label: 'Policies And Terms Page',
      group: 'about',
      valueType: SettingValueType.JSON,
      valueJson: updatedConfig,
      valueString: null,
      isPublic: true,
      updatedById: permissionResult.admin.id,
    },
  });

  revalidateAboutPaths('policies');
  return redirectTo(request, '/admin/policies?docSaved=1');
}
