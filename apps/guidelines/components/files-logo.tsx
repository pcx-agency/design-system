import { constructLogo } from "@pcx.agency/design-system/logo";

import { FileCard } from "./files-card";
import { Download, Downloads } from "./files-download";
import {
  fileGrounds,
  logoPath,
  plainFileName,
  pictureScales,
  pictureSize,
  pngName,
  svgName,
} from "./logo-files";
import { Section } from "./section";

const mark = constructLogo();

// The tile of a ground on this page, in the units of the mark: two and a half times as wide as
// the mark, and three fifths as high as it is wide. So the mark stands at two fifths of the
// width, with wide room on every side, far past the one bar of clear space it needs.
const tile = { width: mark.width * 2.5, height: mark.width * 2.5 * 0.6 };
const tileBox = `0 0 ${String(tile.width)} ${String(tile.height)}`;
const logoPlace = `translate(${String((tile.width - mark.width) / 2)} ${String((tile.height - mark.height) / 2)})`;

type TileProps = { ground?: string; ink?: string };

// One ground of the brand, large, with the mark in the middle of it. With no ground, the tile
// is the well of the page and the mark takes the ink of the page, as code colors the plain file.
const Tile = function Tile({ ground, ink }: TileProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={tileBox}
      className={`block h-auto w-full ${ground ? "" : "bg-well fill-ink"}`}
      aria-hidden="true">
      {ground ? (
        <rect width={tile.width} height={tile.height} fill={ground} />
      ) : null}
      <path d={logoPath} fill={ink} transform={logoPlace} />
    </svg>
  );
};

const widths = pictureScales.map((scale) => pictureSize(scale).width);

// The files of the logo: each ground of the brand large, two to a row, in the card of the page,
// with the code of the ground beside its name and its downloads at the foot, then the mark
// alone. Every file is made from the construction of the mark in the package
// when the website is built, with one bar of clear space around the mark.
export const FilesForLogo = function FilesForLogo() {
  return (
    <Section
      id="logo-files"
      title="Logo files"
      text={`The mark on each ground of the brand, in its one flat ink, as SVG and as PNG at ${String(widths[0])} and ${String(widths[1])} pixels wide. Each file keeps one bar of clear space, and is made from the construction of the mark.`}
      isFlush>
      <ul className="grid grow grid-cols-2 gap-px bg-line max-phone:grid-cols-1">
        {fileGrounds.map((ground) => (
          <FileCard
            key={ground.key}
            preview={<Tile ground={ground.code} ink={ground.ink.code} />}
            name={ground.name}
            detail={ground.code}
            action={
              <Downloads name={ground.name}>
                <Download name={svgName(ground)} words="SVG" />
                {pictureScales.map((scale) => (
                  <Download
                    key={scale}
                    name={pngName(ground, scale)}
                    words={`PNG ${String(pictureSize(scale).width)}`}
                  />
                ))}
              </Downloads>
            }
          />
        ))}
        <FileCard
          preview={<Tile />}
          name="The mark alone"
          text="No ground and no color, for code that colors it."
          action={
            <Downloads name="the mark alone">
              <Download name={plainFileName} words="SVG" />
            </Downloads>
          }
        />
        {/* The last cell of the grid, beside the mark alone, stays a field of the hatch. */}
        <li className="hatch max-phone:hidden" aria-hidden="true" />
      </ul>
    </Section>
  );
};
