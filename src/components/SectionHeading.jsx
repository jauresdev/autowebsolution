import Reveal from "./Reveal.jsx";
import { h2, kicker } from "./styles.js";

export default function SectionHeading({ kickerText, title, text }) {
  return (
    <Reveal className="mb-12 flex flex-col gap-5 md:mb-16 lg:flex-row lg:items-end lg:justify-between lg:gap-14">
      <div>
        <span className={kicker}>{kickerText}</span>
        <h2 className={`mt-4 ${h2}`}>{title}</h2>
      </div>
      {text && <p className="max-w-sm text-base leading-relaxed text-muted">{text}</p>}
    </Reveal>
  );
}
