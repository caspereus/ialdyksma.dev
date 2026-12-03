'use client';

import React from 'react';

import { cn } from '@/libs/utils/utils';

type LayoutShellProps = {
  children: React.ReactNode;
};

function LayoutShell({ children }: LayoutShellProps) {
  return (
    <main id="main-content" className={cn('flex min-w-0 flex-col')} tabIndex={-1}>
      {children}
    </main>
  );
}

export default LayoutShell;
