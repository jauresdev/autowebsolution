import { useCallback, useEffect, useMemo, useState } from "react";
import { I18nContext } from "./context.js";
import { DEFAULT_LANG, LANG_KEY, LANGS, dictionaries } from "./index.js";
import { readStorage, writeStorage } from "../lib/storage.js";

function initialLang() {
  const stored = readStorage(LANG_KEY);
  return LANGS.includes(stored) ? stored : DEFAULT_LANG;
}

export default function I18nProvider({ children }) {
  const [lang, setLangState] = useState(initialLang);
  const t = dictionaries[lang];

  const setLang = useCallback((next) => {
    if (!LANGS.includes(next)) return;
    setLangState(next);
    writeStorage(LANG_KEY, next);
  }, []);

  // Langue du document, titre de l'onglet et meta description
  useEffect(() => {
    document.documentElement.lang = t.meta.htmlLang;
    document.title = t.meta.title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t.meta.description);
  }, [t]);

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
