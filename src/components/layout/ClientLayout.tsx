'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  // Don't show footer on admin/superadmin pages
  const isAdminPage = pathname.startsWith('/admin') || pathname.startsWith('/superadmin');
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      {!isAdminPage && <Footer />}
    </div>
  );
}
