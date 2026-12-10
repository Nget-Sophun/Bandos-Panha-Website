import { randomUUID } from 'node:crypto';
import { mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { v2 as cloudinary, type UploadApiResponse } from 'cloudinary';

export const allowedMediaTypes = {
  'image/jpeg': { extension: 'jpg', maxBytes: 8 * 1024 * 1024, kind: 'image' },
  'image/png': { extension: 'png', maxBytes: 8 * 1024 * 1024, kind: 'image' },
  'image/webp': { extension: 'webp', maxBytes: 8 * 1024 * 1024, kind: 'image' },
  'image/gif': { extension: 'gif', maxBytes: 8 * 1024 * 1024, kind: 'image' },
  'image/avif': { extension: 'avif', maxBytes: 8 * 1024 * 1024, kind: 'image' },
  'application/pdf': { extension: 'pdf', maxBytes: 15 * 1024 * 1024, kind: 'document' },
} as const;

export type AllowedMediaType = keyof typeof allowedMediaTypes;
export type MediaStorageProvider = 'local' | 'cloudinary';

export type StoredMediaObject = {
  storageProvider: MediaStorageProvider;
  storageKey: string;
  sourceUrl?: string | null;
};

export type ServedMediaObject = {
  body: Uint8Array;
  contentLength: number;
};

function normalizeUploadStorage(value: string | undefined): MediaStorageProvider {
  return value?.trim().toLowerCase() === 'cloudinary' ? 'cloudinary' : 'local';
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
  const prefix = normalizeStoragePrefix(process.env.CLOUDINARY_FOLDER || process.env.UPLOAD_STORAGE_PREFIX);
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

type CloudinaryResourceType = 'image' | 'raw';

function getCloudinaryCredentials() {
  const rawUrl = process.env.CLOUDINARY_URL?.trim();

  if (rawUrl) {
    let parsed: URL;

    try {
      parsed = new URL(rawUrl);
    } catch {
      throw new Error('CLOUDINARY_URL must use the format cloudinary://<API_KEY>:<API_SECRET>@<CLOUD_NAME>.');
    }

    const cloudName = parsed.hostname.trim();
    const apiKey = decodeURIComponent(parsed.username).trim();
    const apiSecret = decodeURIComponent(parsed.password).trim();

    if (parsed.protocol !== 'cloudinary:' || !cloudName || !apiKey || !apiSecret) {
      throw new Error('CLOUDINARY_URL must use the format cloudinary://<API_KEY>:<API_SECRET>@<CLOUD_NAME>.');
    }

    return { cloudName, apiKey, apiSecret };
  }

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error(
      'CLOUDINARY_URL (or CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET) is required when UPLOAD_STORAGE=cloudinary.',
    );
  }

  return { cloudName, apiKey, apiSecret };
}

function getCloudinaryClient() {
  const { cloudName, apiKey, apiSecret } = getCloudinaryCredentials();

  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });

  return cloudinary;
}

function getCloudinaryResourceType(mimeType?: string | null, storageKey?: string | null): CloudinaryResourceType {
  if (mimeType === 'application/pdf') {
    return 'raw';
  }

  if (!mimeType && storageKey?.toLowerCase().endsWith('.pdf')) {
    return 'raw';
  }

  return 'image';
}

function toCloudinaryPublicId(storageKey: string, resourceType: CloudinaryResourceType) {
  const normalized = storageKey.trim().replaceAll('\\', '/').replace(/^\/+|\/+$/g, '');

  if (resourceType === 'raw') {
    return normalized;
  }

  return normalized.replace(/\.[^/.]+$/, '');
}

function extensionForMimeType(mimeType?: string | null, storageKey?: string | null) {
  if (mimeType && isAllowedMediaType(mimeType)) {
    return allowedMediaTypes[mimeType].extension;
  }

  const ext = storageKey ? path.extname(storageKey).slice(1).toLowerCase() : '';
  return ext || '';
}

function uploadBufferToCloudinary(input: {
  buffer: Uint8Array;
  publicId: string;
  resourceType: CloudinaryResourceType;
}) {
  const client = getCloudinaryClient();

  return new Promise<UploadApiResponse>((resolve, reject) => {
    const uploadStream = client.uploader.upload_stream(
      {
        public_id: input.publicId,
        resource_type: input.resourceType,
        overwrite: true,
        unique_filename: false,
        use_filename: false,
      },
      (error, result) => {
        if (error || !result) {
          reject(error ?? new Error('Cloudinary upload failed without a response.'));
          return;
        }

        resolve(result);
      },
    );

    uploadStream.end(Buffer.from(input.buffer));
  });
}

async function fetchCloudinaryBytes(url: string) {
  const response = await fetch(url, { cache: 'no-store' });

  if (!response.ok) {
    return null;
  }

  const arrayBuffer = await response.arrayBuffer();
  const body = new Uint8Array(arrayBuffer);

  return {
    body,
    contentLength: body.byteLength,
  };
}

export async function storeMediaObject(input: {
  buffer: Uint8Array;
  contentType: AllowedMediaType;
  storageKey: string;
}): Promise<StoredMediaObject> {
  const storageProvider = getUploadStorageProvider();

  if (storageProvider === 'cloudinary') {
    const resourceType = getCloudinaryResourceType(input.contentType, input.storageKey);
    const publicId = toCloudinaryPublicId(input.storageKey, resourceType);
    const uploaded = await uploadBufferToCloudinary({
      buffer: input.buffer,
      publicId,
      resourceType,
    });

    return {
      storageProvider,
      storageKey: uploaded.public_id,
      sourceUrl: uploaded.secure_url,
    };
  }

  const destination = resolveLocalUploadPath(input.storageKey);
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, input.buffer);

  return {
    storageProvider,
    storageKey: input.storageKey,
    sourceUrl: null,
  };
}

export async function readMediaObject(input: {
  storageProvider: string;
  storageKey: string;
  mimeType?: string | null;
  sourceUrl?: string | null;
}): Promise<ServedMediaObject> {
  if (input.storageProvider === 'cloudinary') {
    const client = getCloudinaryClient();
    const resourceType = getCloudinaryResourceType(input.mimeType, input.storageKey);
    const candidateUrls: string[] = [];

    if (input.sourceUrl && input.sourceUrl.startsWith('https://res.cloudinary.com/')) {
      candidateUrls.push(input.sourceUrl);
    }

    candidateUrls.push(
      client.url(input.storageKey, {
        resource_type: resourceType,
        secure: true,
      }),
    );

    const format = resourceType === 'raw' ? '' : extensionForMimeType(input.mimeType, input.storageKey);
    candidateUrls.push(
      client.utils.private_download_url(input.storageKey, format, {
        resource_type: resourceType,
        type: 'upload',
        expires_at: Math.floor(Date.now() / 1000) + 300,
      }),
    );

    for (const url of new Set(candidateUrls)) {
      const result = await fetchCloudinaryBytes(url);

      if (result) {
        return result;
      }
    }

    throw new Error(`Unable to fetch Cloudinary media object: ${input.storageKey}`);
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
  mimeType?: string | null;
}) {
  if (!input.storageKey) {
    return;
  }

  if (input.storageProvider === 'cloudinary') {
    const client = getCloudinaryClient();
    const resourceType = getCloudinaryResourceType(input.mimeType, input.storageKey);
    const result = await client.uploader.destroy(input.storageKey, {
      resource_type: resourceType,
      invalidate: true,
    });

    if (result?.result === 'not found' && !input.mimeType) {
      const fallbackType: CloudinaryResourceType = resourceType === 'raw' ? 'image' : 'raw';
      await client.uploader.destroy(input.storageKey, {
        resource_type: fallbackType,
        invalidate: true,
      });
    }

    return;
  }

  if (input.storageProvider === 'local') {
    await rm(resolveLocalUploadPath(input.storageKey), { force: true });
  }
}
