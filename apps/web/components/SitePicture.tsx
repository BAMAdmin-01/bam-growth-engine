import type { SitePhoto } from '@/content/photos';

export function SitePicture({
  photo,
  className,
  sizes,
}: {
  photo: SitePhoto;
  className?: string;
  sizes?: string;
}) {
  const webp = photo.webp ?? photo.src;
  const jpg = photo.jpg ?? photo.src.replace(/\.webp$/, '.jpg');
  return (
    <picture className="block">
      <source srcSet={webp} type="image/webp" />
      <img
        src={jpg}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading="lazy"
        decoding="async"
        sizes={sizes}
        data-photo={photo.id}
        className={className}
      />
    </picture>
  );
}
