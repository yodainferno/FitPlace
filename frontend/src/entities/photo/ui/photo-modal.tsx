'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';

export function PhotoModal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const router = useRouter();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label="Фотография"
      className="fixed inset-0 m-auto max-h-[90vh] w-[90vw] max-w-4xl overflow-auto p-4 backdrop:bg-black/60"
      onCancel={(event) => {
        event.preventDefault();
        router.back();
      }}
    >
      <button
        type="button"
        aria-label="Закрыть фотографию"
        onClick={() => router.back()}
      >
        ×
      </button>
      {children}
    </dialog>
  );
}
