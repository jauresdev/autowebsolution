import Audiences from "./components/Audiences.jsx";
import Contact from "./components/Contact.jsx";
import Features from "./components/Features.jsx";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Manifesto from "./components/Manifesto.jsx";
import Pricing from "./components/Pricing.jsx";
import Projects from "./components/Projects.jsx";
import Steps from "./components/Steps.jsx";
import { useI18n } from "./i18n/context.js";

export default function App() {
  const { t } = useI18n();
  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-on-accent"
      >
        {t.a11y.skip}
      </a>
      <Header />
      <main id="contenu" className="overflow-x-clip">
        <Hero />
        <Audiences />
        <Features />
        <Manifesto />
        <Projects />
        <Steps />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
