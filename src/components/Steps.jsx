import { stepIds } from "../data/media.js";
import { useI18n } from "../i18n/context.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { container, sectionPad } from "./styles.js";

export default function Steps() {
  const { t } = useI18n();
  const s = t.steps;

  return (
    <section id="approche" className={`${sectionPad} bg-bg-alt`}>
      <div className={container}>
        <SectionHeading kickerText={s.kicker} title={s.title} text={s.intro} />

        <ol role="list" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stepIds.map((id, i) => {
            const item = s.items[id];
            return (
              <Reveal as="li" key={id} delay={i * 110} className="list-none">
                <div className="card-fx relative h-full overflow-hidden rounded-3xl border border-line bg-surface p-7 shadow-card">
                  <span
                    aria-hidden="true"
                    className="block font-heading text-6xl font-extrabold leading-none tracking-tighter text-accent/25"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 font-heading text-lg font-semibold leading-snug tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-muted">{item.description}</p>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-1 origin-left bg-gradient-to-r from-accent to-transparent"
                  />
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
