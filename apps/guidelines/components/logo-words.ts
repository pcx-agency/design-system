import { logoMeasures } from "@pcx.agency/design-system/logo";

import { inWords } from "./opening-facts";

// The parts of a bar a measure of the mark can end on, in twelfths.
const parts: Record<number, string> = {
  1: "a twelfth",
  2: "a sixth",
  3: "a quarter",
  4: "a third",
  6: "a half",
  8: "two thirds",
  9: "three quarters",
};

// A measure of the mark in words, in bars: "Six bars", "Twelve and a half bars" or "Two thirds
// of a bar". Every measure of the mark is a whole number of twelfths of a bar.
export const inBars = function inBars(units: number): string {
  const twelfths = (units * 12) / logoMeasures.bar;
  const whole = Math.floor(twelfths / 12);
  const rest = twelfths - whole * 12;
  const part = parts[rest];
  if (rest !== 0 && !part) {
    throw new Error(`No words for a measure of ${units} units.`);
  }
  if (!part) {
    return `${inWords(whole)} ${whole === 1 ? "bar" : "bars"}`;
  }
  if (whole === 0) {
    return `${part.charAt(0).toUpperCase()}${part.slice(1)} of a bar`;
  }
  return `${inWords(whole)} and ${part} bars`;
};
