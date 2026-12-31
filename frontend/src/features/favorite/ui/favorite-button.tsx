import { IconButton } from '@/src/shared/ui/IconButton';
import { Heart, HeartX } from 'lucide-react';
import { useFavorites } from '../model/use-favorites';
import { authClient } from '@/src/shared/lib/auth-client';
import { useUpdateFavorite } from '@/src/features/favorite/model/use-update-favorite';

export function FavoriteButton({ placeId }: { placeId: string }) {
  const { data: session } = authClient.useSession();
  const favoritesQuery = useFavorites(session?.user.id, (ids) =>
    ids.includes(placeId),
  );
  //
  const updateFavoritesMutation = useUpdateFavorite(session?.user.id);
  //

  const isDisabled =
    !favoritesQuery.isSuccess || updateFavoritesMutation.isPending;
  const isFavorite = favoritesQuery.data;
  const Icon = isFavorite ? HeartX : Heart;
  const buttonLabel = isDisabled
    ? 'Ожидайте'
    : isFavorite
      ? 'Удалить из избранного'
      : 'Добавить в избранное';

  const onFavoriteClick = () => {
    updateFavoritesMutation.mutate({
      placeId: placeId,
      makeFavorite: !isFavorite,
    });
  };

  if (!session?.user.id) {
    return null;
  }
  return (
    <IconButton
      disabled={isDisabled}
      label={buttonLabel}
      onClick={onFavoriteClick}
    >
      <Icon size={20} aria-hidden="true" />
    </IconButton>
  );
}
