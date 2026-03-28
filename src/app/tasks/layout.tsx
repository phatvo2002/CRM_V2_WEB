
'use client';

import AppLayout from '@/app/app-layout';

interface TasksLayoutProps {
  children: React.ReactNode;
}

export default function TasksLayout({ children }: TasksLayoutProps) {
  return <AppLayout>{children}</AppLayout>;
}
