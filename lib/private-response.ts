export function privacyHeaders(api: boolean) {
  const headers = new Headers({
    'Cache-Control': 'private, no-store, max-age=0',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    'X-Robots-Tag': 'noindex, nofollow, noarchive',
  });
  headers.set('Content-Security-Policy', api
    ? "default-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"
    : "object-src 'none'; base-uri 'self'; form-action 'self'");
  return headers;
}

export function protectPage(response: Response) {
  if (!response.headers.get('content-type')?.toLowerCase().startsWith('text/html')) return response;
  const headers = new Headers(response.headers);
  privacyHeaders(false).forEach((value, key) => {
    if (key === 'content-security-policy' && headers.has(key)) headers.append(key, value);
    else headers.set(key, value);
  });
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
