'use client';

import { ReactNode, useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { isAuthenticated } from '@/lib/auth';
import { MainLayout } from '../../../components/layout/main-layout';
// import { MainLayout } from '../../../../../frontend_crm/components/layout/main-layout';

interface ClientLayoutProps {
  children: ReactNode;
}

export function ClientLayout({ children }: ClientLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isClient, setIsClient] = useState(false);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    setIsClient(true);
    setIsAuth(isAuthenticated());
  }, []);

  // Redirect logic is now handled by middleware, this is just for client-side protection
  useEffect(() => {
    if (!isClient) return;

    const publicPaths = ['/login', '/register', '/forgot-password'];
    const isPublicPath = publicPaths.some(path => pathname.startsWith(path));

    if (!isAuth && !isPublicPath) {
      router.push(`/login?from=${encodeURIComponent(pathname)}`);
    } else if (isAuth && isPublicPath) {
      router.push('/');
    }
  }, [isClient, isAuth, pathname, router]);

  if (!isClient) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse">Loading...</div>
      </div>
    );
  }

  // Don't render MainLayout for auth pages
  const publicPaths = ['/login', '/register', '/forgot-password'];
  const isPublicPath = publicPaths.some(path => pathname.startsWith(path));

  if (isPublicPath) {
    return <>{children}</>;
  }

  return <MainLayout>{children}</MainLayout>;
}
