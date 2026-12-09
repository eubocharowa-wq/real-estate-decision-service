import Image, { type ImageProps } from "next/image";

import { brandAssetSrc } from "../../src/site-content/brand-assets";

type BrandCoverProps = Readonly<{
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Full-bleed cover directly under the header. The frame is not cropped. */
  bleed?: boolean;
  priority?: boolean;
  /** Set only when the picture can be read as one real object or skyline. */
  caption?: string;
}>;

/** Owner WebP files stay byte-for-byte. Next still applies the Pages base path. */
export function BrandImage({ alt, src, ...props }: ImageProps) {
  return (
    <Image
      {...props}
      alt={alt}
      src={typeof src === "string" ? brandAssetSrc(src) : src}
      unoptimized
    />
  );
}

const fullFrame = { width: "100%", height: "auto" } as const;

/** One person, Elena, in a direction-specific frame. The whole photo stays visible. */
export function ExpertPortrait({
  src,
  width,
  height,
}: Readonly<{ src: string; width: number; height: number }>) {
  return (
    <figure className="expert-portrait">
      <BrandImage
        src={src}
        alt="Елена Бочарова"
        width={width}
        height={height}
      />
    </figure>
  );
}

export function BrandCover({
  src,
  alt,
  width,
  height,
  bleed = false,
  priority = false,
  caption,
}: BrandCoverProps) {
  return (
    <figure className={bleed ? "hero-cover" : "brand-cover"}>
      <BrandImage
        src={src}
        alt={alt}
        width={width}
        height={height}
        style={fullFrame}
        priority={priority || bleed}
      />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
