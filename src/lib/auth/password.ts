import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

const algorithm = 'scrypt';
const keyLength = 64;

export function hashPassword(password: string) {
  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(password, salt, keyLength).toString('hex');

  return `${algorithm}:${salt}:${hash}`;
}

export function verifyPassword(password: string, storedValue: string | null | undefined) {
  if (!storedValue) {
    return false;
  }

  const [storedAlgorithm, salt, storedHash] = storedValue.split(':');

  if (storedAlgorithm !== algorithm || !salt || !storedHash) {
    return false;
  }

  const hash = scryptSync(password, salt, keyLength);
  const stored = Buffer.from(storedHash, 'hex');

  return stored.length === hash.length && timingSafeEqual(stored, hash);
}
