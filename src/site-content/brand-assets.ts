export const brandAssets = {
  logo: "/brand/brand-logo.webp",
  homeCover: "/brand/home-cover.webp",
  aboutCover: "/brand/about-cover.webp",
  portrait: "/brand/elena-portrait.webp",
  newBuildings: "/brand/mkt-11c/newbuild-life.webp",
  secondary: "/brand/secondary.webp",
  mortgage: "/brand/mkt-11c/mortgage-result.webp",
  mortgageCrimea: "/brand/mkt-11c/mortgage-crimea.webp",
  investment: "/brand/mkt-11c/investments-development-site.webp",
  newBuildingsCover: "/brand/new-buildings-cover.webp",
  /** Direction scenes used only on the homepage. */
  home: {
    newBuildings: "/brand/mkt-11c/home-newbuild.webp",
    secondary: "/brand/mkt-11c/home-secondary.webp",
    houses: "/brand/mkt-11c/home-houses.webp",
    land: "/brand/mkt-11c/home-land.webp",
    mortgage: "/brand/mkt-11c/home-mortgage.webp",
    investments: "/brand/mkt-11c/home-investments.webp",
    services: "/brand/mkt-11c/home-services.webp",
  },
  /** Professional-work scenes used only on the services page. */
  serviceScenes: {
    newBuildings: "/brand/mkt-11c/services-newbuild.webp",
    secondary: "/brand/mkt-11c/services-secondary.webp",
    houses: "/brand/mkt-11c/services-houses.webp",
    land: "/brand/mkt-11c/services-land.webp",
  },
  /** Inspection scenes used only on the property-check page. */
  inspection: {
    newBuildings: "/brand/mkt-11c/property-check-new-build.webp",
    secondary: "/brand/mkt-11c/property-check-resale.webp",
    houses: "/brand/mkt-11c/property-check-roof.webp",
    land: "/brand/mkt-11c/property-check-boundary.webp",
    commercial: "/brand/mkt-11c/property-check-commercial.webp",
    investment: "/brand/mkt-11c/property-check-site-progress.webp",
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
    houses: "/brand/mkt-11c/houses-life.webp",
    houseConstruction: "/brand/mkt-11c/houses-construction.webp",
    land: "/brand/mkt-11c/land-house-site.webp",
    secondaryInterior: "/brand/mkt-11c/secondary-life.webp",
    commercial: "/brand/mkt-11c/investments-shopfront.webp",
  },
  /** Approved land scenes used only on /land. */
  landScenes: {
    view: "/brand/land/01-land-view.webp",
    access: "/brand/land/02-road-access.webp",
    orchard: "/brand/land/03-orchard.webp",
    business: "/brand/land/04-land-business.webp",
    sunset: "/brand/land/05-land-sunset.webp",
  },
  /** Approved country-house scenes used only on /houses. */
  houseScenes: {
    garden: "/brand/houses/01-house-garden.webp",
    plot: "/brand/houses/02-house-plot.webp",
    living: "/brand/houses/03-living-room.webp",
    construction: "/brand/houses/04-construction.webp",
    terrace: "/brand/houses/05-terrace-evening.webp",
  },
  /** Approved mortgage scenes used only on /mortgage. */
  mortgageScenes: {
    family: "/brand/mortgage-page/01-family.webp",
    courtyard: "/brand/mortgage-page/02-courtyard.webp",
    kitchen: "/brand/mortgage-page/03-kitchen.webp",
    house: "/brand/mortgage-page/04-house.webp",
    crimea: "/brand/mortgage-page/05-crimea.webp",
    city: "/brand/mortgage-page/06-city.webp",
  },
  /** Approved resale scenes used only on /secondary. */
  secondaryScenes: {
    purpose: "/brand/secondary/night-river.webp",
    sale: "/brand/secondary/blue-kitchen.webp",
    move: "/brand/secondary/family-breakfast.webp",
    buyerResult: "/brand/secondary/sunny-bedroom.webp",
    contact: "/brand/secondary/city-dusk.webp",
  },
  deals: {
    alternative: "/brand/mkt-11c/expert-review-linked-homes.webp",
    documents: "/brand/mkt-11c/expert-review-document-review.webp",
  },
} as const;

const GITHUB_PAGES_BASE_PATH = "/real-estate-decision-service";

function isGithubPagesPreview(): boolean {
  if (process.env.GITHUB_PAGES_STATIC_PREVIEW === "1") return true;
  if (typeof window === "undefined") return false;
  const path = window.location.pathname;
  return (
    path === GITHUB_PAGES_BASE_PATH ||
    path.startsWith(`${GITHUB_PAGES_BASE_PATH}/`)
  );
}

/**
 * Next does not prefix unoptimized image URLs with the Pages base path.
 * Client components re-run this after hydration, so the Pages prefix must
 * also be recoverable from the browser path when the build env is absent.
 */
export function brandAssetSrc(src: string): string {
  if (!src.startsWith("/") || src.startsWith("//")) return src;
  if (
    src === GITHUB_PAGES_BASE_PATH ||
    src.startsWith(`${GITHUB_PAGES_BASE_PATH}/`)
  ) {
    return src;
  }
  return isGithubPagesPreview() ? `${GITHUB_PAGES_BASE_PATH}${src}` : src;
}

export const illustrationCaption =
  "Иллюстрация: не конкретный объект и не панорама города.";
