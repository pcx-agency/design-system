import { buttonMeasures } from "./button-measures.ts";

// What the Carousel measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together, so a number here that the component no longer
// draws fails `pnpm test`. Sizes are in pixels.
export const measuresForCarousel = {
  // The unit of space, which the classes of the carousel count in.
  unit: buttonMeasures.unit,
  // The room between two slides.
  gap: 16,
  // The room between the slides and what the caller puts under them, such as the buttons.
  room: 24,
  // The height and the width of the button that moves the slides: the default height of the
  // button, as a square.
  button: buttonMeasures.heights.default,
  // The press a touch screen takes, each way, from the unseen box of the button.
  touch: buttonMeasures.touch,
  // The count of exported parts: six pieces and the hook.
  parts: 7,
} as const;
