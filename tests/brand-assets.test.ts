/** @vitest-environment jsdom */

import { afterEach, describe, expect, it, vi } from "vitest";

import { brandAssetSrc } from "../src/site-content/brand-assets";

afterEach(() => {
  vi.unstubAllEnvs();
  window.history.replaceState({}, "", "/");
});

describe("brandAssetSrc", () => {
  it("leaves Vercel and local paths unchanged", () => {
    expect(brandAssetSrc("/editorial/cover.webp")).toBe("/editorial/cover.webp");
    expect(brandAssetSrc("/brand/elena-portrait.webp")).toBe(
      "/brand/elena-portrait.webp",
    );
  });

  it("prefixes assets during the GitHub Pages build", () => {
    vi.stubEnv("GITHUB_PAGES_STATIC_PREVIEW", "1");
    expect(brandAssetSrc("/editorial/cover.webp")).toBe(
      "/real-estate-decision-service/editorial/cover.webp",
    );
  });

  it("keeps the Pages prefix in the browser when the build env is absent", () => {
    window.history.replaceState(
      {},
      "",
      "/real-estate-decision-service/materials/",
    );
    expect(brandAssetSrc("/editorial/cover.webp")).toBe(
      "/real-estate-decision-service/editorial/cover.webp",
    );
  });

  it("does not prefix an already prefixed Pages path twice", () => {
    vi.stubEnv("GITHUB_PAGES_STATIC_PREVIEW", "1");
    expect(
      brandAssetSrc("/real-estate-decision-service/editorial/cover.webp"),
    ).toBe("/real-estate-decision-service/editorial/cover.webp");
  });
});
