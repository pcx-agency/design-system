import {
  IconBag,
  IconCalendar,
  IconFile,
  IconGlobe,
  IconPicture,
} from "@pcx-agency/design-system/components/icons";

import type { NameForMark } from "./item-data";

const marks = {
  globe: IconGlobe,
  bag: IconBag,
  calendar: IconCalendar,
  file: IconFile,
  picture: IconPicture,
} as const;

type PropsForItemMark = { name: NameForMark };

// The mark the data of the page names, drawn from the marks of the design system.
export const ItemMark = function ItemMark({ name }: PropsForItemMark) {
  const Mark = marks[name];
  return <Mark />;
};
