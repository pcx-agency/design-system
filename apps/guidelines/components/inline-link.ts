import { textClasses } from "@pcx.agency/design-system/classes/text";

// A link inside a sentence: the look of a link of the package, the focus outline of every
// control, and a press of 44 pixels on a touch screen, taller than its line of words.
export const inlineLink = `${textClasses.link} relative outline-focus focus-visible:outline-(length:--line-strong) focus-visible:outline-offset-focus pointer-coarse:after:absolute pointer-coarse:after:top-1/2 pointer-coarse:after:left-1/2 pointer-coarse:after:size-full pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 pointer-coarse:after:-translate-1/2`;
