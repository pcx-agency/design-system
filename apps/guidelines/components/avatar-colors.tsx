import { editorPerson, ownerPerson } from "./avatar-data";
import { PersonAvatar } from "./avatar-person";
import { ColorRowsForPart } from "./color-rows-for-part";

// Every color, one row for each: a circle and a square.
export const AvatarColors = function AvatarColors() {
  return (
    <ColorRowsForPart text="The letter and the line take the ink of the color, on a wash of it.">
      {(color) => (
        <div className="flex justify-center gap-2 max-narrow:justify-start">
          <PersonAvatar
            person={ownerPerson}
            color={color.key}
            shape="circle"
            isNamed={false}
          />
          <PersonAvatar
            person={editorPerson}
            color={color.key}
            shape="square"
            isNamed={false}
          />
        </div>
      )}
    </ColorRowsForPart>
  );
};
