import { avatarPeople } from "./avatar-data";
import { PersonAvatar } from "./avatar-person";
import { Row } from "./row";
import { Section } from "./section";

// The shapes of an avatar, then the avatar with a picture: each row shows the three people of
// the project in one look, at the default size, so the three fill the column of the row.
export const AvatarShapes = function AvatarShapes() {
  return (
    <Section
      id="shapes"
      title="Shapes"
      text="A circle for a person, a square where a mark stands for a name, and a picture where the person has one.">
      <ul className="dash-between">
        <Row
          width="large"
          name="Circle"
          description="The default, drawn with the corner of a pill. It suits a person, whose picture is a face."
          code='shape="circle"'>
          {avatarPeople.map((person) => (
            <PersonAvatar key={person.name} person={person} shape="circle" />
          ))}
        </Row>
        <Row
          width="large"
          name="Square"
          description="The corner of a control, with the same hairline around it. It suits a team or a client, where a mark stands for a name."
          code='shape="square"'>
          {avatarPeople.map((person) => (
            <PersonAvatar key={person.name} person={person} shape="square" />
          ))}
        </Row>
        <Row
          width="large"
          name="With a picture"
          description="Each avatar holds a picture, here a tint of one brand color with a line in that color, in place of a photograph. Where a picture fails to load, the letter of the name stands in its place."
          code="<AvatarImage />">
          {avatarPeople.map((person) => (
            <PersonAvatar key={person.name} person={person} hasPicture />
          ))}
        </Row>
      </ul>
    </Section>
  );
};
