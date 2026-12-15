import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@pcx.agency/design-system/components/progress";

import { CopyButton } from "./copy-button";
import { inWords } from "./opening-facts";
import { progressColors, shownValue } from "./progress-data";
import { Section } from "./section";

// Every color of the progress, one row for each, in two columns: the progress, with the name of
// the color and its value above the track, and the code. The code keeps a fixed width, so all
// seven tracks are as wide as each other and start and end on one line. The indicator stands
// out against the quiet empty part, and the value says in words how far each bar has come too.
export const ProgressColors = function ProgressColors() {
  return (
    <Section
      id="colors"
      title="Colors"
      text={`${inWords(progressColors.length)} colors, the colors of the Button. The indicator takes the ink of the color, the empty part is a quiet line, and the value stands above in words.`}
      isFlush>
      <ul className="flex grow flex-col" aria-label="Colors">
        {progressColors.map((entry) => (
          <li
            key={entry.key}
            className={`grid grow grid-cols-[minmax(0,1fr)_14rem] items-center gap-x-8 gap-y-3 border-line px-frame-padding py-4 not-first:border-t max-narrow:grid-cols-1 max-narrow:py-5 ${entry.field ?? ""}`}>
            <Progress color={entry.key} value={shownValue}>
              <ProgressLabel className={entry.onField}>
                {entry.name}
              </ProgressLabel>
              <ProgressValue className={entry.onField} />
            </Progress>
            <div
              className={`flex justify-end max-narrow:-ml-2 max-narrow:justify-start ${entry.onField ?? ""}`}>
              <CopyButton code={`color="${entry.key}"`} align="right" />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
};
