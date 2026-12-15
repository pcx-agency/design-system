import Image from "next/image";

import { shotSize, shotSource } from "./cinematic-data";
import type { Shot } from "./cinematic-data";

type CinematicImageProps = {
  shot: Shot;
  // How wide the image shows, for the browser, as the `sizes` of an image.
  sizes: string;
  className?: string;
  // The image of the opening loads first, and every other one as it comes near.
  isFirst?: boolean;
  // The image covers a cell of its own height, cut at its sides or its ends, as in the opening.
  isCover?: boolean;
};

// One picture the shots tool of the studio made from real pages of this website. It keeps the
// format of a post, so the page saves its room before it loads. Next serves it at the width its
// cell needs, at a quality that keeps the small words of the screens sharp.
export const CinematicImage = function CinematicImage({
  shot,
  sizes,
  className = "",
  isFirst = false,
  isCover = false,
}: CinematicImageProps) {
  return (
    <Image
      src={shotSource(shot)}
      alt={shot.alt}
      width={shotSize.width}
      height={shotSize.height}
      sizes={sizes}
      quality={90}
      preload={isFirst}
      className={`${isCover ? "absolute inset-0 size-full object-cover" : "block h-auto w-full"} ${className}`}
    />
  );
};
