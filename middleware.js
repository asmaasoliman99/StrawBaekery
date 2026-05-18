import { NextResponse } from 'next/server';

export function middleware(request) {
  const token = request.cookies.get('token')?.value;
  const { pathname } = request.nextUrl;

  if (token && pathname === '/login') {
    return NextResponse.redirect(new URL('/', request.url));
  }

  if (!token && pathname.startsWith('/menu')) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

export const config = {    
  matcher: ['/login', '/menu/:path*'], 
};