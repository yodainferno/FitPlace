import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Авторизация | Fitplace' };

import { AuthPage } from '@/src/_pages/auth';
import { getSession } from '@/src/shared/lib/auth';

import { redirect } from 'next/navigation';
export default async function Page({ searchParams }: PageProps<'/auth'>) {
  const { from } = await searchParams;
  const target =
    typeof from === 'string' &&
    /^\/(places|categories|admin|favorites)([/?]|$)/.test(from) &&
    !/[\\\s]/.test(from)
      ? from
      : '/places';
  if (await getSession()) redirect(target);
  return <AuthPage target={target} />;
}
