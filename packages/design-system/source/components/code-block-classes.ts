// The classes of the Code block, in a file with no "use client": a server component can call
// them, which it can't do with what a client module exports. The code block reads them here.

import { cva } from "class-variance-authority";

// The root: a block with the corner of a control, a hairline and the ground, in the code style.
// It draws its own ground, so every code role keeps the contrast its test measures on it. When
// the code inside has the keyboard's focus, the root takes the focus outline, set apart from
// its line. A status never colors the hairline: the header says it in a word with its mark, and
// each line of the output that failed or passed takes the wash of its ink.
export const variantsForCodeBlock = cva(
  "group/code-block relative flex w-full min-w-0 flex-col overflow-hidden rounded-control border border-line bg-ground text-code text-code-text outline-focus has-[>[data-slot=code-block-content]:focus-visible]:outline-(length:--line-strong) has-[>[data-slot=code-block-content]:focus-visible]:outline-offset-focus",
  {
    variants: {
      status: {
        none: "",
        error: "",
        success: "",
      },
    },
    defaultVariants: {
      status: "none",
    },
  },
);

// The header: the title, the language and the actions on one line, 44 pixels tall, over one
// hairline. The room at its end is 6 pixels, so a button of 32 pixels keeps its press of 44
// inside the block.
export const headerForCodeBlock =
  "flex min-h-11 min-w-0 shrink-0 items-center gap-3 border-b border-line py-1.5 pr-1.5 pl-4 group-data-[size=small]/code-block:pl-3";

// The title: the mark of a file or of a terminal, then the folder, quiet, and the name of the
// file, in the code family at the size of the code, on one line. Where the room runs out, the
// folder gives way first. The name then shortens with an ellipsis inside its holder, so it
// never reaches the language or the actions: the gap of the header always stands between them.
export const titleForCodeBlock =
  "flex min-w-0 items-center gap-2.5 font-mono text-code text-ink [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:text-muted-ink [&_svg:not([class*='size-'])]:size-4";

export const folderForCodeBlock = "min-w-0 truncate text-muted-ink";

// The holder of the folder and the name, which the title narrows to the room it has.
export const holderForCodeBlock = "flex min-w-0";

// The name keeps its whole width while the folder gives way, and never more than its holder.
export const nameForCodeBlock = "max-w-full shrink-0 truncate";

// The language, quiet, at the end of the header, before the actions.
export const languageForCodeBlock =
  "ms-auto shrink-0 font-mono text-small text-muted-ink";

// What a run came to, in the header: the mark of its status and a word, in the ink of the
// status, so the status never rests on color alone.
export const resultForCodeBlock =
  "ms-auto flex shrink-0 items-center gap-1.5 text-small font-semi-bold group-data-[status=error]/code-block:text-error-ink group-data-[status=success]/code-block:text-success-ink [&_svg]:size-4 [&_svg]:shrink-0";

// The actions: at the end of the header, or, with no header, over the corner of the code, where
// they show under the pointer or with the focus inside, and always on a touch screen. In the
// small size they stand 6 pixels in, so the press of the button, 44 pixels tall, fits the block.
export const actionsForCodeBlock =
  "ms-auto flex shrink-0 [[data-slot=code-block-language]~&]:ms-0 [[data-slot=code-block-result]~&]:ms-0 items-center gap-1 [[data-slot=code-block]>&]:absolute [[data-slot=code-block]>&]:end-2 [[data-slot=code-block]>&]:top-2 [[data-slot=code-block]>&]:group-data-[size=small]/code-block:end-1.5 [[data-slot=code-block]>&]:group-data-[size=small]/code-block:top-1.5 [[data-slot=code-block]>&]:z-10 [[data-slot=code-block]>&]:opacity-0 [[data-slot=code-block]>&]:transition-opacity [[data-slot=code-block]>&]:duration-motion [[data-slot=code-block]>&]:group-focus-within/code-block:opacity-100 [[data-slot=code-block]>&]:group-hover/code-block:opacity-100 [[data-slot=code-block]>&]:pointer-coarse:opacity-100 [[data-slot=code-block]>&]:*:[button]:bg-ground";

// The code: it scrolls sideways when a line is longer than the block, or wraps when it is told
// to. It takes the keyboard's focus, so a person can scroll it, and the root draws the outline.
export const contentForCodeBlock =
  "min-h-0 min-w-0 overflow-auto p-4 text-start font-mono outline-none group-data-[size=small]/code-block:px-3 group-data-[size=small]/code-block:py-3 data-wrap:wrap-break-word data-wrap:whitespace-pre-wrap";

// The lines in a grid: with numbers, a column for them and a column for the code.
export const codeForCodeBlock =
  "grid min-h-lh min-w-max content-start in-data-numbered:grid-cols-[auto_minmax(0,2fr)] in-data-wrap:min-w-0";

// A line across the whole block, with its number before it when the block counts its lines. A
// line that was added, taken away or picked out takes a wash of the ink of its meaning, with a
// sign in the room before it, so it never says it by its color alone.
export const lineVariantsForCodeBlock = cva(
  "relative -mx-4 block min-h-lh px-4 group-data-[size=small]/code-block:-mx-3 group-data-[size=small]/code-block:px-3 before:min-w-6 before:text-end before:text-muted-ink after:absolute after:start-1 after:top-0 after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-4 in-data-numbered:[counter-increment:line] in-data-numbered:before:select-none in-data-numbered:before:content-[counter(line)]",
  {
    variants: {
      variant: {
        default: "",
        added:
          "bg-success-ink/quiet after:text-success-ink after:content-['+']",
        removed: "bg-error-ink/quiet after:text-error-ink after:content-['−']",
        highlighted: "bg-note-ink/quiet",
        // A command, after the prompt of a terminal.
        command: "",
        // A line of output that failed or passed: the ink of its status over its wash, with
        // its mark before it. Every piece of the line takes the ink, whatever its role.
        error:
          "bg-error-ink/quiet text-error-ink **:text-error-ink [&_svg]:me-2 [&_svg]:inline-block [&_svg]:size-4 [&_svg]:align-middle",
        success:
          "bg-success-ink/quiet text-success-ink **:text-success-ink [&_svg]:me-2 [&_svg]:inline-block [&_svg]:size-4 [&_svg]:align-middle",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

// The prompt of a terminal before a command, quiet. A selection never takes it, and a screen
// reader skips it, so a command copies and reads as it is typed.
export const promptForCodeBlock = "text-muted-ink select-none";

// The footer: a short note under the code, over a hairline.
export const footerForCodeBlock =
  "flex min-w-0 shrink-0 items-center gap-3 border-t border-line px-4 py-2.5 text-small text-muted-ink group-data-[size=small]/code-block:px-3";
