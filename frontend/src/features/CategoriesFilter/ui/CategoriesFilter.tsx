'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useDebouncedCallback } from '@/src/shared/lib';

export function CategoriesFilter() {
  const router = useRouter();

  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('q')?.toString() ?? '';

  const [inputQuery, setInputQuery] = useState<string>(searchQuery);

  const lastSentQueryRef = useRef<string | null>(null);

  function updateRouterValue(query: string) {
    const url = new URL(window.location.href);

    if ((url.searchParams.get('q') ?? '') === query) return;

    if (query) {
      url.searchParams.set('q', query);
    } else {
      url.searchParams.delete('q');
    }

    lastSentQueryRef.current = query;
    router.replace(`${url.pathname}${url.search}`, { scroll: false });
  }

  const { run: runUrlUpdate, cancel: cancelUrlUpdate } = useDebouncedCallback(
    updateRouterValue,
    500,
  );

  function onInputQueryChange(newValue: string) {
    setInputQuery(newValue);
    runUrlUpdate(newValue);
  }

  useEffect(() => {
    if (searchQuery === lastSentQueryRef.current) {
      // Пришёл результат нашей навигации.
      lastSentQueryRef.current = null;
      return;
    }

    // Пришло другое значение: синхронизируем поле с URL.
    lastSentQueryRef.current = null;
    cancelUrlUpdate();
    setInputQuery(searchQuery);
  }, [searchQuery, cancelUrlUpdate]);

  return (
    <div>
      <input
        type="search"
        aria-label="Поиск мест"
        placeholder="Поиск по названию или адресу"
        className="w-full max-w-lg rounded-lg border border-border bg-background px-4 py-3 text-sm focus-visible:outline-primary"
        value={inputQuery}
        onChange={(e) => onInputQueryChange(e.target.value)}
      />
    </div>
  );
}
