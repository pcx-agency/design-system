import { chartMeasures as measures } from "@pcx-agency/design-system/measures/chart";

import { chartColors } from "./chart-data";
import { inWords } from "./opening-facts";
import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// The measures come from the data beside the part, so a size is never typed twice. Only rules
// the chart already follows. The owner sets the rules.
export const ChartRules = function ChartRules() {
  const { line, point, dash, wash, mark, contrast } = measures;
  const rules = [
    "The chart is drawn by Recharts 3.8.0, and the part is the one file that names the package. The caller takes every piece from the part, never from Recharts.",
    "The numbers of a chart also stand in the page, as words or as a table. The drawing is never the only place a person can read them.",
    `Each series names one of the ${inWords(chartColors.length).toLowerCase()} colors in the \`config\`. The box sets one variable for each series with a React style, and the token of the color follows the theme.`,
    `A series draws with the ink of its color, which reaches ${inWords(contrast).toLowerCase()} to one against the ground in both themes. The inks that stay dark or light in both themes stand on a field of their own.`,
    `Bars have square corners. A line is ${line} pixels wide with round ends, its points are rings of ${point} pixels, and an area has a wash of ${wash} percent under its line.`,
    "The grid is dashed hairlines in the quiet line, across only. The ticks are in the muted ink, in tabular figures, and there is no axis line and no tick mark.",
    `A series is never said by color alone: the legend names every series beside a square of ${mark} pixels, and a second line is dashed in steps of ${dash} pixels, with an open square.`,
    "Nothing moves. The bars, the lines and the hint stand still, with reduced motion or without, and the hint jumps from place to place.",
    "Tab brings the focus to the drawing, and the hint shows the first place. The left and right arrow keys walk the places, Enter shows or hides the hint, and Escape hides it.",
    "The drawing has a name and a summary of one sentence for a screen reader. The hint is a polite status, so the values of each place the keyboard reaches are heard.",
  ];

  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the chart already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
