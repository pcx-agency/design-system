import { color } from "@pcx.agency/design-system/color";
import type { CSSProperties } from "react";

import { Logo } from "./logo";
import { Section } from "./section";

const { neutral, steps } = color;

// The name of an ink, from the variable of its token: "Slate 50" for the lightest neutral.
const shadeName = function shadeName(ink: string) {
  const [, step = ""] = /-(\d+)\)$/.exec(ink) ?? [];
  return `${neutral.name} ${step}`;
};

// The ground of each theme: the darkest neutral, then the lightest.
const neutrals = [steps.at(-1), steps[0]].flatMap((step) =>
  neutral.shades
    .filter((shade) => shade.step === step)
    .map((shade) => ({
      key: `${neutral.key}-${shade.step}`,
      name: `${neutral.name} ${shade.step}`,
      field: shade.css,
      ink: shade.ink,
    })),
);

// Each brand color, at the shade that carries its fixed code.
const colors = color.brands.flatMap((brand) =>
  brand.shades
    .filter((shade) => shade.isAnchor)
    .map((shade) => ({
      key: brand.key,
      name: brand.name,
      field: shade.css,
      ink: shade.ink,
    })),
);

// Every ground of the brand. The mark stands on each in one flat color: the ink the color data
// gives that ground.
export const grounds = [...neutrals, ...colors];

// The one mark on every ground of the brand, each a flat field from edge to edge.
export const LogoGrounds = function LogoGrounds() {
  return (
    <Section
      id="grounds"
      title="Grounds"
      text="The mark stands on every ground of the brand, in one flat color: the ink of that ground."
      isFlush>
      <ul className="grid grow grid-cols-2 gap-px bg-line max-phone:grid-cols-1">
        {grounds.map((ground) => (
          <li
            key={ground.key}
            style={
              {
                "--logo-ground": ground.field,
                "--logo-ink": ground.ink,
              } as CSSProperties
            }
            className="relative grid aspect-8/5 place-items-center bg-(--logo-ground) text-(--logo-ink)">
            <Logo className="h-28 max-laptop:h-24 max-narrow:h-16 max-phone:h-24" />
            <p className="absolute inset-x-0 bottom-0 flex justify-between gap-4 px-6 pb-5 label text-(--logo-ink) max-narrow:px-4 max-narrow:pb-3.5">
              <span>{ground.name}</span>
              <span>Mark in {shadeName(ground.ink)}</span>
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
};
