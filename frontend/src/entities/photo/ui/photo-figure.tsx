import Image from 'next/image';
import type { Photo } from '../model/photo-schema';

export function PhotoFigure({ photo }: { photo: Photo }) {
  return (
    <figure className="space-y-3">
      <Image
        src={photo.url}
        alt={photo.caption}
        width={1600}
        height={1067}
        unoptimized
        className="h-auto max-h-[70vh] w-full object-contain"
      />
      <figcaption className="text-sm text-muted-foreground">
        {photo.caption}
      </figcaption>
    </figure>
  );
}
