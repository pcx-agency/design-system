"use client";

import { avatarColors, editorPerson, ownerPerson } from "./avatar-data";
import { PersonAvatar } from "./avatar-person";
import { ColorRowsForPart } from "./color-rows-for-part";

// The classes of the button that holds an avatar, so the keyboard reaches it. It is 44 pixels
// each way, the touch target of the Button, with the avatar of 40 in its middle, so its outline
// stands 3 pixels from the avatar, as the Button's does.
const holder =
  "flex size-11 items-center justify-center outline-focus focus-visible:outline-(length:--line-strong) focus-visible:outline-offset-1";

// Every color, one row for each: a circle and a square. The avatars are real. The one that is
// pointed at, or that the keyboard is on, is read out beside the rows. Each is a button here,
// only to be reached by the keyboard, so its name says the color and not the person.
export const AvatarColors = function AvatarColors() {
  return (
    <ColorRowsForPart
      text="Seven colors, with the ink of the theme as the default. Point at an avatar to read its color."
      colors={avatarColors}>
      {(color, choose) => (
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label={`Circle in ${color.nameInFull}`}
            className={`${holder} rounded-pill`}
            onPointerEnter={choose}
            onFocus={choose}
            onClick={choose}>
            <PersonAvatar
              person={ownerPerson}
              color={color.key}
              shape="circle"
              isNamed={false}
            />
          </button>
          <button
            type="button"
            aria-label={`Square in ${color.nameInFull}`}
            className={`${holder} rounded-control`}
            onPointerEnter={choose}
            onFocus={choose}
            onClick={choose}>
            <PersonAvatar
              person={editorPerson}
              color={color.key}
              shape="square"
              isNamed={false}
            />
          </button>
        </div>
      )}
    </ColorRowsForPart>
  );
};
