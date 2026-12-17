export default function NotFound() {
  return (
    <main id="content" className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-serif text-4xl leading-none sm:text-6xl">
        That page is not on this site
      </h1>
      <p className="mt-3 text-base">The address does not match a page on this preview.</p>
      <p className="mt-6">
        <a
          className="inline-flex min-h-12 items-center rounded-full bg-ink px-6 text-sm font-semibold text-paper"
          href="/"
        >
          Back home
        </a>
      </p>
    </main>
  );
}
