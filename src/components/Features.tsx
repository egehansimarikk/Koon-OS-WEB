import type { Translations } from '../i18n/translations';

interface FeaturesProps {
  t: Translations['features'];
}

/** Label/value cards, laid out like the About page in Kōon Settings. */
export function Features({ t }: FeaturesProps) {
  return (
    <section id="features" className="container-page pb-20 sm:pb-28">
      <h2 className="text-3xl font-bold tracking-[-0.02em] sm:text-[2.75rem] sm:leading-tight">
        {t.title}
      </h2>
      <p className="mt-3 max-w-[60ch] text-[17px] leading-relaxed text-on-surface-variant">
        {t.subtitle}
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
        {t.items.map((item) => (
          <article
            key={item.title}
            className="flex flex-col rounded-card bg-surface-container-low p-6 sm:p-8"
          >
            <h3 className="text-xl font-bold tracking-[-0.01em]">{item.title}</h3>
            <p className="mt-2 mb-6 max-w-[56ch] leading-relaxed text-on-surface-variant">
              {item.description}
            </p>
            <dl className="mt-auto space-y-2.5 text-[15px] tabular-nums">
              {item.facts.map((fact) => (
                <div key={fact.label} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 sm:grid-cols-[9rem_minmax(0,1fr)]">
                  <dt className="text-on-surface-variant">{fact.label}</dt>
                  <dd className="font-medium">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
