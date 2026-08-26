import { ContentStatus, MediaStatus } from '../../../generated/prisma/client';

export const PUBLIC_CONTENT_STATUS = ContentStatus.PUBLISHED;
export const PUBLIC_MEDIA_STATUS = MediaStatus.APPROVED;

export const publicContentWhere = {
  status: PUBLIC_CONTENT_STATUS,
} as const;

export const publicMediaWhere = {
  status: PUBLIC_MEDIA_STATUS,
} as const;

export function publishedAtNow() {
  return {
    status: PUBLIC_CONTENT_STATUS,
    publishedAt: new Date(),
  } as const;
}
  