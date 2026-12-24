'use client';
import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { LogIn, LogOut } from 'lucide-react';
import { authClient } from '@/src/shared/lib/auth-client';
export function AccountControls() {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const [leaving, setLeaving] = useState(false);
  const [failed, setFailed] = useState(false);

  async function signOut() {
    setLeaving(true);
    setFailed(false);
    try {
      const { error } = await authClient.signOut();
      setFailed(Boolean(error));
      if (!error) router.refresh();
    } catch {
      setFailed(true);
    } finally {
      setLeaving(false);
    }
  }

  if (isPending || (!session && pathname === '/auth')) return null;
  return (
    <div className="ml-auto flex items-center gap-2">
      {session ? (
        <>
          <span className="max-w-20 truncate text-sm map:max-w-48">
            {session.user.name}
          </span>
          <button
            type="button"
            onClick={signOut}
            disabled={leaving}
            aria-label="Выйти"
            title="Выйти"
            className="inline-flex min-h-9 items-center gap-2 rounded-md px-2 text-[13px] font-semibold hover:bg-surface disabled:opacity-50"
          >
            <LogOut size={17} aria-hidden="true" />
            <span className="hidden map:inline">
              {leaving ? 'Выходим…' : 'Выйти'}
            </span>
          </button>
          {failed && <span role="alert">Не удалось выйти</span>}
        </>
      ) : (
        <button
          className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold hover:bg-surface"
          onClick={() =>
            router.push(
              '/auth?from=' +
                encodeURIComponent(pathname + window.location.search),
            )
          }
        >
          <LogIn size={17} />
          Войти
        </button>
      )}
    </div>
  );
}
