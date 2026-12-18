// Stock photos from Unsplash (free licence, no credit needed; never
// Unsplash+), loaded straight from Unsplash's image CDN at the width each
// <Image> asks for. Use `stock(id)` as the src and `unsplashLoader` as the
// loader; the local optimizer is skipped because Unsplash fetches can be
// slow enough to time it out.

export const stock = (id) => `https://images.unsplash.com/${id}`;

export const unsplashLoader = ({ src, width, quality }) =>
  `${src}?w=${width}&q=${quality || 75}&auto=format&fit=max`;
