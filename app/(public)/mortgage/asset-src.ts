/**
 * Client components re-render after a Pages navigation. The shared image
 * helper only sees the preview env on the server, so a client image needs
 * the router base path that Next inlines into the browser bundle.
 */
export function mortgageAssetSrc(src: string): string {
  const base = process.env.__NEXT_ROUTER_BASEPATH || "";
  if (!base || src.startsWith(`${base}/`)) return src;
  return `${base}${src}`;
}
