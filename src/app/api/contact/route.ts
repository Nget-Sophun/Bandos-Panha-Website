import { NextResponse } from 'next/server';

import {
  checkInquiryRateLimit,
  saveContactInquiry,
  validateInquiryInput,
} from '@/lib/inquiries';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function getClientIp(request: Request) {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'anonymous'
  );
}

export async function POST(request: Request) {
  try {
    const clientIp = getClientIp(request);
    const rateLimit = checkInquiryRateLimit(clientIp);

    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          ok: false,
          message: `Too many submissions. Please try again in ${rateLimit.retryAfterSeconds} seconds.`,
        },
        {
          status: 429,
          headers: {
            'Retry-After': String(rateLimit.retryAfterSeconds),
          },
        },
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { ok: false, message: 'Invalid JSON request payload.' },
        { status: 400 },
      );
    }

    const validation = validateInquiryInput(body);
    if (!validation.ok) {
      return NextResponse.json(
        { ok: false, message: validation.error },
        { status: 400 },
      );
    }

    const savedInquiry = await saveContactInquiry(validation.data);

    return NextResponse.json(
      {
        ok: true,
        message: 'Thank you! Your inquiry has been sent — our team will contact you within 24 hours.',
        id: savedInquiry.id,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error('Failed to process contact inquiry:', error);
    return NextResponse.json(
      {
        ok: false,
        message: 'A server error occurred while sending your inquiry. Please try again later.',
      },
      { status: 500 },
    );
  }
}
