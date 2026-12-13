// Color math for the scales and the contrast checks: sRGB, OKLCH and WCAG contrast.
// The conversions and the WCAG formulas come from culori, so no matrix is typed here.

import {
  converter,
  formatHex,
  interpolate,
  wcagContrast,
  wcagLuminance,
  type Rgb,
} from "culori";

export type Channels = readonly [number, number, number];

const asSrgb = converter("rgb");
const asLinearSrgb = converter("lrgb");
const asOklch = converter("oklch");

// A hex code such as "#2E1A72" as a culori sRGB color. Anything but six hex digits throws.
const parseHex = function parseHex(hex: string): Rgb {
  const color = /^#[0-9A-Fa-f]{6}$/.test(hex) ? asSrgb(hex) : undefined;
  if (!color) {
    throw new Error(`Not a six digit hex code: ${hex}`);
  }
  return color;
};

// A hex code such as "#2E1A72" to red, green and blue, each between zero and one.
export const channelsFromHex = function channelsFromHex(hex: string): Channels {
  const { r, g, b } = parseHex(hex);
  return [r, g, b];
};

// Red, green and blue to an upper case hex code. Values outside zero to one are clamped.
export const hexFromChannels = function hexFromChannels(
  channels: Channels,
): string {
  const [r, g, b] = channels;
  return formatHex({ mode: "rgb", r, g, b }).toUpperCase();
};

// Gamma encoded sRGB to OKLCH: lightness from zero to one, chroma, and hue in degrees.
export const toOklch = function toOklch(channels: Channels): Channels {
  const [r, g, b] = channels;
  const { l, c, h } = asOklch({ mode: "rgb", r, g, b });
  return [l, c, h ?? 0];
};

// OKLCH to linear sRGB, which may fall outside the range from zero to one when out of gamut.
const linearFromOklch = function linearFromOklch(oklch: Channels): Channels {
  const [l, c, h] = oklch;
  const { r, g, b } = asLinearSrgb({ mode: "oklch", l, c, h });
  return [r, g, b];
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
    Array.from({ length: 30 }).forEach(() => {
      const middle = (low + high) / 2;
      if (isInGamut(linearFromOklch([lightness, middle, hue]))) {
        low = middle;
      } else {
        high = middle;
      }
    });
    fitted = low;
  }
  const [r, g, b] = linearFromOklch([lightness, fitted, hue]);
  // culori gamma encodes the linear values; formatHex clamps them to the sRGB range.
  return formatHex({ mode: "lrgb", r, g, b }).toUpperCase();
};

// The WCAG relative luminance of a hex code.
export const luminance = function luminance(hex: string): number {
  return wcagLuminance(parseHex(hex));
};

// The WCAG contrast ratio of two hex codes, from one to twenty-one.
export const contrastRatio = function contrastRatio(
  first: string,
  second: string,
): number {
  return wcagContrast(parseHex(first), parseHex(second));
};

// The color of a wash over a ground: the ink at that strength, from zero to one, with the
// ground behind it.
export const mixOnto = function mixOnto(
  ink: string,
  ground: string,
  strength: number,
): string {
  const blend = interpolate([parseHex(ground), parseHex(ink)], "rgb");
  return formatHex(blend(strength)).toUpperCase();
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
