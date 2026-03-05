/**
 * Helper to get prev/next section navigation for recap section pages.
 */
export function getSectionNav<T extends string>(
  sectionOrder: T[],
  currentSlug: T,
  slug: string,
  getTitle: (s: T) => string
) {
  const idx = sectionOrder.indexOf(currentSlug);
  const prevSlug = sectionOrder[idx - 1];
  const nextSlug = sectionOrder[idx + 1];
  return {
    prevSection: prevSlug
      ? { title: getTitle(prevSlug), href: `/recaps/${slug}/${prevSlug}` }
      : null,
    nextSection: nextSlug
      ? { title: getTitle(nextSlug), href: `/recaps/${slug}/${nextSlug}` }
      : null,
  };
}
