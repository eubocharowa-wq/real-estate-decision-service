import Image, { type ImageProps } from "next/image";

import {
  brandAssetSrc,
  brandAssets,
  illustrationCaption,
} from "../../src/site-content/brand-assets";

type BrandCoverProps = Readonly<{
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Wide covers with Elena become a portrait on a narrow screen. */
  portrait?: boolean;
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

export function BrandCover({
  src,
  alt,
  width,
  height,
  portrait = false,
  caption = illustrationCaption,
}: BrandCoverProps) {
  return (
    <figure className="brand-cover">
      <BrandImage
        className="brand-cover-panorama"
        src={src}
        alt={alt}
        width={width}
        height={height}
        style={fullFrame}
        priority={portrait}
      />
      {portrait ? (
        <BrandImage
          className="brand-cover-portrait"
          src={brandAssets.portrait}
          alt="Елена Бочарова"
          width={1200}
          height={1500}
          style={{ width: "min(100%, 18rem)", height: "auto" }}
        />
      ) : null}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
