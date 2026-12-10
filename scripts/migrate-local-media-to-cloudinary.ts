import 'dotenv/config';
import { prisma } from '../src/lib/db';
import {
  deleteMediaObject,
  getUploadStorageProvider,
  isAllowedMediaType,
  readMediaObject,
  storeMediaObject,
} from '../src/lib/media/media-storage';

const isDryRun = process.argv.includes('--dry-run');
const shouldDeleteLocal = process.argv.includes('--delete-local');

async function main() {
  const provider = getUploadStorageProvider();

  if (provider !== 'cloudinary') {
    throw new Error(`UPLOAD_STORAGE must be set to "cloudinary" in .env (currently "${provider}").`);
  }

  const providerCounts = await prisma.media.groupBy({
    by: ['storageProvider'],
    _count: { _all: true },
  });

  console.log('Current media records by storageProvider:');
  for (const row of providerCounts) {
    console.log(`  - ${row.storageProvider}: ${row._count._all}`);
  }

  const localMedia = await prisma.media.findMany({
    where: { storageProvider: 'local' },
    select: {
      id: true,
      fileName: true,
      mimeType: true,
      storageKey: true,
      url: true,
      status: true,
    },
    orderBy: { createdAt: 'asc' },
  });

  console.log(`\nFound ${localMedia.length} local media record(s). Mode: ${isDryRun ? 'DRY RUN' : 'MIGRATE'}`);

  let migrated = 0;
  let skipped = 0;
  let missing = 0;
  let failed = 0;

  for (let index = 0; index < localMedia.length; index += 1) {
    const item = localMedia[index];
    const progress = `[${index + 1}/${localMedia.length}]`;

    if (!item.storageKey) {
      console.log(`${progress} SKIP (no storageKey): ${item.id} (${item.fileName})`);
      skipped += 1;
      continue;
    }

    if (item.storageKey.startsWith('public/')) {
      console.log(`${progress} SKIP (static public asset): ${item.storageKey} (${item.fileName})`);
      skipped += 1;
      continue;
    }

    if (!isAllowedMediaType(item.mimeType)) {
      console.log(`${progress} SKIP (unsupported mimeType ${item.mimeType}): ${item.storageKey}`);
      skipped += 1;
      continue;
    }

    let localFile: { body: Uint8Array; contentLength: number };

    try {
      localFile = await readMediaObject({
        storageProvider: 'local',
        storageKey: item.storageKey,
        mimeType: item.mimeType,
      });
    } catch {
      console.warn(`${progress} MISSING on disk: ${item.storageKey} (id=${item.id}, file=${item.fileName})`);
      missing += 1;
      continue;
    }

    if (isDryRun) {
      console.log(
        `${progress} READY: ${item.storageKey} (${item.mimeType}, ${localFile.contentLength} bytes, status=${item.status})`,
      );
      migrated += 1;
      continue;
    }

    try {
      const uploaded = await storeMediaObject({
        buffer: localFile.body,
        contentType: item.mimeType,
        storageKey: item.storageKey,
      });

      await prisma.media.update({
        where: { id: item.id },
        data: {
          storageProvider: uploaded.storageProvider,
          storageKey: uploaded.storageKey,
          sourceUrl: uploaded.sourceUrl ?? null,
        },
      });

      if (shouldDeleteLocal) {
        await deleteMediaObject({
          storageProvider: 'local',
          storageKey: item.storageKey,
          mimeType: item.mimeType,
        });
      }

      console.log(`${progress} MIGRATED: ${item.storageKey} -> ${uploaded.storageKey}`);
      migrated += 1;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.error(`${progress} FAILED: ${item.storageKey} (${message})`);
      failed += 1;
    }
  }

  console.log('\nSummary:');
  console.log(`  ${isDryRun ? 'Ready to migrate' : 'Migrated'}: ${migrated}`);
  console.log(`  Skipped: ${skipped}`);
  console.log(`  Missing on disk: ${missing}`);
  console.log(`  Failed: ${failed}`);

  if (failed > 0) {
    process.exitCode = 1;
  }
}

main()
  .catch((error) => {
    console.error('Migration aborted:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
