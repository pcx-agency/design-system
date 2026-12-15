import { color } from "@pcx.agency/design-system/color";
import { constructLogo } from "@pcx.agency/design-system/logo";

import { fileGrounds } from "./logo-files";
import type { LogoFileGround } from "./logo-files";

// The brand files a person downloads from the Files page: the picture of a profile, the picture
// of a shared link, the covers of three networks and two desktop pictures. Each is made the way
// the files of the logo are, from the construction of the mark in the package, when the website
// is built. A file is one flat ground of the brand with the mark on it once, in the one ink of
// that ground, standing in its guides: dashed lines from edge to edge through its four sides,
// and a point where two of them meet. The mark is never a background, so it stands once, at a
// modest size, and nothing repeats or fades it. A file holds no words, so it needs no typeface.

const mark = constructLogo();

// The code of a shade of a family, such as the shade 700 of Electric Blue.
const shadeCode = function shadeCode(family: string, step: number): string {
  const shades =
    family === color.neutral.key
      ? color.neutral.shades
      : color.brands.find((brand) => brand.key === family)?.shades;
  const shade = shades?.find((entry) => entry.step === step);
  if (!shade) {
    throw new Error(`No shade ${String(step)} in ${family}.`);
  }
  return shade.hex;
};

const { key: slate } = color.neutral;

// The colors of the guides on each ground. The line is a shade of the ground's own family a few
// steps away, so it reads and stays quiet. The point stands where two guides meet: Electric Blue
// or Deep Tech Purple on a neutral, as on the pages, and the ink of the ground on a brand color.
const guideColors: Record<string, { line: string; point: string }> = {
  [`${slate}-950`]: {
    line: shadeCode(slate, 800),
    point: shadeCode("electric-blue", 500),
  },
  [`${slate}-50`]: {
    line: shadeCode(slate, 300),
    point: shadeCode("deep-tech-purple", 600),
  },
  "deep-tech-purple": {
    line: shadeCode("deep-tech-purple", 700),
    point: shadeCode("deep-tech-purple", 300),
  },
  "electric-blue": {
    line: shadeCode("electric-blue", 700),
    point: shadeCode(slate, 950),
  },
  "digital-pink": {
    line: shadeCode("digital-pink", 600),
    point: shadeCode(slate, 950),
  },
  "innovation-yellow": {
    line: shadeCode("innovation-yellow", 600),
    point: shadeCode(slate, 950),
  },
};

export type KitFileKey =
  | "avatar"
  | "link"
  | "x-header"
  | "youtube-banner"
  | "linkedin-cover"
  | "desktop"
  | "laptop";

export type KitFileKind = {
  key: KitFileKey;
  name: string;
  // What the file is for, and why the mark stands where it does.
  use: string;
  // The size of the file, in pixels.
  width: number;
  height: number;
  // The width of the mark and the middle of it across, in pixels of the file. The mark always
  // stands in the middle of the height.
  logoWidth: number;
  logoMiddle: number;
  // The weight of the guides, in pixels. A picture of a profile has none: it shows small.
  guide?: number;
  // The widths the picture files are made at, in pixels.
  pictureWidths: readonly number[];
};

// Each file at the size its network asks for. Where a size of a network doesn't end in an even
// digit or 5, the file is made at twice that size, which every network takes.
export const kitFileKinds: readonly KitFileKind[] = [
  {
    key: "avatar",
    name: "Profile picture",
    use: "Most networks show it in a circle, so the mark keeps clear of its edge, with room to spare.",
    width: 800,
    height: 800,
    logoWidth: 440,
    logoMiddle: 400,
    pictureWidths: [400, 800],
  },
  {
    key: "link",
    name: "Link picture",
    use: "The picture a link shows when it is shared in a message or a post.",
    width: 1200,
    height: 630,
    logoWidth: 360,
    logoMiddle: 600,
    guide: 2,
    pictureWidths: [1200],
  },
  {
    key: "x-header",
    name: "X header",
    use: "The picture of the profile covers its start, so the mark stands toward its end.",
    width: 1500,
    height: 500,
    logoWidth: 400,
    logoMiddle: 1020,
    guide: 2,
    pictureWidths: [1500],
  },
  {
    key: "youtube-banner",
    name: "YouTube banner",
    use: "A phone shows only the middle of a banner, so the mark stands there.",
    width: 2560,
    height: 1440,
    logoWidth: 480,
    logoMiddle: 1280,
    guide: 4,
    pictureWidths: [2560],
  },
  {
    key: "linkedin-cover",
    name: "Linked In cover",
    use: "At twice the size Linked In asks for. The logo of the page covers its start, so the mark stands toward its end.",
    width: 2256,
    height: 382,
    logoWidth: 380,
    logoMiddle: 1540,
    guide: 2,
    pictureWidths: [2256],
  },
  {
    key: "desktop",
    name: "Desktop picture",
    use: "For a monitor at 4K. The mark stands small in the middle of the field.",
    width: 3840,
    height: 2160,
    logoWidth: 560,
    logoMiddle: 1920,
    guide: 4,
    pictureWidths: [3840],
  },
  {
    key: "laptop",
    name: "Laptop picture",
    use: "For the screen of a laptop, such as a MacBook. The mark stands small in the middle.",
    width: 2880,
    height: 1800,
    logoWidth: 420,
    logoMiddle: 1440,
    guide: 4,
    pictureWidths: [2880],
  },
];

// The kind of a file, by its key.
export const kitFileKind = function kitFileKind(key: KitFileKey): KitFileKind {
  const kind = kitFileKinds.find((entry) => entry.key === key);
  if (!kind) {
    throw new Error(`No brand file is called ${key}.`);
  }
  return kind;
};

// A ground of the files by its key, such as "deep-tech-purple".
export const kitGround = function kitGround(key: string): LogoFileGround {
  const ground = fileGrounds.find((entry) => entry.key === key);
  if (!ground) {
    throw new Error(`No ground is called ${key}.`);
  }
  return ground;
};

// One drawing of a file, as plain numbers and codes: the ground, the guides and the mark. The
// page, the vector file and the picture file all draw from it, so the three never differ.
export type KitDrawing = {
  width: number;
  height: number;
  ground: string;
  ink: string;
  mark: { x: number; y: number; scale: number; path: string };
  lines: readonly { x1: number; y1: number; x2: number; y2: number }[];
  points: readonly { x: number; y: number }[];
  guide: { line: string; point: string; weight: number } | undefined;
};

export const drawKitFile = function drawKitFile(
  kind: KitFileKind,
  ground: LogoFileGround,
): KitDrawing {
  const scale = kind.logoWidth / mark.width;
  const logoHeight = mark.height * scale;
  const left = kind.logoMiddle - kind.logoWidth / 2;
  const top = (kind.height - logoHeight) / 2;
  const right = left + kind.logoWidth;
  const foot = top + logoHeight;
  const colors = guideColors[ground.key];
  const hasGuides = kind.guide !== undefined && colors !== undefined;
  return {
    width: kind.width,
    height: kind.height,
    ground: ground.code,
    ink: ground.ink.code,
    mark: { x: left, y: top, scale, path: mark.path },
    lines: hasGuides
      ? [
          { x1: left, y1: 0, x2: left, y2: kind.height },
          { x1: right, y1: 0, x2: right, y2: kind.height },
          { x1: 0, y1: top, x2: kind.width, y2: top },
          { x1: 0, y1: foot, x2: kind.width, y2: foot },
        ]
      : [],
    points: hasGuides
      ? [left, right].flatMap((x) => [top, foot].map((y) => ({ x, y })))
      : [],
    guide:
      hasGuides && kind.guide !== undefined
        ? { ...colors, weight: kind.guide }
        : undefined,
  };
};

// The dashes of a guide and the size of a point, from the weight of the guides.
export const guideDashes = function guideDashes(weight: number): string {
  return `${String(weight * 4)} ${String(weight * 4)}`;
};

export const pointRadius = function pointRadius(weight: number): number {
  return weight * 4;
};

export const pointLine = function pointLine(weight: number): number {
  return weight * 1.5;
};

// The move and the scale that set the mark, drawn in its own units, in its place in a file.
export const logoPlacing = function logoPlacing(drawing: KitDrawing): string {
  const { x, y, scale } = drawing.mark;
  return `translate(${String(x)} ${String(y)}) scale(${String(scale)})`;
};

// A vector file of one drawing.
export const kitSvgFile = function kitSvgFile(drawing: KitDrawing): string {
  const { width, height, guide } = drawing;
  const lines = guide
    ? drawing.lines.map(
        (line) =>
          `  <line x1="${String(line.x1)}" y1="${String(line.y1)}" x2="${String(line.x2)}" y2="${String(line.y2)}" stroke="${guide.line}" stroke-width="${String(guide.weight)}" stroke-dasharray="${guideDashes(guide.weight)}" />`,
      )
    : [];
  const points = guide
    ? drawing.points.map(
        (point) =>
          `  <circle cx="${String(point.x)}" cy="${String(point.y)}" r="${String(pointRadius(guide.weight))}" fill="${drawing.ground}" stroke="${guide.point}" stroke-width="${String(pointLine(guide.weight))}" />`,
      )
    : [];
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${String(width)} ${String(height)}" width="${String(width)}" height="${String(height)}">`,
    `  <rect width="${String(width)}" height="${String(height)}" fill="${drawing.ground}" />`,
    ...lines,
    ...points,
    `  <path d="${drawing.mark.path}" fill="${drawing.ink}" transform="${logoPlacing(drawing)}" />`,
    "</svg>",
    "",
  ].join("\n");
};

export type KitFile =
  | {
      name: string;
      kind: "brand-svg";
      file: KitFileKind;
      ground: LogoFileGround;
    }
  | {
      name: string;
      kind: "brand-png";
      file: KitFileKind;
      ground: LogoFileGround;
      width: number;
    };

const baseName = function baseName(
  kind: KitFileKind,
  ground: LogoFileGround,
): string {
  return `pcx-${kind.key}-on-${ground.key}`;
};

export const kitSvgName = function kitSvgName(
  kind: KitFileKind,
  ground: LogoFileGround,
): string {
  return `${baseName(kind, ground)}.svg`;
};

export const kitPngName = function kitPngName(
  kind: KitFileKind,
  ground: LogoFileGround,
  width: number,
): string {
  return `${baseName(kind, ground)}-${String(width)}.png`;
};

// The height of a picture file made at a width, in the proportion of its file.
export const pictureHeight = function pictureHeight(
  kind: KitFileKind,
  width: number,
): number {
  return Math.round((kind.height * width) / kind.width);
};

// Every brand file on every ground of the brand, as the files of the logo are.
export const kitFiles: readonly KitFile[] = fileGrounds.flatMap((ground) =>
  kitFileKinds.flatMap((kind): KitFile[] => [
    { name: kitSvgName(kind, ground), kind: "brand-svg", file: kind, ground },
    ...kind.pictureWidths.map((width): KitFile => ({
      name: kitPngName(kind, ground, width),
      kind: "brand-png",
      file: kind,
      ground,
      width,
    })),
  ]),
);
