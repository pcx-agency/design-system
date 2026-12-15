import { color } from "@pcx.agency/design-system/color";
import { constructLogo, logoMeasures } from "@pcx.agency/design-system/logo";

// The files of the logo a person downloads from the Files page. Every file is made from the one
// construction of the mark in the package, never drawn again, when the website is built. A file
// holds the mark on one ground of the brand, in the ink of that ground, with its clear space
// around it, so the mark is never given out on a ground the brand does not allow.

const construction = constructLogo();
const { neutral, steps } = color;

// The neutral shade of a variable of its token, such as "var(--color-slate-50)".
const shadeFor = function shadeFor(variable: string) {
  const shade = neutral.shades.find((entry) => variable.includes(entry.token));
  if (!shade) {
    throw new Error(`No neutral has the variable ${variable}.`);
  }
  return shade;
};

// The ink of a ground: its code, for a file no stylesheet reaches, and its name, such as
// "Slate 50".
const inkingFor = function inkingFor(variable: string) {
  const shade = shadeFor(variable);
  return { code: shade.hex, name: `${neutral.name} ${String(shade.step)}` };
};

export type LogoFileGround = {
  key: string;
  name: string;
  // The code of the ground, for a file no stylesheet reaches.
  code: string;
  // The one flat color of the mark on it.
  ink: { code: string; name: string };
};

// The grounds of the brand, as the Logo page shows them: the darkest neutral, the lightest,
// then each brand color at the shade that carries its code.
const slateGrounds = [steps.at(-1), steps[0]].flatMap((step) =>
  neutral.shades
    .filter((shade) => shade.step === step)
    .map((shade) => ({
      key: `${neutral.key}-${String(shade.step)}`,
      name: `${neutral.name} ${String(shade.step)}`,
      code: shade.hex,
      ink: inkingFor(shade.ink),
    })),
);

const colorGrounds = color.brands.flatMap((brand) =>
  brand.shades
    .filter((shade) => shade.isAnchor)
    .map((shade) => ({
      key: brand.key,
      name: brand.name,
      code: shade.hex,
      ink: inkingFor(shade.ink),
    })),
);

export const fileGrounds: readonly LogoFileGround[] = [
  ...slateGrounds,
  ...colorGrounds,
];

// The clear space around the mark in a file, in the units of the mark: one bar on every side.
export const fileRoom = construction.bar * logoMeasures.clearSpace;
const room = fileRoom;

// The size of a file, in the units of the mark: the mark with its clear space.
export const fileSize = {
  width: construction.width + room * 2,
  height: construction.height + room * 2,
} as const;

// The widths a picture file is made at, in pixels: one pixel for each unit of the mark, then
// twice that, for a sharp screen. The heights follow the proportion of the file.
export const pictureScales = [1, 2] as const;

export const pictureSize = function pictureSize(scale: number) {
  return { width: fileSize.width * scale, height: fileSize.height * scale };
};

export type LogoFile =
  | { name: string; kind: "svg"; ground: LogoFileGround }
  | { name: string; kind: "png"; ground: LogoFileGround; scale: number }
  | { name: string; kind: "mark" };

const baseName = function baseName(ground: LogoFileGround): string {
  return `pcx-logo-on-${ground.key}`;
};

export const svgName = function svgName(ground: LogoFileGround): string {
  return `${baseName(ground)}.svg`;
};

export const pngName = function pngName(
  ground: LogoFileGround,
  scale: number,
): string {
  return `${baseName(ground)}-${String(pictureSize(scale).width)}.png`;
};

// The file of the mark alone, with no ground and no color, for code that colors it.
export const plainFileName = "pcx-logo.svg";

export const logoFiles: readonly LogoFile[] = [
  { name: plainFileName, kind: "mark" },
  ...fileGrounds.flatMap((ground): LogoFile[] => [
    { name: svgName(ground), kind: "svg", ground },
    ...pictureScales.map((scale): LogoFile => ({
      name: pngName(ground, scale),
      kind: "png",
      ground,
      scale,
    })),
  ]),
];

// Where a file is served from.
export const fileAddress = function fileAddress(name: string): string {
  return `/files/${name}`;
};

// The box of a file, in the units of the mark: it starts one bar of room before the mark.
export const fileViewBox = `${String(-room)} ${String(-room)} ${String(fileSize.width)} ${String(fileSize.height)}`;

export const logoPath = construction.path;

// A vector file of the mark on its ground: one flat field, and the mark on it in one color.
export const svgFile = function svgFile(ground: LogoFileGround): string {
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${fileViewBox}" width="${String(fileSize.width)}" height="${String(fileSize.height)}">`,
    `  <rect x="${String(-room)}" y="${String(-room)}" width="${String(fileSize.width)}" height="${String(fileSize.height)}" fill="${ground.code}" />`,
    `  <path d="${logoPath}" fill="${ground.ink.code}" />`,
    "</svg>",
    "",
  ].join("\n");
};
