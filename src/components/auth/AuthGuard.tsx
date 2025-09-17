'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { UserRole } from '@/types';

interface AuthGuardProps {
  children: React.ReactNode;
  requiredRoles?: UserRole[];
  redirectTo?: string;
}

export function AuthGuard({ 
  children, 
  requiredRoles = ['citizen'], 
  redirectTo = '/' 
}: AuthGuardProps) {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'loading') return; // Still loading

    if (!session) {
      // No session, redirect to login
      router.push('/auth/login');
      return;
    }

    if (requiredRoles.length > 0 && !requiredRoles.includes(session.user.role)) {
      // User doesn't have required role, redirect based on their role
      if (session.user.role === 'superadmin') {
        router.push('/superadmin/dashboard');
      } else if (session.user.role === 'admin') {
        router.push('/admin/dashboard');
      } else {
        router.push('/');
      }
      return;
    }
  }, [session, status, router, requiredRoles, redirectTo]);

  // Show loading while checking auth
  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Show nothing while redirecting
  if (!session || (requiredRoles.length > 0 && !requiredRoles.includes(session.user.role))) {
    return null;
  }

  return <>{children}</>;
}

