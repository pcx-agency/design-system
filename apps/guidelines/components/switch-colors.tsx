import { Switch } from "@pcx.agency/design-system/components/switch";

import { ColorRowsForPart } from "./color-rows-for-part";

// Every color off and on, one row for each color. The switches are real: each one turns on and
// off.
export const ColorsForSwitch = function ColorsForSwitch() {
  return (
    <ColorRowsForPart text="Each stands off and on here, and a press turns it.">
      {(color) => (
        <div className="flex justify-center gap-4 max-narrow:justify-start">
          {(["off", "on"] as const).map((state) => (
            <Switch
              key={state}
              color={color.key}
              defaultChecked={state === "on"}
              aria-label={`${color.name}, ${state}`}
            />
          ))}
        </div>
      )}
    </ColorRowsForPart>
  );
};
