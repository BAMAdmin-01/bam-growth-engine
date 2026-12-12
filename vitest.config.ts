import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  oxc: {
    jsx: {
      runtime: 'automatic',
    },
  },
  test: {
    environment: 'node',
    include: ['packages/**/*.test.ts', 'apps/web/**/*.test.ts'],
    testTimeout: 30_000,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'apps/web'),
      '@bam/booking-core/time': path.resolve(__dirname, 'packages/booking-core/src/time.ts'),
      '@bam/booking-core/quote': path.resolve(__dirname, 'packages/booking-core/src/quote.ts'),
      '@bam/booking-core/travel': path.resolve(__dirname, 'packages/booking-core/src/travel.ts'),
      '@bam/booking-core/routing': path.resolve(__dirname, 'packages/booking-core/src/routing.ts'),
      '@bam/booking-core/recommend': path.resolve(
        __dirname,
        'packages/booking-core/src/recommend.ts',
      ),
      '@bam/booking-core/drafts': path.resolve(__dirname, 'packages/booking-core/src/drafts.ts'),
      '@bam/db/travel-origin': path.resolve(__dirname, 'packages/db/src/travel-origin.ts'),
      '@bam/booking-core': path.resolve(__dirname, 'packages/booking-core/src/index.ts'),
      '@bam/db/catalog': path.resolve(__dirname, 'packages/db/src/catalog.ts'),
      '@bam/db/reviews': path.resolve(__dirname, 'packages/db/src/reviews.ts'),
      '@bam/integrations': path.resolve(__dirname, 'packages/integrations/src/index.ts'),
    },
  },
});
