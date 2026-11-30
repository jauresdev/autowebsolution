import { audienceIds } from "../data/media.js";
import { useI18n } from "../i18n/context.js";
import { ArrowIcon } from "./Icons.jsx";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { container, kicker, sectionPad } from "./styles.js";

export default function Audiences() {
  const { t } = useI18n();
  const a = t.audiences;

  return (
    <section id="activites" className={`${sectionPad} bg-bg`}>
      <div className={container}>
        <SectionHeading kickerText={a.kicker} title={a.title} text={a.intro} />

        <ul role="list" className="grid gap-6 lg:grid-cols-3">
          {audienceIds.map(({ id, number, image }, i) => {
            const item = a.items[id];
            return (
              <Reveal as="li" key={id} delay={i * 120} className="list-none">
                <article className="card-fx relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-card md:flex-row lg:flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden bg-surface-2 md:aspect-auto md:min-h-[250px] md:w-2/5 lg:aspect-[16/10] lg:min-h-0 lg:w-full">
                    <img
                      src={image}
                      alt={item.title}
                      loading="lazy"
                      className="card-img absolute inset-0 h-full w-full object-cover"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-bold text-white backdrop-blur"
                    >
                      {number}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6 md:p-8 lg:p-7">
                    <span className={kicker}>{item.label}</span>
                    <h3 className="mt-3 font-heading text-2xl font-semibold leading-tight tracking-tight text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-muted">{item.description}</p>
                    <div className="mt-auto pt-6">
                      <a
                        href="#contact"
                        aria-label={a.ctaLabel.replace("{title}", item.title)}
                        className="card-arrow grid size-11 place-items-center rounded-full border border-line text-ink after:absolute after:inset-0 after:content-['']"
                      >
                        <ArrowIcon />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
