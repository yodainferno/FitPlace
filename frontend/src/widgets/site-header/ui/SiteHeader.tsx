'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart, LayoutDashboard, Map, LayoutGrid } from 'lucide-react';
import { AccountControls } from '@/src/features/account-controls';
import { authClient } from '@/src/shared/lib/auth-client';
import { cn } from '@/src/shared/lib';
import { useFavorites } from '@/src/features/favorite';

const navigation = [
  { href: '/places', label: 'Карта', icon: Map },
  { href: '/categories', label: 'Категории', icon: LayoutGrid },
  { href: '/favorites', label: 'Избранное', icon: Heart },
  { href: '/admin', label: 'Админка', icon: LayoutDashboard },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { data: session } = authClient.useSession();
  const section = '/' + pathname.split('/')[1];

  const favoritesQuery = useFavorites(session?.user.id, (ids) => ids.length);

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
        className="order-3 flex w-full flex-wrap items-center gap-1 map:order-0 map:w-auto"
      >
        {navigation
          .filter(
            (item) =>
              (item.href !== '/admin' || session?.user.role === 'moderator') &&
              (item.href !== '/favorites' || favoritesQuery.isEnabled),
          )
          .map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={section === href ? 'page' : undefined}
              className={cn(
                'inline-flex min-h-9 items-center justify-center gap-1 rounded-md px-1.5 sm:px-3 text-[13px] font-semibold hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                section === href && 'bg-primary/10 text-primary',
              )}
            >
              <Icon size={17} aria-hidden="true" />
              {label}
              {href === '/favorites' && favoritesQuery.data !== undefined && (
                <span className="min-w-5 rounded-full bg-primary/10 px-1 text-center text-xs tabular-nums text-primary">
                  {favoritesQuery.data}
                </span>
              )}
            </Link>
          ))}
      </nav>
      <AccountControls />
    </header>
  );
}
