import { images } from "../data/media.js";
import { useI18n } from "../i18n/context.js";
import { ArrowIcon } from "./Icons.jsx";
import LangToggle from "./LangToggle.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import { btnOnDark, container } from "./styles.js";

const step = (n) => ({ animationDelay: `${n * 120}ms` });

export default function Hero() {
  const { t } = useI18n();
  const h = t.hero;

  return (
    <section
      id="accueil"
      className="relative isolate flex min-h-[min(860px,100svh)] items-center overflow-hidden bg-[#05090e] pb-28 pt-32 text-white"
    >
      <img
        src={images.hero}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full animate-slow-zoom object-cover object-[center_55%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(5_9_14/0.97)_0%,rgb(5_9_14/0.84)_45%,rgb(5_9_14/0.2)_100%),linear-gradient(0deg,#05090e_0%,transparent_30%)] max-md:bg-[linear-gradient(180deg,rgb(5_9_14/0.82),rgb(5_9_14/0.92))]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/4 -z-10 size-[520px] animate-float rounded-full bg-[radial-gradient(circle,rgb(59_156_255/0.28),transparent_65%)] blur-2xl"
      />

      <div className={`${container} relative`}>
        <div className="mb-8 flex animate-fade-up items-center gap-3 lg:absolute lg:right-10 lg:top-[-3.5rem] lg:mb-0" style={step(0)}>
          <LangToggle onDark />
          <ThemeToggle onDark />
        </div>
        <div className="max-w-3xl">
          <p
            className="mb-7 flex animate-fade-up items-center gap-3 text-xs font-bold tracking-[0.18em] text-[#6db4ff]"
            style={step(0)}
          >
            <span aria-hidden="true" className="h-px w-9 bg-[#6db4ff]" />
            {h.eyebrow}
          </p>

          <h1
            className="animate-fade-up font-heading text-[clamp(2.75rem,8vw,6rem)] font-bold leading-[1.02] tracking-[-0.045em]"
            style={step(1)}
          >
            {h.titleLines.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
            <span className="block bg-gradient-to-r from-[#6db4ff] to-[#3b9cff] bg-clip-text text-transparent">
              {h.titleAccent}
            </span>
          </h1>

          <div
            className="mt-8 max-w-md animate-fade-up space-y-5 text-[17px] font-medium leading-relaxed text-white"
            style={step(2)}
          >
            <p>{h.p1}</p>
            <p>{h.p2}</p>
          </div>

          <div className="mt-9 flex animate-fade-up flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8" style={step(3)}>
            <a href="#contact" className={btnOnDark}>
              {h.cta}
              <ArrowIcon className="size-[18px] transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#solutions"
              className="text-sm font-semibold text-white underline decoration-white/60 decoration-1 underline-offset-8 transition hover:text-[#6db4ff] hover:decoration-[#6db4ff]"
            >
              {h.secondary}
            </a>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-7">
        <div className={`${container} flex items-center justify-between gap-6 text-xs font-semibold tracking-[0.16em] text-white`}>
          <span>{h.bottomLeft}</span>
          <a href="#activites" className="hidden text-white transition hover:text-[#6db4ff] sm:inline">
            {h.bottomRight}
          </a>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute right-10 top-1/2 hidden text-xs tracking-[0.3em] text-white/90 [writing-mode:vertical-rl] xl:block"
      >
        01 / 07
      </div>
    </section>
  );
}
