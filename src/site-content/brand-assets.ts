export const brandAssets = {
  logo: "/brand/brand-logo.webp",
  homeCover: "/brand/home-cover.webp",
  aboutCover: "/brand/about-cover.webp",
  portrait: "/brand/elena-portrait.webp",
  newBuildings: "/brand/new-buildings.webp",
  secondary: "/brand/secondary.webp",
  mortgage: "/brand/mortgage.webp",
  propertyCheck: "/brand/property-check.webp",
  investment: "/brand/investment.webp",
  newBuildingsCover: "/brand/new-buildings-cover.webp",
} as const;

/** Next does not prefix unoptimized image URLs with the Pages base path. */
export function brandAssetSrc(src: string): string {
  return process.env.GITHUB_PAGES_STATIC_PREVIEW === "1"
    ? `/real-estate-decision-service${src}`
    : src;
}

export const illustrationCaption =
  "Иллюстрация, не фотография конкретного объекта и не точная панорама города.";
