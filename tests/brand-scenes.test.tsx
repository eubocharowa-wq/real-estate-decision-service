import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import ExpertReviewPage from "../app/(public)/expert-review/page";
import HousesPage from "../app/(public)/houses/page";
import InvestmentsPage from "../app/(public)/investments/page";
import LandPage from "../app/(public)/land/page";
import MortgagePage from "../app/(public)/mortgage/page";
import NewBuildingsPage from "../app/(public)/new-buildings/page";
import HomePage from "../app/(public)/page";
import PropertyCheckPage from "../app/(public)/property-check/page";
import SecondaryPage from "../app/(public)/secondary/page";
import ServicesPage from "../app/(public)/services/page";

const sharedBrandImages = new Set([
  "/brand/brand-logo.webp",
  "/brand/elena-portrait.webp",
  "/brand/experts/legal.webp",
  "/brand/experts/mortgage.webp",
  "/brand/experts/new-buildings.webp",
  "/brand/experts/property-inspection.webp",
  "/brand/experts/investments.webp",
]);

describe("thematic photographs", () => {
  it("does not place one thematic file on two commercial pages", () => {
    const pages = [
      HomePage,
      ServicesPage,
      NewBuildingsPage,
      SecondaryPage,
      HousesPage,
      LandPage,
      MortgagePage,
      PropertyCheckPage,
      ExpertReviewPage,
      InvestmentsPage,
    ];
    const pagesByImage = new Map<string, number>();

    for (const Page of pages) {
      const html = renderToStaticMarkup(<Page />);
      const sources = new Set(html.match(/\/brand\/[^"'\s]+/g) ?? []);
      for (const src of sources) {
        if (sharedBrandImages.has(src)) continue;
        pagesByImage.set(src, (pagesByImage.get(src) ?? 0) + 1);
      }
    }

    const repeated = [...pagesByImage.entries()].filter(([, count]) => count > 1);
    expect(repeated).toEqual([]);
  });
});
