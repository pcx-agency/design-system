import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@pcx-agency/design-system/components/alert";

import { alertStatuses } from "./alert-data";
import { Row } from "./row";
import { Section } from "./section";

// The four statuses of an alert, each a live alert as wide as the column, with its name and its
// words under it. They stand in the page when it loads, so none is announced: the urgent
// section is where they are heard.
export const AlertStatuses = function AlertStatuses() {
  return (
    <Section
      id="statuses"
      title="Statuses"
      text="A status is set with the status prop. The shape, the sign in its tile and an unseen word carry it together, so it never leans on color alone.">
      <ul className="dash-between">
        {alertStatuses.map((status) => (
          <Row
            key={status.key}
            width="full"
            name={status.name}
            description={status.description}
            code={status.code}>
            <Alert status={status.key} className="w-full">
              <AlertTitle>{status.words.title}</AlertTitle>
              <AlertDescription>{status.words.text}</AlertDescription>
            </Alert>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
