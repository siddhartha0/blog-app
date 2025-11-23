'use client';

import { useEffect } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useAuth } from '../hooks/useAuth';
import { Navbar } from '../components/Navbar.component';

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { data: authData, isLoading } = useAuth();

  useEffect(() => {
    if (isLoading) return;

    if (!authData) {
      const search = searchParams.toString();
      const path = pathname + (search ? `?${search}` : '');
      router.replace(`/login?redirect=${encodeURIComponent(path)}`);
      return;
    }
  }, [isLoading, authData, pathname, searchParams, router]);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (!authData) {
    return null;
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      {children}
    </div>
  );
}
