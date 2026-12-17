import { Skeleton } from '@/components/Skeleton';

export default function GiftLoading() {
  return (
    <main id="content" className="min-h-screen bg-cream px-4 py-8" aria-busy="true">
      <Skeleton className="h-14 w-2/3" />
      <div className="mt-6 flex gap-2">
        <Skeleton className="h-11 w-16 rounded-full" />
        <Skeleton className="h-11 w-16 rounded-full" />
        <Skeleton className="h-11 w-16 rounded-full" />
      </div>
      <Skeleton className="mt-4 h-12 w-full" />
      <Skeleton className="mt-4 h-12 w-full" />
      <Skeleton className="mt-6 h-14 w-full rounded-full" />
    </main>
  );
}
