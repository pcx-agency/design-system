import { color } from "@pcx.agency/design-system/color";

import { Section } from "./section";

// The four statuses, each as its name on a field of its own ink at 10 percent, which is the
// hardest ground its letters meet. The level is computed from the tokens for each theme, and
// the tag shows the one of the theme in view.
export const StatusColors = function StatusColors() {
  return (
    <Section
      id="status-colors"
      title="Status colors"
      text="An error, a warning, a success and a note each take one brand color, in every part. A status never leans on color alone: it carries an icon and words too.">
      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 max-phone:grid-cols-1 max-phone:gap-y-6">
        {color.statuses.map((status) => (
          // A column, so the code name stands at the foot of its cell: the names of one row sit on
          // one line, however many lines the use above them takes.
          <li key={status.key} className="flex flex-col">
            <div
              className={`font-semibold relative flex aspect-[5/2] items-end rounded-field px-[18px] py-3.5 text-[56px] leading-none tracking-[-0.04em] inner-ring max-tablet:text-[44px] max-phone:text-[40px] ${status.utilities.wash} ${status.utilities.ink}`}>
              {/* The tag sits one step of 16 pixels inside the corner of the field, so it takes
                  the nested corner. */}
              <span className="absolute top-4 right-4 rounded-field-in-4 border border-current/line px-2 py-0.5 text-label">
                <span className="light:hidden">{status.levels.dark}</span>
                <span className="dark:hidden">{status.levels.light}</span>
              </span>
              {status.name}
            </div>
            <p className="mt-3.5 text-body text-pretty text-muted-ink">
              <strong className="block font-semi-bold text-ink">
                {status.color.name}
              </strong>
              {status.use}
            </p>
            <p className="mt-auto pt-2 code text-muted-ink">{status.role}</p>
          </li>
        ))}
      </ul>
      <p className="mt-10 dash-top pt-4 text-body text-pretty text-muted-ink">
        <strong className="font-semi-bold text-ink">
          The field behind a status is its ink at 10 percent, in every theme.
        </strong>{" "}
        Each level is measured on that field. In the light theme, the ink of
        Innovation Yellow is a deep amber, so a warning reads amber on beige.
      </p>
    </Section>
  );
};
