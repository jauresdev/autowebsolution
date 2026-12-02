import { ILIAUTO_URL, images } from "../data/media.js";
import { useI18n } from "../i18n/context.js";
import { ArrowIcon } from "./Icons.jsx";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { btnPrimary, container, kicker, sectionPad } from "./styles.js";

export default function Projects() {
  const { t } = useI18n();
  const p = t.projects;

  return (
    <section id="realisations" className={`${sectionPad} bg-bg`}>
      <div className={container}>
        <SectionHeading kickerText={p.kicker} title={p.title} text={p.intro} />

        <Reveal>
          <article className="card-fx grid overflow-hidden rounded-3xl border border-line bg-surface shadow-card lg:grid-cols-[1.4fr_1fr]">
            <div className="relative aspect-[1592/944] overflow-hidden bg-[#141414] lg:aspect-auto lg:min-h-[470px]">
              <img
                src={images.project}
                alt={p.imageAlt}
                loading="lazy"
                className="card-img absolute inset-0 h-full w-full object-contain object-center"
              />
              <span className="absolute left-5 top-5 rounded-full border border-white/50 bg-black/65 px-4 py-2 text-[11px] font-bold tracking-[0.16em] text-white backdrop-blur">
                {p.stamp}
              </span>
            </div>

            <div className="flex flex-col justify-between gap-10 p-7 sm:p-9 lg:p-10">
              <div>
                <span className={kicker}>{p.tag}</span>
                <h3 className="mt-4 font-heading text-5xl font-bold tracking-[-0.04em] text-ink">
                  {p.name}
                  <span className="text-accent">.</span>
                </h3>
                <p className="mt-4 text-base leading-relaxed text-muted">{p.description}</p>
              </div>

              <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-7">
                {p.meta.map((m) => (
                  <div key={m.label}>
                    <dt className="text-[11px] font-bold tracking-[0.16em] text-accent">{m.label}</dt>
                    <dd className="mt-1.5 text-sm font-medium text-ink">{m.value}</dd>
                  </div>
                ))}
              </dl>

              <a href={ILIAUTO_URL} target="_blank" rel="noreferrer" className={`${btnPrimary} self-start`}>
                {p.visit}
                <ArrowIcon className="size-[18px] transition-transform duration-300 group-hover:translate-x-1" />
                <span className="sr-only"> {t.a11y.externalLink}</span>
              </a>
            </div>
          </article>
        </Reveal>

      </div>
    </section>
  );
}
