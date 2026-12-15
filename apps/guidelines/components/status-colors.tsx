import { color } from "@pcx.agency/design-system/color";
import { Badge } from "@pcx.agency/design-system/components/badge";

import { ContrastTile } from "./contrast-tile";
import { Section } from "./section";

// The four statuses, each as its name on a field of its own ink at 10 percent, which is the
// hardest ground its letters meet. The level is computed from the tokens for each theme, and
// the badge beside the role shows the one of the theme in view.
export const StatusColors = function StatusColors() {
  return (
    <Section
      id="status-colors"
      title="Status colors"
      text="An error, a warning, a success and a note each take one brand color, in every part. A status never leans on color alone: it carries a mark and words too.">
      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 max-phone:grid-cols-1 max-phone:gap-y-6">
        {color.statuses.map((status) => (
          // A column, so the code name stands at the foot of its cell: the names of one row sit on
          // one line, however many lines the use above them takes.
          <li key={status.key} className="flex flex-col">
            <ContrastTile
              aspect="5/2"
              className={`${status.utilities.wash} ${status.utilities.ink}`}>
              {status.name}
            </ContrastTile>
            <p className="mt-3.5 text-reading text-pretty text-muted-ink">
              <strong className="block font-semi-bold text-ink">
                {status.color.name}
              </strong>
              {status.use}
            </p>
            <p className="mt-auto flex flex-wrap items-center gap-3 pt-2">
              <code className="code text-muted-ink">{status.role}</code>
              <Badge variant="outline" color="ink">
                <span className="light:hidden">{status.levels.dark}</span>
                <span className="dark:hidden">{status.levels.light}</span>
              </Badge>
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-10 dash-top pt-4 text-reading text-pretty text-muted-ink">
        <strong className="font-semi-bold text-ink">
          The field behind a status is its ink at 10 percent, in every theme.
        </strong>{" "}
        Each level is measured on that field. In the light theme, the ink of
        Innovation Yellow is a deep amber, so a warning reads amber on beige.
      </p>
    </Section>
  );
};
