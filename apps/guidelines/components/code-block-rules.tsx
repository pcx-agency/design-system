import { measuresForCodeBlock as measures } from "@pcx.agency/design-system/measures/code-block";

import { inWords } from "./opening-facts";
import { RuleList } from "./rule-list";
import { Section } from "./section";

// The rules of the code block, in words.
export const RulesForCodeBlock = function RulesForCodeBlock() {
  const { padding, small, header, line, numbers, wash, contrast, outcome } =
    measures;
  // The contrast holds a half, as in four and a half to one.
  const whole = Math.floor(contrast);
  const isHalf = contrast - whole === 0.5;
  const rules = [
    `A block has a hairline of ${inWords(line).toLowerCase()} pixel, the corner of a control and its own ground. It leaves ${padding} pixels of room around its code, and ${small.sides} at the sides and ${small.ends} above and below in the small size.`,
    `A header is ${header} pixels tall, over one hairline. It holds the mark of a file or of a terminal, the folder in a quiet ink before the name of the file, in the code family at the size of the code, then the language and the copy button. It never grows past one line: the folder gives way first.`,
    "With no header, the copy button stands over the corner of the code. It shows under the pointer or with the focus inside, and it is always there on a touch screen.",
    "Every block has a copy button: an icon button of the package, with a hint on the pointer and the press and the focus outline of every button. It is named by what the code is, as in Copy the import of the button. It turns to a check and the word Copied for a moment, or says Not copied, and a screen reader hears the same.",
    "In a terminal, a command stands after the prompt and its output under it, plain, as a terminal prints it. The copy button copies the commands alone.",
    "A run that failed or passed says so in its header, with the mark of its status and a word. The line that failed or passed takes the ink of its status, its mark and a flat wash. A status colors no hairline.",
    `The code takes the nine pieces of the code theme and no color of its own. Every piece reaches ${inWords(whole).toLowerCase() + (isHalf ? " and a half" : "")} to one on the ground, and on each wash, in both themes.`,
    "No piece is set in italics or in bold. The code reads in one weight, in the mono family.",
    `A line that was added or picked out takes a wash of ${wash} percent of its ink, with a sign before it for an added line, so it never says it by its color alone.`,
    `Line numbers stand in a column at least ${numbers.width} pixels wide, with ${numbers.gap} pixels after it, and a person who selects the code never selects them.`,
    "Code that is wider than the block scrolls sideways, and the code takes the focus so a keyboard can scroll it. A block that wraps never scrolls, and takes no focus.",
    "The code is highlighted on the server, so a page sends it in color and never sends the highlighter. A client component reads `useCodeHighlight`.",
    "The same pieces ship as `code-themes/dark` and `code-themes/light`, in the color theme format of VS Code, which Shiki reads too.",
    `The block has no gradient, no glow and no shadow. It is ${inWords(measures.parts).toLowerCase()} parts: ShadCN's block, header, title, actions, copy button, code, line and footer, and two of PCX's own, the language and the result of a run. Its copy button says how the copy went for ${outcome} milliseconds.`,
  ];

  return (
    <Section id="rules" title="Rules">
      <RuleList rules={rules} />
    </Section>
  );
};
