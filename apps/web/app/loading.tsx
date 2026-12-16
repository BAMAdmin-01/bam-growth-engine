import { Skeleton, SkeletonText } from '@/components/Skeleton';

export default function Loading() {
  return (
    <main id="content" className="mx-auto grid min-h-screen max-w-3xl gap-4 bg-cream px-4 py-10" aria-busy="true">
      {/* The gift-card bar stays in the site header, so this skeleton does not repeat it. */}
      <Skeleton className="h-8 w-40" />
      <Skeleton className="h-14 w-3/4" />
      <SkeletonText lines={4} />
      <Skeleton className="h-40 w-full rounded-3xl" />
    </main>
  );
}
