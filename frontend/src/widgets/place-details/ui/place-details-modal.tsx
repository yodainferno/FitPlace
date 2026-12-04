'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import { X } from 'lucide-react';
import { IconButton } from '@/src/shared/ui/IconButton';

export function PlaceDetailsModal({ children }: { children: ReactNode }) {
  const router = useRouter();
  const panelRef = useRef<HTMLElement>(null);
  const [container, setContainer] = useState<HTMLElement | null>(null);

  useEffect(() => {
    // Wait for the client-only map to mount before adding a portal to its DOM.
    const syncContainer = () => {
      const canvas = document.querySelector('main[lang="ru"] canvas');
      setContainer(canvas?.closest('main') ?? null);
    };
    syncContainer();
    const observer = new MutationObserver(syncContainer);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!container) return;
    const previousFocus = document.activeElement;
    panelRef.current?.focus({ preventScroll: true });

    return () => {
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [container]);

  function closeModal() {
    const url = new URL(window.location.href);
    url.pathname = '/places';

    router.replace(`${url.pathname}${url.search}`, {
      scroll: false,
    });
  }

  if (!container) return null;

  return createPortal(
    <aside
      ref={panelRef}
      tabIndex={-1}
      aria-label="Карточка места"
      className="absolute inset-y-4 left-80 z-3 flex w-96 flex-col overflow-hidden rounded-lg border border-border bg-background text-foreground shadow-panel focus:outline-none"
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return;
        event.preventDefault();
        closeModal();
      }}
    >
      <div className="flex shrink-0 justify-end border-b border-border px-4 py-2">
        <IconButton label="Закрыть карточку места" onClick={closeModal}>
          <X size={20} aria-hidden="true" />
        </IconButton>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-5">
        {children}
      </div>
    </aside>,
    container,
  );
}
