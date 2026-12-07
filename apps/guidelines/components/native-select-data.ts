// What the Native select pages say about the native select. The words are the story's and the
// numbers are the part's. The statuses are the select's, so the two pages say the same.

import { nativeSelectMeasures } from "@pcx-agency/design-system/measures/native-select";

import { buttonSizes } from "./button-data";
import type { SelectRow } from "./select-data";

export {
  selectStatuses as nativeSelectStatuses,
  typeItems,
  typeValue,
} from "./select-data";

// The sizes, with the names and notes of the button and the heights of the native select.
export const nativeSelectSizes = buttonSizes.map((size) => ({
  ...size,
  height: nativeSelectMeasures.heights[size.key],
}));

export const nativeSelectStates: readonly SelectRow[] = [
  {
    key: "rest",
    name: "Rest",
    description:
      "The value stands at the start, and the chevron at the end. The browser draws the list when it opens.",
    code: "appearance-none",
  },
  {
    key: "focus",
    name: "Focus",
    description: "From the keyboard, the strong line stands around the select.",
    code: "outline-focus",
  },
  {
    key: "disabled",
    name: "Disabled",
    description: "Half as strong, and it takes no press.",
    code: "disabled",
  },
];
