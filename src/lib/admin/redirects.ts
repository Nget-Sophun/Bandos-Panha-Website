export function buildAdminRedirectUrl(request: Request, path: string) {
  const forwardedHost = request.headers.get('x-forwarded-host')?.split(',')[0]?.trim();
  const forwardedProto = request.headers.get('x-forwarded-proto')?.split(',')[0]?.trim();
  const host = forwardedHost || request.headers.get('host') || new URL(request.url).host;
  const proto = forwardedProto || new URL(request.url).protocol.replace(':', '') || 'https';
  const origin = `${proto}://${host}`;

  if (path.startsWith('/')) {
    return new URL(path, origin);
  }

  return new URL(`/${path}`, origin);
}
