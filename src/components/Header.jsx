import { useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n/context.js";
import Brand from "./Brand.jsx";
import { ArrowIcon } from "./Icons.jsx";
import LangToggle from "./LangToggle.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import { container } from "./styles.js";

export default function Header() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const burgerRef = useRef(null);
  const close = () => setOpen(false);

  // Échap ferme le menu mobile et rend le focus au bouton
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        burgerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const links = [
    ["#activites", t.nav.clients],
    ["#solutions", t.nav.solutions],
    ["#realisations", t.nav.projects],
    ["#tarifs", t.nav.pricing],
  ];

  const linkCls =
    "relative py-3 text-[15px] font-medium text-muted transition-colors hover:text-ink lg:py-1 lg:text-sm " +
    "after:absolute after:inset-x-0 after:-bottom-0.5 after:hidden after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:after:scale-x-100 lg:after:block";

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-[var(--header-bg)] backdrop-blur-xl">
      <div className={`${container} flex h-[72px] items-center gap-3`}>
        <div className="mr-auto lg:mr-0">
          <Brand onClick={close} />
        </div>

        <nav
          id="primary-nav"
          aria-label={t.a11y.mainNav}
          className={`absolute inset-x-0 top-full flex flex-col border-b border-line bg-bg-alt px-5 pb-6 pt-2 shadow-card transition duration-300 sm:px-8 ${
            open
              ? "visible translate-y-0 opacity-100"
              : "pointer-events-none invisible -translate-y-2 opacity-0"
          } lg:pointer-events-auto lg:visible lg:static lg:ml-auto lg:translate-y-0 lg:flex-row lg:items-center lg:gap-8 lg:border-0 lg:bg-transparent lg:p-0 lg:opacity-100 lg:shadow-none`}
        >
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={close} className={`${linkCls} border-b border-line lg:border-0`}>
              {label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={close}
            className="group mt-4 inline-flex items-center justify-between gap-3 rounded-full border border-accent px-5 py-3 text-sm font-bold text-accent transition duration-300 hover:bg-accent hover:text-on-accent lg:mt-0 lg:justify-center"
          >
            {t.nav.quote}
            <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </nav>

        <LangToggle />
        <ThemeToggle />

        <button
          ref={burgerRef}
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
          className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-ink transition hover:border-accent lg:hidden"
        >
          <span aria-hidden="true" className="relative block h-3 w-[18px]">
            <span className={`absolute left-0 h-0.5 w-full rounded bg-current transition-all duration-300 ${open ? "top-[5px] rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 top-[5px] h-0.5 w-full rounded bg-current transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 h-0.5 w-full rounded bg-current transition-all duration-300 ${open ? "top-[5px] -rotate-45" : "top-[10px]"}`} />
          </span>
        </button>
      </div>
    </header>
  );
}
