// Color math for the scales and the contrast checks: sRGB, OKLCH and WCAG contrast.
// The matrices are Björn Ottosson's.

export type Channels = readonly [number, number, number];

const toLinear = function toLinear(value: number): number {
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
};

const toGamma = function toGamma(value: number): number {
  return value <= 0.0031308
    ? 12.92 * value
    : 1.055 * value ** (1 / 2.4) - 0.055;
};

const clampUnit = function clampUnit(value: number): number {
  return Math.min(1, Math.max(0, value));
};

// A hex code such as "#2E1A72" to red, green and blue, each between zero and one.
export const channelsFromHex = function channelsFromHex(hex: string): Channels {
  if (!/^#[0-9A-Fa-f]{6}$/.test(hex)) {
    throw new Error(`Not a six digit hex code: ${hex}`);
  }
  const [red, green, blue] = [1, 3, 5].map(
    (start) => Number.parseInt(hex.slice(start, start + 2), 16) / 255,
  );
  return [red ?? 0, green ?? 0, blue ?? 0];
};

export const hexFromChannels = function hexFromChannels(
  channels: Channels,
): string {
  return `#${channels
    .map((value) =>
      Math.round(clampUnit(value) * 255)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")
    .toUpperCase()}`;
};

// Gamma encoded sRGB to OKLCH: lightness from zero to one, chroma, and hue in degrees.
export const toOklch = function toOklch(channels: Channels): Channels {
  const [red, green, blue] = channels.map(toLinear) as unknown as Channels;
  const long = Math.cbrt(
    0.4122214708 * red + 0.5363325363 * green + 0.0514459929 * blue,
  );
  const medium = Math.cbrt(
    0.2119034982 * red + 0.6806995451 * green + 0.1073969566 * blue,
  );
  const short = Math.cbrt(
    0.0883024619 * red + 0.2817188376 * green + 0.6299787005 * blue,
  );
  const lightness =
    0.2104542553 * long + 0.793617785 * medium - 0.0040720468 * short;
  const greenRed =
    1.9779984951 * long - 2.428592205 * medium + 0.4505937099 * short;
  const blueYellow =
    0.0259040371 * long + 0.7827717662 * medium - 0.808675766 * short;
  const hue = ((Math.atan2(blueYellow, greenRed) * 180) / Math.PI + 360) % 360;
  return [lightness, Math.hypot(greenRed, blueYellow), hue];
};

// OKLCH to linear sRGB, which may fall outside the range from zero to one when out of gamut.
const linearFromOklch = function linearFromOklch(oklch: Channels): Channels {
  const [lightness, chroma, hue] = oklch;
  const greenRed = chroma * Math.cos((hue * Math.PI) / 180);
  const blueYellow = chroma * Math.sin((hue * Math.PI) / 180);
  const long =
    (lightness + 0.3963377774 * greenRed + 0.2158037573 * blueYellow) ** 3;
  const medium =
    (lightness - 0.1055613458 * greenRed - 0.0638541728 * blueYellow) ** 3;
  const short =
    (lightness - 0.0894841775 * greenRed - 1.291485548 * blueYellow) ** 3;
  return [
    4.0767416621 * long - 3.3077115913 * medium + 0.2309699292 * short,
    -1.2684380046 * long + 2.6097574011 * medium - 0.3413193965 * short,
    -0.0041960863 * long - 0.7034186147 * medium + 1.707614701 * short,
  ];
};

const isInGamut = function isInGamut(linear: Channels): boolean {
  return linear.every((value) => value >= -0.0005 && value <= 1.0005);
};

// OKLCH to hex. Out of gamut, chroma is lowered by bisection until the color fits,
// so lightness and hue stay as asked.
export const hexFromOklch = function hexFromOklch(oklch: Channels): string {
  const [lightness, chroma, hue] = oklch;
  let fitted = chroma;
  if (!isInGamut(linearFromOklch(oklch))) {
    let low = 0;
    let high = chroma;
    for (let round = 0; round < 30; round += 1) {
      const middle = (low + high) / 2;
      if (isInGamut(linearFromOklch([lightness, middle, hue]))) {
        low = middle;
      } else {
        high = middle;
      }
    }
    fitted = low;
  }
  const linear = linearFromOklch([lightness, fitted, hue]);
  return hexFromChannels(
    linear.map((value) => toGamma(clampUnit(value))) as unknown as Channels,
  );
};

// The WCAG relative luminance of a hex code.
export const luminance = function luminance(hex: string): number {
  const [red, green, blue] = channelsFromHex(hex).map(
    toLinear,
  ) as unknown as Channels;
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

// The WCAG contrast ratio of two hex codes, from one to twenty-one.
export const contrastRatio = function contrastRatio(
  first: string,
  second: string,
): number {
  const [lighter, darker] = [luminance(first), luminance(second)].sort(
    (left, right) => right - left,
  );
  return ((lighter ?? 0) + 0.05) / ((darker ?? 0) + 0.05);
};

// The color of a wash over a ground: the ink at that strength, from zero to one, with the
// ground behind it.
export const mixOnto = function mixOnto(
  ink: string,
  ground: string,
  strength: number,
): string {
  const top = channelsFromHex(ink);
  const under = channelsFromHex(ground);
  const [red = 0, green = 0, blue = 0] = top.map(
    (value, index) => value * strength + (under[index] ?? 0) * (1 - strength),
  );
  return hexFromChannels([red, green, blue]);
};

export type ContrastLevel = "AAA" | "AA" | "Fail";

// The level for normal text. WCAG compares the exact ratio, never a rounded one.
export const wcagLevel = function wcagLevel(ratio: number): ContrastLevel {
  if (ratio >= 7) {
    return "AAA";
  }
  if (ratio >= 4.5) {
    return "AA";
  }
  return "Fail";
};
