import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';
import { UserRole } from '@/types';

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const { pathname } = req.nextUrl;

    // If no token, redirect to login for protected routes
    if (!token && (pathname.startsWith('/admin') || pathname.startsWith('/superadmin'))) {
      return NextResponse.redirect(new URL('/auth/login', req.url));
    }

    // Role-based access control
    if (token) {
      const userRole = token.role as UserRole;

      // Superadmin can access everything
      if (userRole === 'superadmin') {
        return NextResponse.next();
      }

      // Admin can only access admin routes
      if (userRole === 'admin' && pathname.startsWith('/superadmin')) {
        return NextResponse.redirect(new URL('/admin/dashboard', req.url));
      }

      // Citizens can only access public routes
      if (userRole === 'citizen' && (pathname.startsWith('/admin') || pathname.startsWith('/superadmin'))) {
        return NextResponse.redirect(new URL('/', req.url));
      }
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl;
        
        // Public routes don't require authentication
        if (pathname === '/' || pathname.startsWith('/auth') || pathname.startsWith('/report') || pathname.startsWith('/track')) {
          return true;
        }

        // Protected routes require authentication
        if (pathname.startsWith('/admin') || pathname.startsWith('/superadmin')) {
          return !!token;
        }

        return true;
      },
    },
  }
);

export const config = {
  matcher: [
    '/admin/:path*',
    '/superadmin/:path*',
    '/auth/login'
  ]
};