type LoginAttemptState = {
  count: number;
  resetAt: number;
};

const attempts = new Map<string, LoginAttemptState>();
const windowMs = 15 * 60 * 1000;
const maxAttempts = 8;

export function checkLoginRateLimit(key: string) {
  const now = Date.now();
  const existing = attempts.get(key);

  if (!existing || existing.resetAt <= now) {
    attempts.set(key, {
      count: 1,
      resetAt: now + windowMs,
    });

    return { allowed: true };
  }

  if (existing.count >= maxAttempts) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((existing.resetAt - now) / 1000),
    };
  }

  existing.count += 1;
  attempts.set(key, existing);

  return { allowed: true };
}

export function clearLoginRateLimit(key: string) {
  attempts.delete(key);
}
