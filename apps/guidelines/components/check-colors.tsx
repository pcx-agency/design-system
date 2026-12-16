import { Check } from "@pcx.agency/design-system/components/check";

import { ColorRowsForPart } from "./color-rows-for-part";

// Every color in its three looks, one row for each color. The boxes are real: an off box and
// an on box turn on and off.
export const ColorsForCheck = function ColorsForCheck() {
  return (
    <ColorRowsForPart text="Each stands off, on and indeterminate here.">
      {(color) => (
        <div className="flex justify-center gap-4 max-narrow:justify-start">
          {(["off", "on", "indeterminate"] as const).map((state) => (
            <Check
              key={state}
              color={color.key}
              defaultChecked={state === "on"}
              indeterminate={state === "indeterminate"}
              aria-label={`${color.name}, ${state}`}
            />
          ))}
        </div>
      )}
    </ColorRowsForPart>
  );
};
