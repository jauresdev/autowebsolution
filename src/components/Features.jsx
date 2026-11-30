import { featureIds } from "../data/media.js";
import { useI18n } from "../i18n/context.js";
import { ArrowIcon } from "./Icons.jsx";
import Reveal from "./Reveal.jsx";
import { container, h2, kicker, sectionPad } from "./styles.js";

export default function Features() {
  const { t } = useI18n();
  const f = t.features;

  return (
    <section id="solutions" className={`${sectionPad} bg-bg-alt`}>
      <div className={container}>
        <Reveal>
          <span className={kicker}>{f.kicker}</span>
        </Reveal>

        <Reveal className="mt-5 grid items-end gap-8 md:grid-cols-[1.5fr_1fr] md:gap-16">
          <h2 className={h2}>
            {f.title}
            <span className="text-muted"> {f.titleMuted}</span>
          </h2>
          <div>
            <p className="text-base leading-relaxed text-muted">{f.text}</p>
            <a
              href="#contact"
              className="group mt-6 inline-flex items-center gap-3 border-b border-accent pb-2 text-sm font-bold text-ink transition hover:text-accent"
            >
              {f.cta}
              <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>

        <ul role="list" className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featureIds.map((id, i) => {
            const item = f.items[id];
            return (
              <Reveal as="li" key={id} delay={(i % 3) * 100} className="list-none">
                <article className="card-fx h-full rounded-3xl border border-line bg-surface p-7 shadow-card">
                  <span
                    aria-hidden="true"
                    className="grid size-11 place-items-center rounded-full bg-accent-soft font-heading text-sm font-bold text-accent"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 font-heading text-lg font-semibold tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-muted">{item.description}</p>
                </article>
              </Reveal>
            );
          })}
        </ul>

        <Reveal>
          <p className="mt-10 text-sm font-semibold text-accent">{f.deviceNote}</p>
        </Reveal>
      </div>
    </section>
  );
}
