import { CategoriesFilter } from '@/src/features/CategoriesFilter';
import { CategoriesList } from '@/src/features/CategoriesList';

export async function CategoriesPage(
  args: PageProps<'/categories/[category]'>,
) {
  return (
    <main className="min-h-0 flex-1 overflow-y-auto px-5 py-7 map:px-8">
      <div className="flex flex-col">
        <CategoriesFilter />
        <CategoriesList params={args.params} searchParams={args.searchParams} />
      </div>
    </main>
  );
}
