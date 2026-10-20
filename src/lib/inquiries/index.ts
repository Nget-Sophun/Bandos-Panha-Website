import { prisma } from '@/lib/db';

export type ContactInquiryInput = {
  name: string;
  email: string;
  phone?: string | null;
  inquiryType: string;
  message: string;
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type RateLimitState = {
  count: number;
  resetAt: number;
};

const inquiryAttempts = new Map<string, RateLimitState>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_INQUIRIES_PER_WINDOW = 5;

export function checkInquiryRateLimit(clientIp: string) {
  const now = Date.now();
  const existing = inquiryAttempts.get(clientIp);

  if (!existing || existing.resetAt <= now) {
    inquiryAttempts.set(clientIp, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return { allowed: true };
  }

  if (existing.count >= MAX_INQUIRIES_PER_WINDOW) {
    const retryAfterSeconds = Math.ceil((existing.resetAt - now) / 1000);
    return {
      allowed: false,
      retryAfterSeconds,
    };
  }

  existing.count += 1;
  inquiryAttempts.set(clientIp, existing);
  return { allowed: true };
}

export function validateInquiryInput(body: unknown): {
  ok: true;
  data: ContactInquiryInput;
} | {
  ok: false;
  error: string;
} {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Invalid request body.' };
  }

  const raw = body as Record<string, unknown>;

  const name = typeof raw.name === 'string' ? raw.name.trim() : '';
  const email = typeof raw.email === 'string' ? raw.email.trim() : '';
  const phone = typeof raw.phone === 'string' ? raw.phone.trim() : '';
  const inquiryType = typeof raw.inquiryType === 'string' ? raw.inquiryType.trim() : 'General Inquiries';
  const message = typeof raw.message === 'string' ? raw.message.trim() : '';

  if (!name || name.length < 2) {
    return { ok: false, error: 'Please enter your full name (at least 2 characters).' };
  }
  if (name.length > 100) {
    return { ok: false, error: 'Name must not exceed 100 characters.' };
  }

  if (!email || !emailRegex.test(email)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  if (email.length > 150) {
    return { ok: false, error: 'Email must not exceed 150 characters.' };
  }

  if (phone && phone.length > 30) {
    return { ok: false, error: 'Phone number is too long (maximum 30 characters).' };
  }

  if (!message || message.length < 5) {
    return { ok: false, error: 'Please provide a message with at least 5 characters.' };
  }
  if (message.length > 3000) {
    return { ok: false, error: 'Message must not exceed 3,000 characters.' };
  }

  return {
    ok: true,
    data: {
      name,
      email,
      phone: phone || null,
      inquiryType: inquiryType || 'General Inquiries',
      message,
    },
  };
}

export async function saveContactInquiry(input: ContactInquiryInput) {
  return await prisma.contactInquiry.create({
    data: {
      name: input.name,
      email: input.email,
      phone: input.phone,
      inquiryType: input.inquiryType,
      message: input.message,
    },
  });
}
