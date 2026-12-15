import { Toggle } from "@pcx.agency/design-system/components/toggle";

import { ExampleIconBell, ExampleIconStar } from "./example-icons";
import { IconForms } from "./icon-forms";
import type { IconForm } from "./icon-forms";

// The icons only decorate here, so assistive technology skips them. The toggle with only an
// icon carries a name of its own. An icon beside text says where it stands, so the toggle
// takes one unit of space off the padding on that side.
const forms: readonly IconForm[] = [
  {
    key: "first",
    name: "Icon first",
    description:
      "The icon stands before the text, with less padding on its side.",
    specimen: (
      <Toggle variant="outline" defaultPressed>
        <ExampleIconBell data-icon="inline-start" />
        Notify me
      </Toggle>
    ),
  },
  {
    key: "last",
    name: "Icon last",
    description:
      "The icon follows the text and marks what the toggle keeps. The padding on its side is smaller.",
    specimen: (
      <Toggle variant="outline">
        Save for later
        <ExampleIconStar data-icon="inline-end" />
      </Toggle>
    ),
  },
  {
    key: "only",
    name: "Icon only",
    description:
      "A square toggle, from the icon sizes. It needs an aria-label, because nothing else names it.",
    specimen: (
      <Toggle size="icon" variant="outline" aria-label="Star" defaultPressed>
        <ExampleIconStar />
      </Toggle>
    ),
  },
];

// The toggle with an icon, one cell for each form.
export const ToggleIcons = function ToggleIcons() {
  return (
    <IconForms
      text="A toggle holds an icon beside its words, or an icon alone. The icon grows with the size of its toggle."
      forms={forms}
    />
  );
};
