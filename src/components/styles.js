// Classes Tailwind partagées entre composants.
export const container = "mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10";
export const sectionPad = "py-20 md:py-28";

export const kicker =
  "text-xs font-bold uppercase tracking-[0.18em] text-accent";

export const h2 =
  "font-heading text-[clamp(2rem,4.4vw,3.6rem)] font-bold leading-[1.1] tracking-[-0.03em] text-ink md:whitespace-pre-line";

const btnBase =
  "group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-6 text-sm font-bold transition duration-300 active:scale-[0.97] motion-safe:hover:-translate-y-0.5";

// Bouton principal (suit le thème)
export const btnPrimary = `${btnBase} bg-accent text-on-accent shadow-card hover:shadow-card-hover hover:brightness-110`;

// Variantes pour les sections à fond photo (toujours sombres)
export const btnOnDark = `${btnBase} bg-[#3b9cff] text-[#06101a] hover:bg-[#70b7ff] hover:shadow-[0_12px_30px_-10px_rgb(59_156_255/0.7)]`;

export const btnGhost = `${btnBase} border border-line text-ink hover:border-accent hover:text-accent`;
