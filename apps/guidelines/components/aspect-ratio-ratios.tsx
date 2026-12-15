import { ratioKinds, ratioNumbers, ratioShares } from "./aspect-ratio-data";
import { RatioPicture } from "./aspect-ratio-specimen";
import { Row } from "./row";
import { Section } from "./section";

// The four ratios. First as shapes: one row of pictures, each with a share of the row that
// matches its ratio, so all four come out at one height and the width alone shows the ratio.
// The row is a picture of the list under it, so a screen reader passes it by, and the numbers on
// the pictures show only where the narrowest picture has room for them. Then the list: the
// numbers of each ratio in thick digits, its name, what it suits and its code.
export const AspectRatioRatios = function AspectRatioRatios() {
  return (
    <Section
      id="ratios"
      title="Ratios"
      text="A ratio is a width by a height, written as one number. The four pictures stand at one height, so each one shows its ratio by its width.">
      <div
        className="flex items-end gap-4 pb-10 max-phone:gap-2"
        aria-hidden="true">
        {ratioKinds.map((kind) => (
          <div key={kind.key} className={`min-w-0 ${ratioShares[kind.key]}`}>
            <RatioPicture kind={kind.key} color="deep-tech-purple">
              <span className="text-heading numeral max-phone:hidden">
                {ratioNumbers(kind.key)}
              </span>
            </RatioPicture>
          </div>
        ))}
      </div>
      <ul className="dash-between">
        {ratioKinds.map((kind) => (
          <Row
            key={kind.key}
            width="medium"
            name={kind.name}
            description={kind.description}
            code={kind.code}>
            <span className="text-title numeral text-ink">
              {ratioNumbers(kind.key)}
            </span>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
