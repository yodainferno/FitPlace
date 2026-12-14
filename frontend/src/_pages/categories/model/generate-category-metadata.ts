import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCategoryById } from '@/src/entities/category';

export async function generateCategoryMetadata({
  params,
}: PageProps<'/categories/[category]'>): Promise<Metadata> {
  const { category } = await params;
  const result = await getCategoryById(category);

  if (result.state === 'error' && result.status === 404) {
    notFound();
  }

  if (result.state !== 'success') {
    return { title: 'Категория — Fitplace' };
  }

  return {
    title: `${result.data.name} — Fitplace`,
    description: result.data.description ?? undefined,
  };
}
