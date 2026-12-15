import { AvatarBadge } from "@pcx.agency/design-system/components/avatar";
import { Fragment } from "react";

import { avatarSizes, editorPerson, ownerPerson } from "./avatar-data";
import { PersonAvatar } from "./avatar-person";
import { inWords } from "./opening-facts";
import { SizeCells } from "./size-cells";

// The avatar at each size, one cell for each, with the letter and with a badge. Every avatar
// is centered on the same line, so the heights can be compared. The heights are read from the
// measures, the same ones the avatar draws.
export const AvatarSizes = function AvatarSizes() {
  return (
    <SizeCells
      text={`${inWords(avatarSizes.length)} sizes, which are the three heights of the Button, so an avatar stands on one line with one.`}
      sizes={avatarSizes}>
      {(size) => (
        <Fragment>
          <PersonAvatar person={ownerPerson} size={size.key} />
          <PersonAvatar
            person={editorPerson}
            size={size.key}
            name={`${editorPerson.name}, active now`}>
            <AvatarBadge />
          </PersonAvatar>
        </Fragment>
      )}
    </SizeCells>
  );
};
