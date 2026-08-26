import { randomUUID } from 'node:crypto';
import { mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { DeleteObjectCommand, GetObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3';

export const allowedMediaTypes = {
  'image/jpeg': { extension: 'jpg', maxBytes: 8 * 1024 * 1024, kind: 'image' },
  'image/png': { extension: 'png', maxBytes: 8 * 1024 * 1024, kind: 'image' },
  'image/webp': { extension: 'webp', maxBytes: 8 * 1024 * 1024, kind: 'image' },
  'image/gif': { extension: 'gif', maxBytes: 8 * 1024 * 1024, kind: 'image' },
  'image/avif': { extension: 'avif', maxBytes: 8 * 1024 * 1024, kind: 'image' },
  'application/pdf': { extension: 'pdf', maxBytes: 15 * 1024 * 1024, kind: 'document' },
} as const;

export type AllowedMediaType = keyof typeof allowedMediaTypes;
export type MediaStorageProvider = 'local' | 'spaces';

export type StoredMediaObject = {
  storageProvider: MediaStorageProvider;
  storageKey: string;
};

export type ServedMediaObject = {
  body: Uint8Array;
  contentLength: number;
};

function normalizeUploadStorage(value: string | undefined): MediaStorageProvider {
  return value === 'spaces' ? 'spaces' : 'local';
}

export function getUploadStorageProvider(): MediaStorageProvider {
  return normalizeUploadStorage(process.env.UPLOAD_STORAGE);
}

function normalizeStoragePrefix(value: string | undefined) {
  return (value ?? '')
    .trim()
    .replaceAll('\\', '/')
    .replace(/^\/+|\/+$/g, '');
}

export function isAllowedMediaType(mimeType: string): mimeType is AllowedMediaType {
  return Object.hasOwn(allowedMediaTypes, mimeType);
}

function mediaTypeFromFileName(fileName: string): AllowedMediaType | null {
  const extension = path.extname(fileName).toLowerCase();

  switch (extension) {
    case '.jpg':
    case '.jpeg':
      return 'image/jpeg';
    case '.png':
      return 'image/png';
    case '.webp':
      return 'image/webp';
    case '.gif':
      return 'image/gif';
    case '.avif':
      return 'image/avif';
    case '.pdf':
      return 'application/pdf';
    default:
      return null;
  }
}

function uploadMediaType(file: File): AllowedMediaType | null {
  if (isAllowedMediaType(file.type)) {
    return file.type;
  }

  return mediaTypeFromFileName(file.name);
}

export function validateUploadFile(file: File) {
  if (!file || file.size === 0) {
    return { ok: false as const, message: 'Choose an image or PDF to upload.' };
  }

  const contentType = uploadMediaType(file);

  if (!contentType) {
    return { ok: false as const, message: 'Only JPG, PNG, WebP, GIF, AVIF, and PDF files are allowed.' };
  }

  const config = allowedMediaTypes[contentType];

  if (file.size > config.maxBytes) {
    const maxMb = Math.floor(config.maxBytes / 1024 / 1024);
    return { ok: false as const, message: `${config.kind === 'image' ? 'Images' : 'PDFs'} must be ${maxMb} MB or smaller.` };
  }

  return { ok: true as const, config, contentType };
}

function startsWithBytes(buffer: Uint8Array, bytes: number[]) {
  return bytes.every((byte, index) => buffer[index] === byte);
}

function asciiAt(buffer: Uint8Array, start: number, length: number) {
  return String.fromCharCode(...buffer.slice(start, start + length));
}

export function validateMediaSignature(contentType: AllowedMediaType, buffer: Uint8Array) {
  let isValid = false;

  switch (contentType) {
    case 'image/jpeg':
      isValid = startsWithBytes(buffer, [0xff, 0xd8, 0xff]);
      break;
    case 'image/png':
      isValid = startsWithBytes(buffer, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
      break;
    case 'image/webp':
      isValid = asciiAt(buffer, 0, 4) === 'RIFF' && asciiAt(buffer, 8, 4) === 'WEBP';
      break;
    case 'image/gif':
      isValid = asciiAt(buffer, 0, 6) === 'GIF87a' || asciiAt(buffer, 0, 6) === 'GIF89a';
      break;
    case 'image/avif':
      isValid = asciiAt(buffer, 4, 4) === 'ftyp' && asciiAt(buffer, 8, 24).includes('avif');
      break;
    case 'application/pdf':
      isValid = asciiAt(buffer, 0, 5) === '%PDF-';
      break;
  }

  if (!isValid) {
    return { ok: false as const, message: 'The uploaded file contents do not match the selected file type.' };
  }

  return { ok: true as const };
}

function readUInt16BE(buffer: Uint8Array, offset: number) {
  return (buffer[offset] << 8) | buffer[offset + 1];
}

function readUInt32BE(buffer: Uint8Array, offset: number) {
  return (
    (buffer[offset] * 0x1000000) +
    ((buffer[offset + 1] << 16) | (buffer[offset + 2] << 8) | buffer[offset + 3])
  );
}

function readUInt16LE(buffer: Uint8Array, offset: number) {
  return buffer[offset] | (buffer[offset + 1] << 8);
}

function readUInt24LE(buffer: Uint8Array, offset: number) {
  return buffer[offset] | (buffer[offset + 1] << 8) | (buffer[offset + 2] << 16);
}

export function getImageDimensions(contentType: AllowedMediaType, buffer: Uint8Array) {
  if (contentType === 'image/png' && buffer.length >= 24) {
    return { width: readUInt32BE(buffer, 16), height: readUInt32BE(buffer, 20) };
  }

  if (contentType === 'image/gif' && buffer.length >= 10) {
    return { width: readUInt16LE(buffer, 6), height: readUInt16LE(buffer, 8) };
  }

  if (contentType === 'image/webp' && buffer.length >= 30) {
    const chunk = asciiAt(buffer, 12, 4);

    if (chunk === 'VP8 ' && buffer.length >= 30) {
      return { width: readUInt16LE(buffer, 26) & 0x3fff, height: readUInt16LE(buffer, 28) & 0x3fff };
    }

    if (chunk === 'VP8L' && buffer.length >= 25) {
      const bits = buffer[21] | (buffer[22] << 8) | (buffer[23] << 16) | (buffer[24] << 24);
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }

    if (chunk === 'VP8X' && buffer.length >= 30) {
      return { width: readUInt24LE(buffer, 24) + 1, height: readUInt24LE(buffer, 27) + 1 };
    }
  }

  if (contentType === 'image/jpeg') {
    let offset = 2;

    while (offset + 9 < buffer.length) {
      if (buffer[offset] !== 0xff) {
        offset += 1;
        continue;
      }

      const marker = buffer[offset + 1];
      const length = readUInt16BE(buffer, offset + 2);
      const isStartOfFrame = marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker);

      if (isStartOfFrame) {
        return { width: readUInt16BE(buffer, offset + 7), height: readUInt16BE(buffer, offset + 5) };
      }

      offset += 2 + length;
    }
  }

  return { width: null, height: null };
}

export function buildMediaStorageKey(mimeType: AllowedMediaType) {
  const now = new Date();
  const year = now.getUTCFullYear();
  const month = String(now.getUTCMonth() + 1).padStart(2, '0');
  const extension = allowedMediaTypes[mimeType].extension;
  const prefix = normalizeStoragePrefix(process.env.SPACES_KEY_PREFIX || process.env.UPLOAD_STORAGE_PREFIX);
  const key = `media/${year}/${month}/${randomUUID()}.${extension}`;

  return prefix ? `${prefix}/${key}` : key;
}

function getLocalUploadRoot() {
  return path.resolve(process.cwd(), process.env.LOCAL_UPLOAD_DIR || '.media/uploads');
}

function resolveLocalUploadPath(storageKey: string) {
  const root = getLocalUploadRoot();
  const resolved = path.resolve(root, storageKey);

  if (resolved !== root && !resolved.startsWith(`${root}${path.sep}`)) {
    throw new Error('Invalid local media storage key.');
  }

  return resolved;
}

function getSpacesClient() {
  const endpoint = process.env.SPACES_ENDPOINT;
  const accessKeyId = process.env.SPACES_ACCESS_KEY_ID;
  const secretAccessKey = process.env.SPACES_SECRET_ACCESS_KEY;

  if (!endpoint || !accessKeyId || !secretAccessKey) {
    throw new Error('SPACES_ENDPOINT, SPACES_ACCESS_KEY_ID, and SPACES_SECRET_ACCESS_KEY are required when UPLOAD_STORAGE=spaces.');
  }

  return new S3Client({
    endpoint,
    region: process.env.SPACES_REGION || 'us-east-1',
    credentials: {
      accessKeyId,
      secretAccessKey,
    },
    forcePathStyle: false,
  });
}

function getSpacesBucket() {
  const bucket = process.env.SPACES_BUCKET;

  if (!bucket) {
    throw new Error('SPACES_BUCKET is required when UPLOAD_STORAGE=spaces.');
  }

  return bucket;
}

async function streamToUint8Array(body: unknown) {
  if (!body || typeof (body as { transformToByteArray?: unknown }).transformToByteArray !== 'function') {
    throw new Error('Unable to read media object body.');
  }

  return (body as { transformToByteArray: () => Promise<Uint8Array> }).transformToByteArray();
}

export async function storeMediaObject(input: {
  buffer: Uint8Array;
  contentType: AllowedMediaType;
  storageKey: string;
}): Promise<StoredMediaObject> {
  const storageProvider = getUploadStorageProvider();

  if (storageProvider === 'spaces') {
    await getSpacesClient().send(
      new PutObjectCommand({
        Bucket: getSpacesBucket(),
        Key: input.storageKey,
        Body: input.buffer,
        ContentType: input.contentType,
      }),
    );

    return {
      storageProvider,
      storageKey: input.storageKey,
    };
  }

  const destination = resolveLocalUploadPath(input.storageKey);
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, input.buffer);

  return {
    storageProvider,
    storageKey: input.storageKey,
  };
}

export async function readMediaObject(input: {
  storageProvider: string;
  storageKey: string;
}): Promise<ServedMediaObject> {
  if (input.storageProvider === 'spaces') {
    const response = await getSpacesClient().send(
      new GetObjectCommand({
        Bucket: getSpacesBucket(),
        Key: input.storageKey,
      }),
    );
    const body = await streamToUint8Array(response.Body);

    return {
      body,
      contentLength: response.ContentLength ?? body.byteLength,
    };
  }

  if (input.storageProvider === 'local') {
    const localPath = resolveLocalUploadPath(input.storageKey);
    const [body, fileStats] = await Promise.all([readFile(localPath), stat(localPath)]);

    return {
      body,
      contentLength: fileStats.size,
    };
  }

  throw new Error(`Unsupported media storage provider: ${input.storageProvider}`);
}

export async function deleteMediaObject(input: {
  storageProvider: string;
  storageKey: string | null;
}) {
  if (!input.storageKey) {
    return;
  }

  if (input.storageProvider === 'spaces') {
    await getSpacesClient().send(
      new DeleteObjectCommand({
        Bucket: getSpacesBucket(),
        Key: input.storageKey,
      }),
    );
    return;
  }

  if (input.storageProvider === 'local') {
    await rm(resolveLocalUploadPath(input.storageKey), { force: true });
  }
}
