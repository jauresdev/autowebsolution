import { CONTACT_EMAIL, WHATSAPP_NUMBER } from "../config.js";
import { useI18n } from "../i18n/context.js";
import { ArrowIcon } from "./Icons.jsx";
import Reveal from "./Reveal.jsx";
import { btnGhost, btnPrimary, container, kicker } from "./styles.js";

export default function Contact() {
  const { t } = useI18n();
  const c = t.contact;
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(c.mailSubject)}`;

  return (
    <section id="contact" className="relative isolate overflow-hidden bg-bg-alt py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 -z-10 size-[620px] animate-float rounded-full bg-[radial-gradient(circle,rgb(59_156_255/0.22),transparent_68%)]"
      />
      <div className={`${container} flex flex-col justify-between gap-16 lg:flex-row lg:items-end`}>
        <Reveal>
          <span className={kicker}>{c.kicker}</span>
          <h2 className="mt-6 font-heading text-[clamp(2.7rem,6.6vw,5.4rem)] font-bold leading-[1.05] tracking-[-0.04em] text-ink">
            {c.titleLines.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
            <span className="block text-accent">{c.titleAccent}</span>
          </h2>
          <p className="mt-7 max-w-md text-base leading-relaxed text-muted">{c.text}</p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href={mailto} className={btnPrimary}>
              {c.quote}
              <ArrowIcon className="size-[18px] transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className={btnGhost}>
              {c.whatsapp}
              <span className="sr-only"> {t.a11y.externalLink}</span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={150} className="lg:text-right">
          <span className="text-xs font-bold tracking-[0.2em] text-accent">{c.sideBrand}</span>
          <p className="mt-2 text-sm leading-relaxed text-muted md:whitespace-pre-line">{c.sideText}</p>
        </Reveal>
      </div>
    </section>
  );
}
