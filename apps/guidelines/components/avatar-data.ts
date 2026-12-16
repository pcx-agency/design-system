// What the avatar page says about the avatar. The classes themselves live with the avatar, in
// the design system. The people are the three of the sample project, and no other name stands
// on this page.

import type { AvatarProps } from "@pcx.agency/design-system/components/avatar";
import { avatarMeasures as measures } from "@pcx.agency/design-system/measures/avatar";

import { coverColorAt, coverSource } from "./cover";
import type { CoverColor } from "./cover";
import { projectPeople } from "./project-people";

// The letter of a name: its first letter, as a capital, such as "L". An avatar shows one
// letter, never two.
const letterOf = function letterOf(name: string): string {
  return name.charAt(0).toUpperCase();
};

export type AvatarPerson = {
  name: string;
  role: string;
  letter: string;
  // The address of the picture of the person. The sample project has no photographs, so it is
  // a tint of one brand color, and each person has a color of their own.
  picture: string;
  // The brand color of that picture. An avatar that shows the picture takes it, so its line
  // stands around the tint in the same color.
  pictureColor: CoverColor;
  // What stands under the name in the list of the team.
  presence: string;
  // Whether a point at the corner of the avatar says the person is active now.
  isActive: boolean;
};

// What the list of the team says under the name of each of the three people, and whether a
// point at the corner of the avatar says that the person is active now.
const presences = [
  { presence: "Owner, active now", isActive: true },
  { presence: "Editor, active now", isActive: true },
  { presence: "Editor, last seen yesterday", isActive: false },
] as const;

const personAt = function personAt(index: 0 | 1 | 2): AvatarPerson {
  const person = projectPeople[index];
  const { presence, isActive } = presences[index];
  return {
    name: person.name,
    role: person.role,
    letter: letterOf(person.name),
    picture: coverSource(coverColorAt(index)),
    pictureColor: coverColorAt(index),
    presence,
    isActive,
  };
};

// The three people of the project, in the order of the list.
export const avatarPeople = [personAt(0), personAt(1), personAt(2)] as const;

// The owner and the first editor, for an example that needs only two people.
export const [ownerPerson, editorPerson] = avatarPeople;

// The number a count shows, and the words a screen reader hears in its place. The row shows the
// owner, and the count stands for the two editors, so the group holds the team of three.
export const avatarCount = {
  sign: "+2",
  label: `${projectPeople[1].name} and ${projectPeople[2].name}`,
} as const;

export type AvatarSize = {
  key: NonNullable<AvatarProps["size"]>;
  name: string;
  // The height of the avatar, in pixels. Each one is a height of the Button.
  height: number;
  description: string;
};

export const avatarSizes: readonly AvatarSize[] = [
  {
    key: "small",
    name: "Small",
    height: measures.heights.small,
    description: "Beside a line of small text, or in a dense list of people.",
  },
  {
    key: "default",
    name: "Default",
    height: measures.heights.default,
    description:
      "The size of a row in a list, beside a name and a second line.",
  },
  {
    key: "large",
    name: "Large",
    height: measures.heights.large,
    description: "At the head of a page, where one person is the subject.",
  },
];
