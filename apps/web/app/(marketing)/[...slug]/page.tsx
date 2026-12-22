import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageView } from '@/components/PageView';
import { findPath, publicPaths } from '@/content/paths';
import { isProduction } from '@/lib/env';

export function generateStaticParams() {
  return publicPaths
    .filter((page) => page.path !== '/' && page.path !== '/car-detailing')
    .map((page) => ({ slug: page.path.slice(1).split('/') }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const path = `/${slug.join('/')}`;
  const page = findPath(path);
  if (!page) return {};
  const hidden = page.noindex || !isProduction();
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: path },
    robots: hidden ? { index: false, follow: false } : { index: true, follow: true },
  };
}

export default async function MarketingPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const path = `/${slug.join('/')}`;
  if (!findPath(path)) notFound();
  return <PageView path={path} />;
}
