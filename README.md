# AutoWeb Solutions

Site vitrine — React 19 + Vite 8 + **Tailwind CSS 4**.
Thème clair/sombre, interface bilingue FR/EN.

## Installation et lancement

Prérequis : Node.js 20.19+ (ou 22.12+) et npm.

```bash
npm install
npm run dev       # développement  -> http://localhost:5173
npm run build     # build de production -> dossier dist/
npm run preview   # prévisualiser le build -> http://localhost:4173
npm run lint
```

## Structure

```
src/
  i18n/            fr.js, en.js (toutes les traductions), contexte et provider de langue
  hooks/           ThemeProvider, themeContext, useReveal (apparition au défilement)
  components/      Header, Hero, Audiences, Features, Manifesto, Projects, Steps, Pricing, Contact, Footer…
  data/media.js    images, prix, identifiants (données non traduisibles)
  config.js        e-mail et numéro WhatsApp (placeholders d'origine : VOTRE_EMAIL, VOTRE_NUMERO)
  index.css        Tailwind + jetons de couleur clair/sombre + animations
```

## Thème et langue

- Thème : suit `prefers-color-scheme` à la première visite, puis le choix du bouton est mémorisé (`localStorage`, clé `aw-theme`).
- Langue : français par défaut, choix FR/EN mémorisé (clé `aw-lang`).
- Ajouter/modifier un texte : éditer `src/i18n/fr.js` ET `src/i18n/en.js` (même structure).

## À renseigner avant la mise en ligne

Dans `src/config.js` : `CONTACT_EMAIL` et `WHATSAPP_NUMBER` (numéro au format international, sans « + »).
