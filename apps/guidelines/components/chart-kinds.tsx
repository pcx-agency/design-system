import { chartKinds } from "./chart-data";
import { HoursChart } from "./chart-hours";
import { inWords } from "./opening-facts";
import { Row } from "./row";
import { Section } from "./section";

// Each kind of chart on a row of its own, as wide as the column, drawn from the same eight
// weeks, so a reader compares the kinds and nothing else. The name, the words and the code of
// the kind follow under it, as the rows of the series do.
export const ChartKinds = function ChartKinds() {
  return (
    <Section
      id="kinds"
      title="Kinds"
      text={`${inWords(chartKinds.length)} kinds, each drawn from the same eight weeks of hours. Each one suits another reading of the numbers.`}>
      <ul className="dash-between">
        {chartKinds.map((kind) => (
          <Row
            key={kind.key}
            width="full"
            name={kind.name}
            description={kind.description}
            code={kind.code}>
            <HoursChart
              kind={kind.key}
              className="aspect-auto h-60 max-phone:h-48"
              firstSize={{ width: 864, height: 240 }}
            />
          </Row>
        ))}
      </ul>
    </Section>
  );
};
