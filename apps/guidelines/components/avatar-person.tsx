import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@pcx.agency/design-system/components/avatar";
import type { AvatarProps } from "@pcx.agency/design-system/components/avatar";
import type { ReactNode } from "react";

import type { AvatarPerson } from "./avatar-data";

type PropsForPersonAvatar = Pick<AvatarProps, "size" | "shape" | "color"> & {
  person: AvatarPerson;
  // Whether the avatar is a picture with a name. Where the name stands beside the avatar in
  // words, it is left out, and the avatar is hidden from a screen reader.
  isNamed?: boolean;
  // The name the avatar says, where it is more than the name of the person, such as the name
  // and the state of the badge.
  name?: string;
  // Whether the avatar shows the picture of the person. Without it the letter stands alone.
  hasPicture?: boolean;
  // What stands over the avatar after its letter, such as a badge.
  children?: ReactNode;
};

// One person of the sample project as an avatar: the first letter of the name, and the picture
// of the person where the example asks for it. Every example draws its people with this, so a
// person keeps one avatar on every page.
export const PersonAvatar = function PersonAvatar({
  person,
  size,
  shape,
  color,
  isNamed = true,
  name = person.name,
  hasPicture = false,
  children,
}: PropsForPersonAvatar) {
  return (
    <Avatar
      size={size}
      shape={shape}
      color={color ?? (hasPicture ? person.pictureColor : undefined)}
      name={isNamed ? name : undefined}>
      {hasPicture ? <AvatarImage src={person.picture} /> : null}
      <AvatarFallback>{person.letter}</AvatarFallback>
      {children}
    </Avatar>
  );
};
