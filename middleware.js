export const config = { matcher: '/:path*' };
export default function middleware(request) {
  const code = process.env.SITE_CODE;
  if (!code) return new Response('Locked: SITE_CODE not set', { status: 503 });
  const auth = request.headers.get('authorization') || '';
  const expected = 'Basic ' + btoa('Z:' + code);
  if (auth !== expected) {
    return new Response('Z XTB locked', { status: 401, headers: { 'WWW-Authenticate': 'Basic realm="Z XTB", charset="UTF-8"' } });
  }
}
