export const brandAssets = {
  logo: "/brand/brand-logo.webp",
  homeCover: "/brand/home-cover.webp",
  aboutCover: "/brand/about-cover.webp",
  portrait: "/brand/elena-portrait.webp",
  newBuildings: "/brand/new-buildings.webp",
  secondary: "/brand/secondary.webp",
  mortgage: "/brand/mortgage.webp",
  investment: "/brand/investment.webp",
  newBuildingsCover: "/brand/new-buildings-cover.webp",
  /** Direction scenes used only on the homepage. */
  home: {
    newBuildings: "/brand/home/new-buildings.webp",
    secondary: "/brand/home/secondary.webp",
    houses: "/brand/home/houses.webp",
    land: "/brand/home/land.webp",
    mortgage: "/brand/home/mortgage.webp",
    investments: "/brand/home/investments.webp",
    services: "/brand/home/services.webp",
  },
  /** Professional-work scenes used only on the services page. */
  serviceScenes: {
    newBuildings: "/brand/services/new-buildings.webp",
    secondary: "/brand/services/secondary.webp",
    houses: "/brand/services/houses.webp",
    land: "/brand/services/land.webp",
  },
  /** Inspection scenes used only on the property-check page. */
  inspection: {
    newBuildings: "/brand/property-check/new-building.webp",
    secondary: "/brand/property-check/secondary.webp",
    houses: "/brand/property-check/house.webp",
    land: "/brand/property-check/land.webp",
    commercial: "/brand/property-check/commercial.webp",
    investment: "/brand/property-check/investment.webp",
  },
  experts: {
    mortgage: "/brand/experts/mortgage.webp",
    legal: "/brand/experts/legal.webp",
    newBuildings: "/brand/experts/new-buildings.webp",
    propertyInspection: "/brand/experts/property-inspection.webp",
    investments: "/brand/experts/investments.webp",
  },
  /**
   * Generated thematic scenes. They are not listings, addresses or site visits.
   * about-candidate.webp stays out until the owner accepts that portrait.
   */
  property: {
    houses: "/brand/property/houses.webp",
    houseConstruction: "/brand/property/house-construction.webp",
    land: "/brand/property/land.webp",
    secondaryInterior: "/brand/property/secondary-interior.webp",
    commercial: "/brand/property/commercial.webp",
  },
  deals: {
    alternative: "/brand/deals/alternative-deal.webp",
    documents: "/brand/deals/document-review.webp",
  },
} as const;

/** Next does not prefix unoptimized image URLs with the Pages base path. */
export function brandAssetSrc(src: string): string {
  return process.env.GITHUB_PAGES_STATIC_PREVIEW === "1"
    ? `/real-estate-decision-service${src}`
    : src;
}

export const illustrationCaption =
  "Иллюстрация, не фотография конкретного объекта и не точная панорама города.";
