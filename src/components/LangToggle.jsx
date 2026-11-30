import { useI18n } from "../i18n/context.js";

const OPTIONS = [
  { code: "fr", short: "FR", labelKey: "langFr" },
  { code: "en", short: "EN", labelKey: "langEn" },
];

export default function LangToggle({ onDark = false }) {
  const { lang, setLang, t } = useI18n();
  return (
    <div
      role="group"
      aria-label={t.a11y.langGroup}
      className={`flex shrink-0 rounded-full border p-0.5 text-xs font-bold ${onDark ? "border-white/50 bg-black/35 text-sm backdrop-blur" : "border-line"}`}
    >
      {OPTIONS.map(({ code, short, labelKey }) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={active}
            aria-label={t.a11y[labelKey]}
            onClick={() => setLang(code)}
            className={`min-w-9 rounded-full px-2.5 py-2.5 transition duration-300 ${
              active
                ? onDark ? "bg-[#3b9cff] text-[#06101a]" : "bg-accent text-on-accent"
                : onDark ? "text-white hover:bg-white/15" : "text-muted hover:text-ink"
            }`}
          >
            {short}
          </button>
        );
      })}
    </div>
  );
}
