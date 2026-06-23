type FAQSectionProps = {
  title: string;
  items: { question: string; answer: string }[];
};

export function FAQSection({ title, items }: FAQSectionProps) {
  return (
    <section className="section-padding bg-stone">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <h2 className="reveal-on-scroll font-display mb-8 text-3xl font-bold text-ink">
          {title}
        </h2>
        <div className="space-y-3">
          {items.map((item) => (
            <details
              key={item.question}
              className="reveal-on-scroll group rounded-xl border border-black/8 bg-summit p-5 open:border-signal/20"
            >
              <summary className="cursor-pointer font-semibold text-ink group-open:text-signal">
                {item.question}
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
