import { planData } from "../data/media.js";
import { useI18n } from "../i18n/context.js";
import { ArrowIcon, CheckIcon } from "./Icons.jsx";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { container, kicker, sectionPad } from "./styles.js";

export default function Pricing() {
  const { t, lang } = useI18n();
  const p = t.pricing;
  const fmt = new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-US");

  return (
    <section id="tarifs" className={`${sectionPad} bg-bg`}>
      <div className={container}>
        <SectionHeading kickerText={p.kicker} title={p.title} text={p.intro} />

        <Reveal>
          <p className="-mt-4 mb-12 max-w-2xl text-base leading-relaxed text-muted">{p.text}</p>
        </Reveal>

        <ul role="list" className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {planData.map(({ id, price, monthly, featured }, i) => {
            const plan = p.plans[id];
            return (
              <Reveal
                as="li"
                key={id}
                delay={i * 120}
                className={`list-none ${i === 2 ? "md:col-span-2 lg:col-span-1" : ""}`}
              >
                <article
                  className={`card-fx relative flex h-full flex-col rounded-3xl border p-8 shadow-card ${
                    featured
                      ? "border-accent bg-gradient-to-b from-accent-soft to-surface ring-1 ring-accent"
                      : "border-line bg-surface"
                  }`}
                >
                  {featured && (
                    <span className="absolute right-6 top-0 -translate-y-1/2 rounded-full bg-accent px-3.5 py-1.5 text-[11px] font-extrabold tracking-[0.1em] text-on-accent">
                      {p.popular}
                    </span>
                  )}

                  <span className={kicker}>{plan.name}</span>
                  <p className="mt-3 min-h-[3rem] text-base leading-relaxed text-muted">{plan.subtitle}</p>

                  <div className="mt-6 flex items-baseline gap-2">
                    <strong className="font-heading text-4xl font-bold tracking-[-0.04em] text-ink sm:text-[2.6rem]">
                      {fmt.format(price)}
                    </strong>
                    <span className="text-sm font-semibold text-muted">{p.currency}</span>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-accent">
                    + {fmt.format(monthly)} {p.currency} {p.perMonth}
                  </p>

                  <hr className="my-6 border-line" />

                  <ul role="list" className="flex-1 space-y-3.5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-base text-ink">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                          <CheckIcon className="size-3.5" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className="card-arrow group mt-8 flex items-center justify-between rounded-full border border-line px-6 py-3.5 text-sm font-bold text-ink transition hover:border-accent hover:bg-accent hover:text-on-accent after:absolute after:inset-0 after:rounded-3xl after:content-['']"
                  >
                    {p.cta}
                    <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </ul>

        <p className="mt-8 max-w-3xl text-xs leading-relaxed text-muted">{p.note}</p>
      </div>
    </section>
  );
}
