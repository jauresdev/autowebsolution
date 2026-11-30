import { useTheme } from "../hooks/themeContext.js";
import { useI18n } from "../i18n/context.js";
import { MoonIcon, SunIcon } from "./Icons.jsx";

export default function ThemeToggle({ onDark = false }) {
  const { theme, toggle } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";
  const label = isDark ? t.a11y.toLight : t.a11y.toDark;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={`grid shrink-0 place-items-center rounded-full border transition duration-300 active:scale-90 ${onDark ? "size-11 border-white/50 bg-black/35 text-white backdrop-blur hover:bg-white/20" : "size-10 border-line text-ink hover:border-accent hover:text-accent"}`}
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
