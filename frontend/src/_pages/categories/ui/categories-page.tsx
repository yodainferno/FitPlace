import { CategoriesFilter } from '@/src/features/CategoriesFilter';
import Link from 'next/link';
import { CategoriesList } from '@/src/features/CategoriesList';

export async function CategoriesPage(
  args: PageProps<'/categories/[category]'>,
) {
  return (
    <main className="min-h-0 flex-1 overflow-y-auto px-5 py-7 map:px-8">
      <div className="mx-auto max-w-6xl space-y-5">
        <Link
          className="text-sm text-primary hover:underline"
          href="/categories"
        >
          ← Все категории
        </Link>
        <CategoriesList params={args.params} searchParams={args.searchParams}>
          <CategoriesFilter />
        </CategoriesList>
      </div>
    </main>
  );
}
