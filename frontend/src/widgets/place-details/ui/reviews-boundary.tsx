'use client';

import type { ReactNode } from 'react';
import { ErrorBoundary } from 'react-error-boundary';

export function ReviewsBoundary({ children }: { children: ReactNode }) {
  return (
    <ErrorBoundary
      fallback={<p role="alert">Не удалось загрузить отзывы ((</p>}
    >
      {children}
    </ErrorBoundary>
  );
}
