import { images } from "../data/media.js";
import { useI18n } from "../i18n/context.js";
import Reveal from "./Reveal.jsx";
import { container } from "./styles.js";

export default function Manifesto() {
  const { t } = useI18n();
  const m = t.manifesto;

  return (
    <section className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-[#05090e] py-24 text-white md:min-h-[620px]">
      <img
        src={images.manifesto}
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_52%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(5_9_14/0.96),rgb(5_9_14/0.68)_60%,rgb(5_9_14/0.28))] max-md:bg-[rgb(5_9_14/0.82)]"
      />
      <div className={container}>
        <Reveal className="max-w-2xl">
          <span className="text-xs font-bold tracking-[0.18em] text-[#6db4ff]">{m.kicker}</span>
          <h2 className="mt-6 font-heading text-[clamp(2.6rem,6vw,4.9rem)] font-bold leading-[1.05] tracking-[-0.04em]">
            {m.titleLines.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
            <span className="block text-[#6db4ff]">{m.titleAccent}</span>
          </h2>
          <p className="mt-7 max-w-md text-[17px] font-medium leading-relaxed text-white">{m.text}</p>
        </Reveal>
      </div>
    </section>
  );
}
