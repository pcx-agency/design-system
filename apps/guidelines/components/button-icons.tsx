import { Button } from "@pcx.agency/design-system/components/button";

import { ExampleIconArrowRight, ExampleIconPlus } from "./example-icons";
import { IconForms } from "./icon-forms";
import type { IconForm } from "./icon-forms";

// The icons only decorate here, so assistive technology skips them. The button with only an
// icon carries a name of its own. An icon beside text says where it stands, so the button
// takes one unit of space off the padding on that side.
const forms: readonly IconForm[] = [
  {
    key: "first",
    name: "Icon first",
    description:
      "The icon stands before the text, with less padding on its side.",
    specimen: (
      <Button>
        <ExampleIconPlus data-icon="inline-start" />
        New project
      </Button>
    ),
  },
  {
    key: "last",
    name: "Icon last",
    description:
      "The icon follows the text and points on to what comes next. The padding on its side is smaller.",
    specimen: (
      <Button>
        See the work
        <ExampleIconArrowRight data-icon="inline-end" />
      </Button>
    ),
  },
  {
    key: "only",
    name: "Icon only",
    description:
      "A square button, from the icon sizes. It carries a name for assistive technology.",
    specimen: (
      <Button size="icon" aria-label="Add">
        <ExampleIconPlus />
      </Button>
    ),
  },
];

// The button with an icon, one cell for each form.
export const ButtonIcons = function ButtonIcons() {
  return (
    <IconForms
      text="An icon stands beside the text, or alone in a square button. It grows with the size of its button."
      forms={forms}
    />
  );
};
