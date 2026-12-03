import React from 'react';

import LayoutShell from './LayoutShell';

type BaseLayoutProps = {
  children: React.ReactNode;
};

function BaseLayout(props: BaseLayoutProps) {
  const { children } = props;

  return (
    <div className="flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-lg focus:ring-2 focus:ring-ring focus:ring-offset-2"
      >
        Skip to main content
      </a>
      <LayoutShell>{children}</LayoutShell>
    </div>
  );
}

export default BaseLayout;
