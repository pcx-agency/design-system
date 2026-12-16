import {
  chooseFamily,
  families,
  namesForFields,
  stepsFor,
} from "@pcx.agency/design-system/cinematic";
import type {
  Family,
  NameForField,
  ScenePart,
} from "@pcx.agency/design-system/cinematic";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeading,
  TableRow,
} from "@pcx.agency/design-system/components/table";
import { Fragment } from "react";

import {
  familyFields,
  fieldsFamily,
  meaningsForFields,
  picturesForFamilies,
  picturesForFields,
  titleOf,
} from "./cinematic-data";
import { ShotsInRows } from "./cinematic-figures";
import { CinematicImage } from "./cinematic-image";
import { WidePart, WideSection } from "./section";

// The colors of a scene, large. The four brand colors stand side by side in one row, like a band
// of posters, each on its bright field; Slate stands apart as the neutral; the three fields of
// one family share the next row. The variables they take close the section, in one table.

const brands = families.filter((family) => family.brand !== undefined);
const slate = chooseFamily("slate");
const blue = chooseFamily(fieldsFamily);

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

// The steps a scene takes, in one table, under the words that say how a step is named in code.
const Variables = function Variables() {
  return (
    <WidePart
      title="Variables"
      text={
        <Fragment>
          Each number is a step of the scale of its family, and its variable is{" "}
          <code className="font-mono text-small whitespace-nowrap text-ink [font-variant-ligatures:none]">
            --color-&lt;family&gt;-&lt;step&gt;
          </code>
          , such as{" "}
          <code className="font-mono text-small whitespace-nowrap text-ink [font-variant-ligatures:none]">
            --color-electric-blue-{stepsFor(blue, "bright").field}
          </code>{" "}
          for the bright field of Electric Blue.
        </Fragment>
      }>
      <Table
        label="The steps of each scene"
        className="mt-8 tablet:table-fixed">
        <TableHeader>
          <TableRow>
            <TableHeading scope="col" className="tablet:w-[34%]">
              Scene
            </TableHeading>
            {columns.map((column) => (
              <TableHeading key={column.part} scope="col" isNumber>
                {column.name}
              </TableHeading>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {scenes.map(({ family, field }) => {
            const steps = stepsFor(family, field);
            return (
              <TableRow key={`${family.name}-${field}`}>
                <TableHeading scope="row">
                  {titleOf(family.name)}
                  <span className="block label">{titleOf(field)} field</span>
                </TableHeading>
                {columns.map((column) => (
                  <TableCell
                    key={column.part}
                    className="text-right font-mono tabular-nums">
                    {steps[column.part]}
                  </TableCell>
                ))}
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </WidePart>
  );
};

export const CinematicColor = function CinematicColor() {
  return (
    <WideSection id="color" title="Color">
      <ShotsInRows
        columns="four"
        isNameLarge
        figures={brands.map((family) => ({
          key: family.name,
          shot: picturesForFamilies[family.name],
          name: titleOf(family.name),
        }))}
      />
      <div className="rule grid grid-cols-4 gap-px bg-line max-tablet:grid-cols-2">
        <figure className="row-span-2 grid grid-rows-subgrid gap-px">
          <CinematicImage
            shot={picturesForFamilies.slate}
            sizes="(max-width: 960px) 50vw, 34vw"
          />
          <figcaption className="bg-ground px-frame-padding pt-6 pb-8">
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
      <WidePart title="Fields" />
      <ShotsInRows
        columns="three"
        figures={namesForFields.map((field) => ({
          key: field,
          shot: picturesForFields[field],
          name: titleOf(field),
          text: meaningsForFields[field],
        }))}
      />
      <Variables />
    </WideSection>
  );
};
