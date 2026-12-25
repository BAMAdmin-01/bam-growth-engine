import { Skeleton } from '@/components/Skeleton';

export default function BookLoading() {
  return (
    <main id="content" className="min-h-screen bg-cream px-4 py-6" aria-busy="true">
      <Skeleton className="h-10 w-28" />
      <Skeleton className="mt-6 h-3 w-full" />
      <Skeleton className="mt-8 h-16 w-4/5" />
      <Skeleton className="mt-4 h-6 w-2/3" />
      <Skeleton className="mt-6 h-64 w-full rounded-3xl" />
    </main>
  );
}
