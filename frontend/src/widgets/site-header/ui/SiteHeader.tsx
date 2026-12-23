'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useId, useRef, useState } from 'react';
import { LayoutDashboard, LogIn, LogOut, Map, Plus, X } from 'lucide-react';
import { authClient } from '@/src/shared/lib/auth-client';
import { cn } from '@/src/shared/lib';
import { IconButton } from '@/src/shared/ui/IconButton';

const navigation = [
  { href: '/places', label: 'Карта', icon: Map },
  { href: '/admin', label: 'Админка', icon: LayoutDashboard },
];

export function SiteHeader() {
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
    } catch {
      setFailed(true);
    } finally {
      setLeaving(false);
    }
  }
  const addDialogRef = useRef<HTMLDialogElement>(null);
  const addTitleId = useId();

  return (
    <header className="relative z-10 flex shrink-0 flex-wrap items-center gap-x-6 gap-y-2 border-b border-border bg-background px-4 py-3 map:px-5 map:py-4">
      <Link
        href="/places"
        aria-label="Fitplace — карта мест"
        className="shrink-0 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        <Image
          src="/brand/fitplace-logo.svg"
          alt="Fitplace"
          width={160}
          height={43}
          loading="eager"
          className="h-auto w-40 dark:hidden"
        />
        <Image
          src="/brand/fitplace-logo-inverse.svg"
          alt="Fitplace"
          width={160}
          height={43}
          loading="eager"
          className="hidden h-auto w-40 dark:block"
        />
      </Link>
      <nav
        aria-label="Основная навигация"
        className="order-3 flex w-full items-center gap-1 map:order-0 map:w-auto"
      >
        {navigation.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href ? 'page' : undefined}
            className={cn(
              'inline-flex min-h-9 items-center justify-center gap-2 rounded-md px-3 text-[13px] font-semibold hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
              pathname === href && 'bg-primary/10 text-primary',
            )}
          >
            <Icon size={17} aria-hidden="true" />
            {label}
          </Link>
        ))}
      </nav>
      <div className="ml-auto flex items-center gap-2">
        <button
          type="button"
          aria-label="Добавить место"
          title="Добавить место"
          aria-haspopup="dialog"
          onClick={() => addDialogRef.current?.showModal()}
          className="inline-flex min-h-9 min-w-9 items-center justify-center gap-2 rounded-md bg-primary px-2 text-[13px] font-semibold text-primary-foreground hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary map:px-3"
        >
          <Plus size={17} aria-hidden="true" />
          <span className="hidden map:inline">Добавить место</span>
        </button>
        {isPending ? null : session ? (
          <>
            <span className="max-w-28 truncate text-sm map:max-w-48">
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
          <Link
            href="/auth"
            aria-label="Войти"
            title="Войти"
            aria-current={pathname === '/auth' ? 'page' : undefined}
            className={cn(
              'inline-flex min-h-9 min-w-9 items-center justify-center gap-2 rounded-md px-2 text-[13px] font-semibold hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary map:px-3',
              pathname === '/auth' && 'bg-primary/10 text-primary',
            )}
          >
            <LogIn size={17} aria-hidden="true" />
            <span className="hidden map:inline">Войти</span>
          </Link>
        )}
      </div>
      <dialog
        ref={addDialogRef}
        aria-labelledby={addTitleId}
        className="m-auto w-[min(32rem,calc(100vw-2rem))] rounded-lg border border-border bg-background p-5 text-foreground shadow-dialog backdrop:bg-black/45"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 id={addTitleId} className="text-xl font-semibold wrap-anywhere">
            Добавить место
          </h2>
          <IconButton
            label="Закрыть добавление места"
            onClick={() => addDialogRef.current?.close()}
          >
            <X size={20} aria-hidden="true" />
          </IconButton>
        </div>
      </dialog>
    </header>
  );
}
