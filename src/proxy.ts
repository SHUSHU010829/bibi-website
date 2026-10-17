import { NextResponse, type NextRequest } from 'next/server';

const DOCS_HOST = 'docs.bibi.shushu.tw';
const MAIN_HOST = 'bibi.shushu.tw';

// 文件已併入主站（/docs），舊的 docs 子網域一律導回主站，保留舊連結相容。
export function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const hostname = (
    req.headers.get('x-forwarded-host') ??
    req.headers.get('host') ??
    req.nextUrl.hostname
  ).split(':')[0];

  if (hostname === DOCS_HOST) {
    const target = pathname === '/' ? '/docs' : pathname;
    return NextResponse.redirect(`https://${MAIN_HOST}${target}${search}`, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/((?!_next/|.*\\.).*)',
};
