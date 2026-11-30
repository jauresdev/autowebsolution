import { useI18n } from "../i18n/context.js";

export default function Brand({ onClick }) {
  const { t } = useI18n();
  return (
    <a
      href="#accueil"
      onClick={onClick}
      aria-label={t.a11y.home}
      className="group flex shrink-0 items-center gap-3"
    >
      <span
        aria-hidden="true"
        className="grid size-10 place-items-center rounded-xl border border-accent font-heading text-sm font-extrabold tracking-tighter text-accent transition duration-300 group-hover:bg-accent group-hover:text-on-accent"
      >
        AW
      </span>
      <span aria-hidden="true" className="hidden font-heading text-[13px] min-[430px]:inline font-extrabold tracking-[0.1em] text-ink">
        AUTOWEB<span className="font-medium text-muted"> SOLUTIONS</span>
      </span>
    </a>
  );
}
