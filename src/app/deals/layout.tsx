
'use client';

import AppLayout from '@/app/app-layout';

interface DealsLayoutProps {
  children: React.ReactNode;
}

export default function DealsLayout({ children }: DealsLayoutProps) {
  return <AppLayout>{children}</AppLayout>;
}
