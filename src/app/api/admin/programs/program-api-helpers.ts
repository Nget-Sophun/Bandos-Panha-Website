import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

import { ContentStatus, MediaStatus, Prisma } from '../../../../../generated/prisma/client';
import { buildAdminRedirectUrl } from '@/lib/admin/redirects';
import { getCurrentAdminUser, hasPermission, permissionKeys, type CurrentAdminUser } from '@/lib/auth';
import {
  canPublishProgramRecord,
  parseProgramFormData,
  type ProgramCardValue,
  type ProgramGalleryImageValue,
  type ProgramLevelValue,
  type ProgramMilestoneValue,
} from '@/lib/programs';
import { prisma } from '@/lib/db';

export async function requirePermission(permissionKey: (typeof permissionKeys)[keyof typeof permissionKeys]) {
  const admin = await getCurrentAdminUser();

  if (!admin) {
    return {
      ok: false as const,
      response: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }),
    };
  }

  if (!hasPermission(admin, permissionKey)) {
    return {
      ok: false as const,
      response: NextResponse.json({ error: 'Forbidden' }, { status: 403 }),
    };
  }

  return {
    ok: true as const,
    admin,
  };
}

export function redirectTo(request: Request, path: string) {
  return NextResponse.redirect(buildAdminRedirectUrl(request, path), 303);
}

export function redirectWithError(request: Request, path: string, message: string) {
  const url = buildAdminRedirectUrl(request, path);
  url.searchParams.set('error', message);
  return NextResponse.redirect(url, 303);
}

async function ensureUniqueSlug(slug: string, currentId: string) {
  const existing = await prisma.program.findUnique({
    where: { slug },
    select: { id: true },
  });

  return !existing || existing.id === currentId;
}

async function upsertExternalFeaturedImage(input: {
  url: string;
  title: string;
}) {
  const media = await prisma.media.upsert({
    where: {
      storageProvider_storageKey: {
        storageProvider: 'external',
        storageKey: input.url,
      },
    },
    update: {
      fileName: `${input.title}.jpg`,
      displayName: input.title,
      mimeType: 'image/jpeg',
      url: input.url,
      sourceUrl: input.url,
      altText: input.title,
      role: 'program_featured_image',
      status: MediaStatus.APPROVED,
    },
    create: {
      fileName: `${input.title}.jpg`,
      displayName: input.title,
      mimeType: 'image/jpeg',
      storageProvider: 'external',
      storageKey: input.url,
      url: input.url,
      sourceUrl: input.url,
      altText: input.title,
      role: 'program_featured_image',
      status: MediaStatus.APPROVED,
    },
    select: { id: true },
  });

  return media.id;
}

async function resolveFeaturedImageId(input: {
  featuredImageId: string | null;
  externalFeaturedImageUrl: string;
  title: string;
}) {
  if (input.externalFeaturedImageUrl) {
    return upsertExternalFeaturedImage({
      url: input.externalFeaturedImageUrl,
      title: `${input.title} featured image`,
    });
  }

  return input.featuredImageId;
}

async function resolveMediaUrl(mediaId: string | null) {
  if (!mediaId) {
    return '';
  }

  const media = await prisma.media.findUnique({
    where: { id: mediaId },
    select: { url: true },
  });

  return media?.url ?? '';
}

export async function buildProgramData(input: {
  request: Request;
  formData: FormData;
  pathOnError: string;
  currentId: string;
  admin: CurrentAdminUser;
}) {
  const parsed = parseProgramFormData(input.formData);

  if (!parsed.ok) {
    return {
      ok: false as const,
      response: redirectWithError(input.request, input.pathOnError, parsed.message),
    };
  }

  const values = parsed.values;

  if (!(await ensureUniqueSlug(values.slug, input.currentId))) {
    return {
      ok: false as const,
      response: redirectWithError(input.request, input.pathOnError, 'Slug is already in use.'),
    };
  }

  const intent = input.formData.get('intent') === 'publish' ? 'publish' : 'draft';

  if (intent === 'publish' && !canPublishProgramRecord(values)) {
    return {
      ok: false as const,
      response: redirectWithError(
        input.request,
        input.pathOnError,
        'Published programs require name, slug, and summary.',
      ),
    };
  }

  const featuredImageId = await resolveFeaturedImageId({
    featuredImageId: values.featuredImageId,
    externalFeaturedImageUrl: values.externalFeaturedImageUrl,
    title: values.name,
  });
  const learningApproachImageUrl = values.learningApproachImageId
    ? await resolveMediaUrl(values.learningApproachImageId)
    : values.learningApproachImageUrl;

  return {
    ok: true as const,
    intent,
    values,
    levels: values.levels,
    learningAreas: values.curriculumHighlights,
    milestones: values.milestones,
    galleryImages: values.galleryImages,
    overviewImageUrl: values.overviewImageUrl,
    overviewImageId: values.overviewImageId,
    campusIds: values.campusIds,
    data: {
      name: values.name,
      slug: values.slug,
      label: values.label || null,
      summary: values.summary,
      overview: values.overview ? { text: values.overview } : Prisma.JsonNull,
      ageRange: values.ageRange || null,
      gradeRange: values.gradeRange || null,
      curriculumHighlights: {
        items: values.curriculumHighlights.map((item) => item.title),
      },
      benefits: {
        items: values.benefits,
      },
      standards: {
        items: values.standards,
      },
      learningApproach: {
        description: values.learningApproachDescription,
        imageId: values.learningApproachImageId,
        imageUrl: learningApproachImageUrl,
        highlights: values.learningApproachHighlights,
      },
      ctaText: values.ctaText || null,
      ctaUrl: values.ctaUrl || null,
      featuredImageId,
      brochureMediaId: values.brochureMediaId,
      sortOrder: values.sortOrder,
      updatedById: input.admin.id,
    },
  };
}

export function getPublishedData(input: {
  intent: 'draft' | 'publish';
  adminId: string;
  wasPublished?: boolean;
}) {
  if (input.intent !== 'publish') {
    return {};
  }

  return {
    status: ContentStatus.PUBLISHED,
    publishedAt: input.wasPublished ? undefined : new Date(),
    publishedById: input.wasPublished ? undefined : input.adminId,
  };
}

export async function syncProgramCampuses(programId: string, campusIds: string[]) {
  await prisma.campusProgram.deleteMany({
    where: { programId },
  });

  if (campusIds.length === 0) {
    return;
  }

  await prisma.campusProgram.createMany({
    data: Array.from(new Set(campusIds)).map((campusId) => ({
      programId,
      campusId,
    })),
  });
}

export async function syncProgramLevels(programId: string, levels: ProgramLevelValue[]) {
  await prisma.programSection.deleteMany({
    where: {
      programId,
      sectionType: 'level',
    },
  });

  if (levels.length === 0) {
    return;
  }

  await prisma.programSection.createMany({
    data: levels.map((level, index) => ({
      programId,
      sectionType: 'level',
      title: level.title,
      subtitle: level.subtitle || null,
      body: {
        description: level.description,
        features: level.features,
        imageUrl: level.imageUrl,
      },
      imageId: level.imageId,
      sortOrder: index + 1,
      isEnabled: true,
    })),
  });
}

export async function syncProgramPageSections(input: {
  programId: string;
  levels: ProgramLevelValue[];
  learningAreas: ProgramCardValue[];
  milestones: ProgramMilestoneValue[];
  galleryImages: ProgramGalleryImageValue[];
  overviewImageUrl: string;
  overviewImageId: string | null;
}) {
  const editableSectionTypes = [
    'level',
    'learning_area',
    'milestone',
    'gallery_image',
    'overview_media',
  ];

  await prisma.programSection.deleteMany({
    where: {
      programId: input.programId,
      sectionType: {
        in: editableSectionTypes,
      },
    },
  });

  const data: Prisma.ProgramSectionCreateManyInput[] = [];

  if (input.overviewImageUrl || input.overviewImageId) {
    data.push({
      programId: input.programId,
      sectionType: 'overview_media',
      title: 'Program Overview',
      body: {
        imageUrl: input.overviewImageUrl,
      },
      imageId: input.overviewImageId,
      sortOrder: 0,
      isEnabled: true,
    });
  }

  data.push(
    ...input.levels.map((level, index) => ({
      programId: input.programId,
      sectionType: 'level',
      title: level.title,
      subtitle: level.subtitle || null,
      body: {
        description: level.description,
        features: level.features,
        imageUrl: level.imageUrl,
      },
      imageId: level.imageId,
      sortOrder: index + 1,
      isEnabled: true,
    })),
  );

  data.push(
    ...input.learningAreas.map((area, index) => ({
      programId: input.programId,
      sectionType: 'learning_area',
      title: area.title,
      body: {
        description: area.description,
        imageUrl: area.imageUrl,
      },
      imageId: area.imageId,
      sortOrder: index + 1,
      isEnabled: true,
    })),
  );

  data.push(
    ...input.milestones.map((milestone, index) => ({
      programId: input.programId,
      sectionType: 'milestone',
      title: milestone.title,
      subtitle: milestone.label,
      body: {
        description: milestone.description,
      },
      sortOrder: index + 1,
      isEnabled: true,
    })),
  );

  data.push(
    ...input.galleryImages.map((image, index) => ({
      programId: input.programId,
      sectionType: 'gallery_image',
      title: `Gallery image ${index + 1}`,
      body: {
        imageUrl: image.imageUrl,
      },
      imageId: image.imageId,
      sortOrder: index + 1,
      isEnabled: true,
    })),
  );

  if (data.length === 0) {
    return;
  }

  await prisma.programSection.createMany({ data });
}

export function revalidateProgramPaths(slug?: string) {
  revalidatePath('/admin/programs');
  revalidatePath('/programs');

  if (slug) {
    revalidatePath(`/programs/${slug}`);
  }
}
