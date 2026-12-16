import Link from "next/link";

import { illustrationCaption } from "../../src/site-content/brand-assets";
import { publicProfile } from "../../src/site-content/public-profile";
import { BrandImage } from "./brand-media";

export const commercialRobots = { index: false, follow: false } as const;

export function DirectionContacts() {
  return (
    <div className="public-hero-actions">
      <a className="button button-primary" href={publicProfile.telegram.href}>
        {publicProfile.telegram.label}
      </a>
      <a className="button button-secondary" href={publicProfile.phone.href}>
        {publicProfile.phone.label}
      </a>
      <Link
        className="button button-secondary"
        href={publicProfile.contactsHref}
      >
        Контакты на сайте
      </Link>
    </div>
  );
}

/**
 * A thematic photo that can be read as one real listing or one exact skyline.
 * Brand covers do not use this caption.
 */
export function ObjectIllustration({
  src,
  alt,
  width = 1600,
  height = 1200,
  embedded = false,
}: Readonly<{
  src: string;
  alt: string;
  width?: number;
  height?: number;
  /** Inside an already padded column. Does not add the page gutter again. */
  embedded?: boolean;
}>) {
  return (
    <figure
      className={
        embedded ? "direction-page-visual is-embedded" : "direction-page-visual"
      }
    >
      <BrandImage src={src} alt={alt} width={width} height={height} />
      <figcaption>{illustrationCaption}</figcaption>
    </figure>
  );
}
