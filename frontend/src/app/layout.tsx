import type { Metadata } from 'next';
import { SiteHeader } from '@/src/widgets/site-header';
import { StateProviders } from './state-providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'Fitplace',
  description:
    'Находите интересные места для спорта и активного отдыха на карте: площадки для тренировок, велотрассы и скалодромы.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ru" className="h-full antialiased">
      <body className="flex h-dvh flex-col overflow-hidden">
        <StateProviders>
          <SiteHeader />
          {children}
        </StateProviders>
      </body>
    </html>
  );
}
