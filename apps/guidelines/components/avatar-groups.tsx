import {
  AvatarBadge,
  AvatarGroup,
  AvatarGroupCount,
} from "@pcx-agency/design-system/components/avatar";
import { avatarMeasures as measures } from "@pcx-agency/design-system/measures/avatar";

import { avatarCount, avatarPeople, ownerPerson } from "./avatar-data";
import { PersonAvatar } from "./avatar-person";
import { storyProjects } from "./project-story";
import { Row } from "./row";
import { Section } from "./section";

// The groups of an avatar: with the count of the people the row leaves out, and with a badge.
export const AvatarGroups = function AvatarGroups() {
  return (
    <Section
      id="group"
      title="Group"
      text={`Avatars that overlap by ${measures.overlap} pixels, each one cut from the one under it by a line in the color of the ground.`}>
      <ul className="dash-between">
        <Row
          width="large"
          name="With a count"
          description="The owner stands first, and the last circle counts the two editors the row leaves out. It takes the size and the shape of the avatars beside it."
          code="<AvatarGroupCount />">
          <AvatarGroup
            label={`The team of the project ${storyProjects.studio.name}`}>
            <PersonAvatar person={ownerPerson} />
            <AvatarGroupCount label={avatarCount.label}>
              {avatarCount.sign}
            </AvatarGroupCount>
          </AvatarGroup>
        </Row>
        <Row
          width="large"
          name="With a badge"
          description="A point at the corner says that a person is active now. Its line in the color of the ground cuts it from the avatar."
          code="<AvatarBadge />">
          <AvatarGroup label="The team, with a point on the people who are active now">
            {avatarPeople.map((person) => (
              <PersonAvatar
                key={person.name}
                person={person}
                name={
                  person.isActive ? `${person.name}, active now` : person.name
                }>
                {person.isActive ? <AvatarBadge /> : null}
              </PersonAvatar>
            ))}
          </AvatarGroup>
        </Row>
      </ul>
    </Section>
  );
};
