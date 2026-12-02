// Données non traduisibles : images, prix, identifiants.
const UNSPLASH = "https://images.unsplash.com/photo-";
const q = (id, w, quality) =>
  `${UNSPLASH}${id}?auto=format&fit=crop&w=${w}&q=${quality}`;

export const ILIAUTO_URL = "https://iliauto.site.je";

export const images = {
  hero: q("1503376780353-7e6692767b70", 2200, 85),
  manifesto: q("1492144534655-ae79c964c9d7", 2000, 80),
  project: "/iliauto.webp", // capture d'écran du site IliAuto

};

export const audienceIds = [
  { id: "dealers", number: "01", image: q("1492144534655-ae79c964c9d7", 1200, 80) },
  { id: "garages", number: "02", image: q("1486262715619-67b85e0b08d3", 1200, 80) },
  { id: "rental", number: "03", image: q("1449965408869-eaa3f722e40d", 1200, 80) },
];

export const featureIds = ["company", "vehicles", "services", "requests", "whatsapp", "listings"];

export const stepIds = ["explain", "prepare", "build", "online"];

export const planData = [
  { id: "launch", price: 200000, monthly: 15000 },
  { id: "business", price: 350000, monthly: 25000, featured: true },
  { id: "enterprise", price: 600000, monthly: 40000 },
];
