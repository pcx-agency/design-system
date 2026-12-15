// Every value a class of the website types in square brackets, held as the package holds its
// own in its test of the parts: a length, a number or a calculation that no utility of the theme
// holds. Each stands here under the reason no utility fits it, by file. A size of text stands
// apart, in sizesTyped of looks.test.ts.
export const valuesApart: readonly {
  reason: string;
  values: Readonly<Record<string, readonly string[]>>;
}[] = [
  {
    reason:
      "Columns in shares of the row, a column sized to what it holds, or a column of a fixed width beside them: no utility of Tailwind names that set of columns.",
    values: {
      "components/accessibility-figures.tsx": [
        "grid-cols-[minmax(0,2fr)_auto]",
        "grid-cols-[minmax(0,10rem)_auto_minmax(0,2fr)_auto]",
        "grid-cols-[auto_minmax(0,2fr)_auto]",
      ],
      "components/accessibility-notes.tsx": [
        "grid-cols-[minmax(0,4fr)_minmax(0,6fr)]",
        "grid-cols-[88px_minmax(0,2fr)]",
      ],
      "components/brand-core-origin.tsx": ["grid-cols-[4fr_6fr]"],
      "components/cinematic-parts.tsx": [
        "grid-cols-[minmax(0,6fr)_minmax(0,4fr)]",
        "grid-cols-[auto_minmax(0,1fr)]",
        "grid-cols-[minmax(0,2fr)_minmax(0,5fr)]",
      ],
      "components/claude-code-figures.tsx": [
        "grid-cols-[minmax(0,4fr)_minmax(0,2fr)]",
        "grid-cols-[minmax(0,6fr)_minmax(0,2fr)]",
      ],
      "components/collapsible-in-use.tsx": [
        "grid-cols-[minmax(0,1fr)_minmax(0,24rem)]",
      ],
      "components/collapsible-list.tsx": [
        "grid-cols-[minmax(0,1fr)_8rem_6rem]",
        "grid-cols-[minmax(0,1fr)_auto]",
      ],
      "components/color-rows.tsx": [
        "grid-cols-[repeat(2,auto)]",
        "grid-cols-[repeat(3,auto)]",
        "grid-cols-[repeat(4,auto)]",
        "grid-cols-[repeat(5,auto)]",
        "grid-cols-[88px_minmax(0,1fr)]",
      ],
      "components/contributing-figures.tsx": [
        "grid-cols-[16px_minmax(0,2fr)_minmax(0,5fr)_auto_minmax(56px,auto)]",
        "grid-cols-[16px_minmax(0,2fr)_auto]",
      ],
      "components/devices-underline.tsx": [
        "grid-cols-[minmax(0,6fr)_minmax(0,4fr)]",
      ],
      "components/dialog-widths.tsx": [
        "grid-cols-[minmax(0,1fr)_auto]",
        "grid-cols-[minmax(0,1fr)_minmax(0,1fr)_6rem]",
      ],
      "components/field-anatomy.tsx": ["grid-cols-[minmax(0,20rem)_auto]"],
      "components/files-brand.tsx": [
        "grid-cols-[630fr_1200fr]",
        "grid-cols-[54fr_32fr]",
        "grid-cols-[20fr_18fr]",
      ],
      "components/files-opening.tsx": ["grid-cols-[630fr_1200fr]"],
      "components/illustration-platform.tsx": ["grid-cols-[6fr_4fr]"],
      "components/illustration-recipe.tsx": ["grid-cols-[6fr_4fr]"],
      "components/input-in-use.tsx": [
        "grid-cols-[minmax(0,1fr)_minmax(0,22rem)]",
      ],
      "components/line-colors.tsx": ["grid-cols-[176px_minmax(0,1fr)]"],
      "components/migration-figures.tsx": [
        "grid-cols-[minmax(0,6fr)_minmax(0,4fr)]",
      ],
      "components/multi-line-input-grows.tsx": [
        "grid-cols-[minmax(0,1fr)_auto]",
      ],
      "components/note-blocks.tsx": [
        "grid-cols-[minmax(0,2fr)_minmax(0,5fr)]",
        "grid-cols-[24px_minmax(0,2fr)]",
      ],
      "components/one-time-code-in-use.tsx": ["grid-cols-[minmax(0,1fr)_auto]"],
      "components/page-steps.tsx": [
        "grid-cols-[minmax(264px,2fr)_minmax(0,6fr)]",
      ],
      "components/part-row.tsx": ["grid-cols-[136px_minmax(0,2fr)]"],
      "components/parts-list.tsx": [
        "grid-cols-[minmax(264px,2fr)_minmax(0,6fr)]",
      ],
      "components/progress-colors.tsx": ["grid-cols-[minmax(0,1fr)_14rem]"],
      "components/review-rows.tsx": ["grid-cols-[minmax(0,2fr)_auto]"],
      "components/row.tsx": [
        "grid-cols-[72px_minmax(0,1fr)_auto]",
        "grid-cols-[96px_minmax(0,1fr)_auto]",
        "grid-cols-[144px_minmax(0,1fr)_auto]",
        "grid-cols-[minmax(0,18rem)_minmax(0,1fr)_auto]",
        "grid-cols-[minmax(0,20rem)_minmax(0,1fr)_auto]",
        "grid-cols-[minmax(0,24rem)_minmax(0,1fr)_auto]",
        "grid-cols-[minmax(0,25rem)_minmax(0,1fr)_auto]",
        "grid-cols-[minmax(0,1fr)_auto]",
        "grid-cols-[64px_minmax(0,1fr)]",
      ],
      "components/section.tsx": ["grid-cols-[minmax(264px,2fr)_minmax(0,6fr)]"],
      "components/shade-scales.tsx": [
        "grid-cols-[176px_minmax(0,1fr)]",
        "grid-cols-[136px_minmax(0,1fr)]",
      ],
      "components/slider-colors.tsx": ["grid-cols-[88px_minmax(0,1fr)_14rem]"],
      "components/slider-in-use.tsx": ["grid-cols-[minmax(0,1fr)_auto]"],
      "components/steps-on-line.tsx": ["grid-cols-[24px_minmax(0,2fr)]"],
      "components/table-states.tsx": [
        "grid-cols-[minmax(0,10rem)_minmax(0,1fr)_auto]",
      ],
      "components/toast-in-use.tsx": [
        "grid-cols-[minmax(0,1fr)_minmax(0,22rem)]",
      ],
      "components/toggle-group-looks.tsx": [
        "grid-cols-[16rem]",
        "grid-cols-[16rem_112px]",
      ],
      "components/type-in-use.tsx": ["grid-cols-[minmax(0,1fr)_200px]"],
      "components/type-marker.tsx": ["grid-cols-[minmax(0,2fr)_200px]"],
      "components/usage-ratio.tsx": ["grid-cols-[12px_minmax(0,1fr)_72px]"],
    },
  },
  {
    reason:
      "A measure in em, so the length of the line follows the size of its own type.",
    values: {
      "app/not-found.tsx": ["max-w-[30em]"],
      "components/brand-core-about.tsx": ["max-w-[28em]"],
      "components/brand-core-architecture.tsx": ["max-w-[20em]"],
      "components/brand-core-origin.tsx": [
        "max-w-[26em]",
        "max-w-[10em]",
        "max-w-[28em]",
        "max-w-[24em]",
        "max-w-[16em]",
      ],
      "components/brand-core-positioning.tsx": ["max-w-[26em]"],
      "components/brand-core-principles.tsx": [
        "max-w-[18em]",
        "max-w-[8em]",
        "max-w-[24em]",
      ],
      "components/brand-core-values.tsx": ["max-w-[10em]", "max-w-[26em]"],
      "components/brand-core-voice.tsx": [
        "max-w-[14em]",
        "max-w-[34em]",
        "max-w-[26em]",
        "max-w-[20em]",
        "max-w-[22em]",
      ],
      "components/cinematic-color.tsx": ["max-w-[40em]", "max-w-[24em]"],
      "components/cinematic-figures.tsx": ["max-w-[30em]"],
      "components/cinematic-opening.tsx": ["max-w-[30em]"],
      "components/command-dialog.tsx": ["max-w-[26em]"],
      "components/files-card.tsx": ["max-w-[34em]"],
      "components/illustration-in-use.tsx": ["max-w-[26em]"],
      "components/logo-construction.tsx": ["max-w-[30em]"],
      "components/logo-meaning.tsx": ["max-w-[30em]"],
      "components/marker-forms.tsx": ["max-w-[22em]"],
      "components/marker-in-use.tsx": ["max-w-[34em]"],
      "components/note-blocks.tsx": ["max-w-[34em]"],
      "components/opening.tsx": ["max-w-[30em]"],
      "components/section.tsx": ["max-w-[34em]"],
      "components/stage-case.tsx": ["max-w-[36em]"],
      "components/type-in-use.tsx": ["max-w-[30em]", "max-w-[36em]"],
      "components/type-marker.tsx": ["max-w-[30em]"],
      "components/type-scale.tsx": ["max-w-[30em]"],
    },
  },
  {
    reason:
      "A share of the size of the large type it moves, in em, so it grows with that type: it sets the letters on the edge they look aligned to, or gives back the letter spacing after the last one.",
    values: {
      "app/not-found.tsx": ["-ml-[0.05em]"],
      "components/brand-core-origin.tsx": ["-ml-[0.04em]"],
      "components/brand-core-principles.tsx": ["-ml-[0.04em]"],
      "components/brand-core-values.tsx": ["-ml-[0.04em]"],
      "components/brand-core-voice.tsx": ["-ml-[0.04em]"],
      "components/cinematic-opening.tsx": ["-ml-[0.05em]"],
      "components/frame-widths.tsx": ["-mr-[0.02em]"],
      "components/layout-opening.tsx": ["pr-[0.06em]"],
      "components/opening.tsx": ["-ml-[0.05em]"],
      "components/type-stage.tsx": ["pr-[0.06em]"],
    },
  },
  {
    reason:
      "The room of a Marker around the words it marks, a share of their size in em, as the Marker keeps its own.",
    values: {
      "components/brand-core-positioning.tsx": ["px-[0.22em]", "py-[0.08em]"],
    },
  },
  {
    reason:
      "A line height of its own, as a share of the size of its type: no style of the type scale sets it.",
    values: {
      "components/brand-core-about.tsx": ["leading-[1.55]"],
      "components/brand-core-architecture.tsx": [
        "leading-[1.08]",
        "leading-[0.82]",
        "leading-[1.6]",
      ],
      "components/brand-core-origin.tsx": [
        "leading-[0.92]",
        "leading-[1.6]",
        "leading-[0.98]",
        "leading-[1.8]",
        "leading-[1.5]",
      ],
      "components/brand-core-positioning.tsx": ["leading-[1.75]"],
      "components/brand-core-principles.tsx": [
        "leading-[1.16]",
        "leading-[0.98]",
        "leading-[1.8]",
      ],
      "components/brand-core-values.tsx": ["leading-[0.96]", "leading-[1.8]"],
      "components/brand-core-voice.tsx": [
        "leading-[1.5]",
        "leading-[1.45]",
        "leading-[1.16]",
        "leading-[1.55]",
        "leading-[1.12]",
        "leading-[0.82]",
        "leading-[0.92]",
        "leading-[1.6]",
      ],
      "components/marker-forms.tsx": ["leading-[1.8]"],
      "components/marker-in-use.tsx": ["leading-[1.8]"],
      "components/type-marker.tsx": ["leading-[1.8]"],
    },
  },
  {
    reason:
      "A letter spacing of its own, in em: no style of the type scale sets it.",
    values: {
      "components/brand-colors.tsx": ["tracking-[-0.02em]"],
      "components/brand-core-about.tsx": ["tracking-[-0.04em]"],
      "components/brand-core-architecture.tsx": [
        "tracking-[-0.045em]",
        "tracking-[-0.02em]",
      ],
      "components/brand-core-origin.tsx": [
        "tracking-[-0.055em]",
        "tracking-[-0.05em]",
        "tracking-[-0.04em]",
      ],
      "components/brand-core-positioning.tsx": ["tracking-[-0.04em]"],
      "components/brand-core-principles.tsx": ["tracking-[-0.05em]"],
      "components/brand-core-values.tsx": ["tracking-[-0.05em]"],
      "components/brand-core-voice.tsx": [
        "tracking-[-0.05em]",
        "tracking-[-0.035em]",
        "tracking-[-0.02em]",
        "tracking-[-0.06em]",
        "tracking-[-0.055em]",
      ],
      "components/contrast-tile.tsx": ["tracking-[-0.04em]"],
      "components/layout-opening.tsx": ["tracking-[-0.06em]"],
      "components/marker-forms.tsx": ["tracking-[-0.05em]"],
      "components/shade-scales.tsx": ["tracking-[0.02em]"],
      "components/type-marker.tsx": ["tracking-[-0.05em]"],
      "components/type-weights.tsx": ["tracking-[-0.06em]"],
    },
  },
  {
    reason:
      "A height of a number of lines of its own text, in lh, so it follows that text.",
    values: {
      "components/color-rows.tsx": [
        "min-h-[3lh]",
        "min-h-[2lh]",
        "min-h-[4lh]",
      ],
      "components/frame-widths.tsx": ["min-h-[5lh]"],
      "components/review-rows.tsx": ["h-[2lh]"],
      "components/type-scale.tsx": ["min-h-[3lh]"],
    },
  },
  {
    reason:
      "A place or a width as a share of the drawing or the table it stands in.",
    values: {
      "components/cinematic-color.tsx": ["w-[34%]"],
      "components/device-cells.tsx": [
        "top-[30%]",
        "top-[70%]",
        "left-[22%]",
        "left-[78%]",
        "left-[64%]",
        "top-[60%]",
        "left-[36%]",
        "left-[72%]",
      ],
      "components/line-colors.tsx": ["top-[38%]", "top-[70%]", "left-[68%]"],
    },
  },
  {
    reason:
      "The width of its own box at which the figure changes its layout: no container size of Tailwind is that width.",
    values: {
      "components/color-rows.tsx": ["@max-[440px]:"],
      "components/drawer-held.tsx": ["@max-[20rem]:", "@max-[30rem]:"],
      "components/files-download.tsx": [
        "@max-[150px]:",
        "@max-[240px]:",
        "@min-[150px]:",
        "@min-[240px]:",
      ],
    },
  },
  {
    reason: "The width the drawing is made at, and never wider than its box.",
    values: {
      "components/brand-core-highlighters.tsx": ["w-[min(100%,620px)]"],
      "components/devices-figure.tsx": ["w-[min(100%,360px)]"],
      "components/illustration-opening.tsx": ["w-[min(100%,600px)]"],
      "components/layout-opening.tsx": [
        "w-[min(100%,304px)]",
        "w-[min(100%,224px)]",
      ],
      "components/logo-opening.tsx": [
        "w-[min(100%,600px)]",
        "w-[min(100%,420px)]",
      ],
      "components/logo.tsx": ["w-[min(100%,480px)]", "w-[min(100%,380px)]"],
      "components/type-figure.tsx": [
        "w-[min(100%,400px)]",
        "w-[min(100%,440px)]",
      ],
    },
  },
  {
    reason:
      "A guide line that runs past the window on both sides, so it reads as endless.",
    values: {
      "components/measure-edge.tsx": ["-top-[100vh]", "-bottom-[100vh]"],
      "components/type-figure.tsx": [
        "-right-[100vw]",
        "-left-[100vw]",
        "-top-[100vh]",
        "-bottom-[100vh]",
      ],
    },
  },
  {
    reason: "The zoom the figure shows, as a reader sets it in the browser.",
    values: {
      "components/accessibility-figures.tsx": [
        "[zoom:1.5]",
        "[zoom:1]",
        "[zoom:2]",
      ],
      "components/components-figure.tsx": [
        "[zoom:1.25]",
        "[zoom:1.5]",
        "[zoom:2.5]",
        "[zoom:2]",
        "[zoom:2.25]",
      ],
    },
  },
  {
    reason:
      "The share of each frame in the row, its width at one height, so every frame of the row stands at the same height and its width alone shows its ratio.",
    values: {
      "components/aspect-ratio-data.ts": [
        "flex-[128]",
        "flex-[96]",
        "flex-[72]",
        "flex-[54]",
      ],
    },
  },
  {
    reason:
      "The field of a pair is wider than tall, at a ratio no utility of Tailwind names.",
    values: {
      "components/contrast-tile.tsx": ["aspect-[5/4]", "aspect-[5/2]"],
    },
  },
  {
    reason:
      "A measure made from the box, from the variables of the frame or from steps of space added together: no single step of space holds it.",
    values: {
      "components/brand-core-architecture.tsx": [
        "right-[calc(100%/6)]",
        "left-[calc(100%/6)]",
      ],
      "components/carousel-vertical.tsx": [
        "h-[calc(56.25cqi+--spacing(11))]",
        "h-[calc(56.25cqi+--spacing(18))]",
      ],
      "components/drawer-in-use.tsx": ["w-[calc(100%+2.5rem)]"],
      "components/parts-list.tsx": [
        "pr-[calc(var(--frame-padding)+12px+16px)]",
      ],
      "components/section.tsx": ["top-[calc(var(--frame-bar)+40px)]"],
      "components/top-bar.tsx": [
        "px-[calc(var(--frame-margin)+var(--frame-padding))]",
      ],
    },
  },
  {
    reason: "A dash or a delay made from the variables of the drawing.",
    values: {
      "components/devices-figure.tsx": [
        "[stroke-dasharray:calc(var(--line-dash)/2)]",
      ],
      "components/logo-lines.ts": [
        "[stroke-dasharray:calc(var(--line-dash)/2)]",
        "[animation-delay:calc(var(--turn)*2000ms)]",
      ],
    },
  },
  {
    reason:
      "The placement of the logo drawn at two and a half times its size, so its margin and its room can be read.",
    values: {
      "components/logo-placement.tsx": [
        "w-[calc(var(--frame-margin)*2.5)]",
        "pl-[calc((var(--frame-margin)+var(--frame-padding))*2.5)]",
        "left-[calc((var(--frame-margin)+var(--frame-padding))*2.5)]",
        "h-[calc(var(--frame-bar)*2.5)]",
        "top-[calc(var(--frame-bar)*2.5)]",
        "scale-[2.5]",
      ],
    },
  },
  {
    reason:
      "The line of the construction of the logo, one and a half pixels at every size, since the stroke doesn't scale with the drawing.",
    values: {
      "components/logo.tsx": ["stroke-[1.5px]"],
    },
  },
  {
    reason:
      "The panel of the top bar: the ground at 82 percent with a blur of 14 pixels, the field the package's layer gives a glass panel.",
    values: {
      "components/top-bar.tsx": ["backdrop-blur-[14px]"],
    },
  },
];
