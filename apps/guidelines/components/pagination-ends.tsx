import { countForPagination } from "./pagination-data";
import { Run } from "./pagination-run";
import { Row } from "./row";
import { Section } from "./section";

const ends = [
  {
    name: "First page",
    description:
      "There is no page before the first, so previous has no address and is disabled.",
    page: 1,
  },
  {
    name: "Last page",
    description:
      "There is no page after the last, so next has no address and is disabled.",
    page: countForPagination,
  },
];

// The first page and the last page. On the first page there is no page before, so previous has
// no address and is disabled, and the same holds for next on the last page. A run with both words
// is about 450 pixels wide, which a column beside the words could not hold, so each run stands
// in the middle of a row of its own, above its words.
export const PaginationEnds = function PaginationEnds() {
  return (
    <Section
      id="ends"
      title="Ends"
      text="At either end the link that would lead nowhere is disabled: half as strong, with no focus and no press.">
      <ul className="dash-between">
        {ends.map((end) => (
          <Row
            key={end.name}
            width="full"
            name={end.name}
            description={end.description}>
            <Run
              page={end.page}
              label={`${end.name} of the project list`}
              className="justify-center"
            />
          </Row>
        ))}
      </ul>
    </Section>
  );
};
