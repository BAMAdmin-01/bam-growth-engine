export function FaqAccordion({
  items,
}: {
  items: Array<{
    question: string;
    answer: string;
    linkHref?: string;
    linkLabel?: string;
  }>;
}) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.question} className="group py-1">
          <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 font-semibold marker:content-none after:text-pine after:content-['+'] group-open:after:content-['–'] [&::-webkit-details-marker]:hidden">
            {item.question}
          </summary>
          <p className="max-w-3xl pb-5 text-sm leading-relaxed text-ink/80">
            {item.answer}
            {item.linkHref && item.linkLabel ? (
              <>
                {' '}
                <a className="font-semibold text-pine underline" href={item.linkHref}>
                  {item.linkLabel}
                </a>
              </>
            ) : null}
          </p>
        </details>
      ))}
    </div>
  );
}
