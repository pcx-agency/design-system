import {
  chooseFamily,
  families,
  namesForFields,
  stepsFor,
} from "@pcx-agency/design-system/cinematic";
import type {
  Family,
  NameForField,
  ScenePart,
} from "@pcx-agency/design-system/cinematic";

import {
  familyFields,
  fieldsFamily,
  meaningsForFields,
  picturesForFamilies,
  picturesForFields,
  titleOf,
} from "./cinematic-data";
import { CinematicStrip, ShotsInRows } from "./cinematic-figures";
import { CinematicImage } from "./cinematic-image";

// The colors of a scene, large. The four brand colors stand side by side in one row, like a band
// of posters, each on its bright field; Slate stands apart as the neutral; the three fields of
// one family share the next row. The variables they take close the section, in one table.

const brands = families.filter((family) => family.brand !== undefined);
const slate = chooseFamily("slate");
const blue = chooseFamily(fieldsFamily);

// The strip over each group, as over the groups of the templates.
const Group = function Group({ name, note }: { name: string; note: string }) {
  return (
    <div className="rule flex h-14 items-center justify-between gap-4 px-frame-padding">
      <h3 className="label text-ink">{name}</h3>
      <p className="label max-phone:hidden">{note}</p>
    </div>
  );
};

// The parts of a scene the table names, in the order of the package.
const columns: readonly { part: ScenePart; name: string }[] = [
  { part: "field", name: "Field" },
  { part: "band", name: "Second step" },
  { part: "shade", name: "Thrown shape" },
  { part: "line", name: "Line" },
];

// Each scene on the page that stands in a family of its own field.
const scenes: readonly { family: Family; field: NameForField }[] = [
  ...families.map((family) => ({
    family,
    field: familyFields[family.name],
  })),
  ...namesForFields
    .filter((field) => field !== familyFields[blue.name])
    .map((field) => ({ family: blue, field })),
];

const VariableTable = function VariableTable() {
  return (
    <div className="rule px-frame-padding pt-10 pb-12">
      <p className="max-w-[40em] text-body text-pretty text-muted-ink">
        Each number is a step of the scale of its family, and its variable is{" "}
        <code className="font-mono text-small text-ink [font-variant-ligatures:none]">
          --color-&lt;family&gt;-&lt;step&gt;
        </code>
        , such as{" "}
        <code className="font-mono text-small text-ink [font-variant-ligatures:none]">
          --color-electric-blue-{stepsFor(blue, "bright").field}
        </code>{" "}
        for the bright field of Electric Blue.
      </p>
      <table className="mt-8 w-full table-fixed border-collapse text-left">
        <thead>
          <tr className="border-b border-line">
            <th scope="col" className="w-[34%] py-3 pr-4 label font-normal">
              Scene
            </th>
            {columns.map((column) => (
              <th
                key={column.part}
                scope="col"
                className="py-3 pl-2 text-right label font-normal">
                {column.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="dash-between">
          {scenes.map(({ family, field }) => {
            const steps = stepsFor(family, field);
            return (
              <tr key={`${family.name}-${field}`}>
                <th
                  scope="row"
                  className="py-4 pr-4 text-sub-heading text-ink max-phone:text-small max-phone:font-semi-bold">
                  {titleOf(family.name)}
                  <span className="block label font-normal">
                    {titleOf(field)} field
                  </span>
                </th>
                {columns.map((column) => (
                  <td
                    key={column.part}
                    className="py-4 pl-2 text-right font-mono text-body text-ink tabular-nums max-phone:text-small">
                    {steps[column.part]}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export const CinematicColor = function CinematicColor() {
  return (
    <CinematicStrip id="color" title="Color" note="One family to a scene">
      <Group name="Brand colors" note="On the bright field" />
      <ShotsInRows
        columns="four"
        isNameLarge
        figures={brands.map((family) => ({
          key: family.name,
          shot: picturesForFamilies[family.name],
          name: titleOf(family.name),
        }))}
      />
      <Group name="Neutral" note="On the dark field" />
      <div className="rule grid grid-cols-4 gap-px bg-line max-tablet:grid-cols-2">
        <figure className="row-span-2 grid grid-rows-subgrid gap-px">
          <CinematicImage
            shot={picturesForFamilies.slate}
            sizes="(max-width: 960px) 50vw, 34vw"
          />
          <figcaption className="bg-ground px-frame-padding pt-6 pb-8 text-center">
            <span className="block text-title text-ink max-phone:text-heading">
              Slate
            </span>
          </figcaption>
        </figure>
        <div className="col-span-3 row-span-2 flex flex-col justify-center bg-ground px-frame-padding py-10 max-tablet:col-span-1">
          <p className="max-w-[24em] text-heading text-pretty text-ink max-phone:text-body">
            The neutral of the brand, and no brand color, so it has no bright
            field. A scene in Slate stands on its dark field, step{" "}
            {stepsFor(slate, "dark").field}.
          </p>
        </div>
      </div>
      <Group name="Fields" note={titleOf(fieldsFamily)} />
      <ShotsInRows
        columns="three"
        figures={namesForFields.map((field) => ({
          key: field,
          shot: picturesForFields[field],
          name: titleOf(field),
          text: meaningsForFields[field],
        }))}
      />
      <Group name="Variables" note="Steps of each family" />
      <VariableTable />
    </CinematicStrip>
  );
};
