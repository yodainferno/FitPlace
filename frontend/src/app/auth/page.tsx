import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Авторизация | Fitplace' };

import { AuthPage } from '@/src/_pages/auth';
import { auth } from '@/src/shared/lib/auth';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
export default async function Page({ searchParams }: PageProps<'/auth'>) {
  const { from } = await searchParams;
  const target =
    typeof from === 'string' &&
    /^\/(places|categories|admin)([/?]|$)/.test(from) &&
    !/[\\\s]/.test(from)
      ? from
      : '/places';
  if (await auth.api.getSession({ headers: await headers() })) redirect(target);
  return <AuthPage target={target} />;
}
