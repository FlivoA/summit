/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const url = request.nextUrl
  const hostname = request.headers.get('host') || ''

  // If the request comes from the summit subdomain, route it to the /summit folder
  if (hostname === 'summit.stage-x.space' || hostname.startsWith('summit.')) {
    // Let SEO event routes pass through without rewriting to /summit
    if (url.pathname.startsWith('/events/')) {
      return NextResponse.next()
    }
    
    // Prevent rewriting if already on /summit to avoid infinite loops
    if (!url.pathname.startsWith('/summit')) {
      return NextResponse.rewrite(new URL(`/summit${url.pathname === '/' ? '' : url.pathname}`, request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
}
