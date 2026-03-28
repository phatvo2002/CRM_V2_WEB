
'use client';

import AppLayout from '@/app/app-layout';

interface CustomersLayoutProps {
  children: React.ReactNode;
}

export default function CustomersLayout({ children }: CustomersLayoutProps) {
  return <AppLayout>{children}</AppLayout>;
}
