import { auth } from '@/lib/auth'
import { NextResponse } from 'next/server'

export default auth((req) => {
  const isDashboard = req.nextUrl.pathname.startsWith('/dashboard')
  const isApi = req.nextUrl.pathname.startsWith('/api')

  if (isDashboard && !req.auth) {
    return NextResponse.redirect(new URL('/login', req.url))
  }

  if (isApi && req.nextUrl.pathname.startsWith('/api/invoice') && !req.auth) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  return NextResponse.next()
})

export const config = {
  matcher: ['/dashboard/:path*', '/api/invoice/:path*'],
}
