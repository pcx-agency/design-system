import { AvatarGroup } from "@pcx.agency/design-system/components/avatar";
import { avatarMeasures as measures } from "@pcx.agency/design-system/measures/avatar";
import { Fragment } from "react";

import { avatarColors, avatarPeople, avatarSizes } from "./avatar-data";
import { PersonAvatar } from "./avatar-person";
import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { storyProjects } from "./project-story";

const facts = [
  { term: "Parts", detail: inWords(measures.parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  {
    term: "Heights",
    detail: `${measures.heights.small} to ${measures.heights.large}px`,
  },
  { term: "Sizes", detail: inWords(avatarSizes.length) },
  { term: "Colors", detail: inWords(avatarColors.length) },
];

// The figure holds the team of the sample project, live, at the large size: the three people,
// in avatars that overlap.
export const AvatarOpening = function AvatarOpening() {
  return (
    <Opening
      title="Avatar"
      lead={
        <Fragment>
          The picture of a person, or the first letter of the name where the
          picture is missing. It starts from ShadCN, and takes its colors, its
          type and its corners from <Highlight>the tokens</Highlight>.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="The team of the project, as a group">
          <AvatarGroup
            label={`The team of the project ${storyProjects.studio.name}`}>
            {avatarPeople.map((person) => (
              <PersonAvatar key={person.name} person={person} size="large" />
            ))}
          </AvatarGroup>
        </PartFigure>
      }
    />
  );
};
