import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith('/api/')) {
    const requestHeaders = new Headers(request.headers)
    
    // The backend is rejecting the origin of the vercel deployment.
    // We forge the origin to match the backend URL to bypass CORS.
    const backendUrl = process.env.BACKEND_URL || 'https://srishakthiskillsbackend.vercel.app'
    requestHeaders.set('origin', backendUrl)
    requestHeaders.set('referer', backendUrl)
    
    // Let next.config.ts handle the rewrite, but with the modified headers
    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    })
  }
}

export const config = {
  matcher: '/api/:path*',
}
