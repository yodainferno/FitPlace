'use client';

import { type ReactNode, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { X } from 'lucide-react';

export function PlaceDetailsModal({ children }: { children: ReactNode }) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousFocus = document.activeElement;
    dialog.showModal();

    return () => {
      dialog.close();
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label="Карточка места"
      className="m-auto max-h-[calc(100dvh-2rem)] w-[min(40rem,calc(100vw-2rem))] overflow-y-auto rounded-lg border border-current/20 bg-background p-6 text-foreground backdrop:bg-black/45"
      onCancel={(event) => {
        event.preventDefault();
        router.back();
      }}
    >
      <div className="mb-4 flex justify-end">
        <button
          type="button"
          aria-label="Закрыть карточку места"
          title="Закрыть карточку места"
          className="grid size-10 shrink-0 cursor-pointer place-items-center rounded hover:bg-current/10 focus-visible:outline-2 focus-visible:outline-offset-2"
          onClick={() => router.back()}
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      {children}
    </dialog>
  );
}
