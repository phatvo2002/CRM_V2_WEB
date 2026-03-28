
'use client';

import AppLayout from '@/app/app-layout';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  return <AppLayout>{children}</AppLayout>;
}
