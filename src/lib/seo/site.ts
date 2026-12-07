/** Public origin + base path, without trailing slash. Override when moving to a custom domain. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://atolc.github.io/cubo-recap"
).replace(/\/+$/, "");

export const SITE_NAME = "Cubo Recap";
export const SITE_TITLE = "Cubo Recap — Aprende Bitcoin con masterclasses interactivas";
export const SITE_DESCRIPTION =
  "Recapitulaciones interactivas y gratuitas en español de las masterclasses de Bitcoin del programa Cubo+: quizzes, flashcards y simuladores.";

/** GitHub Pages serves `/ruta` but returns 404 for `/ruta/`: only the home keeps its slash. */
export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path}`;
}
