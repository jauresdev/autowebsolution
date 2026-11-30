import { useI18n } from "../i18n/context.js";
import Brand from "./Brand.jsx";
import { container } from "./styles.js";

const YEAR = new Date().getFullYear();

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-line bg-bg">
      <div className={`${container} flex flex-col gap-5 py-8 md:flex-row md:items-center md:justify-between`}>
        <Brand />
        <span className="text-sm italic text-muted">{t.footer.parent}</span>
        <span className="text-sm text-muted">
          © {YEAR} AutoWeb Solutions. {t.footer.rights}
        </span>
      </div>
    </footer>
  );
}
