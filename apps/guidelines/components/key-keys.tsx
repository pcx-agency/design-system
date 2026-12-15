import { Key, KeyGroup } from "@pcx.agency/design-system/components/key";

import { keyKinds } from "./key-data";
import type { KeyKind } from "./key-data";
import { Row } from "./row";
import { Section } from "./section";

type PropsForSpecimen = { kind: KeyKind["key"] };

// The key of each kind, live. The Key draws the sign and names it, so a screen reader says
// "Command".
const Specimen = function Specimen({ kind }: PropsForSpecimen) {
  if (kind === "letter") {
    return <Key>S</Key>;
  }
  if (kind === "word") {
    return <Key>Enter</Key>;
  }
  if (kind === "sign") {
    return <Key sign="command" />;
  }
  return (
    <KeyGroup>
      <Key sign="command" />
      <Key sign="shift" />
      <Key>K</Key>
    </KeyGroup>
  );
};

// The four things a key shows, each in a row of one structure: the key in its column, then its
// name with what it means, and its code.
export const KeyKeys = function KeyKeys() {
  return (
    <Section
      id="keys"
      title="Keys"
      text="A key shows a letter, a word, a sign or a group of keys pressed together. Every kind has the same line, the same type and the same room.">
      <ul className="dash-between">
        {keyKinds.map((kind) => (
          <Row
            key={kind.key}
            width="medium"
            name={kind.name}
            description={kind.description}
            code={kind.code}>
            <Specimen kind={kind.key} />
          </Row>
        ))}
      </ul>
    </Section>
  );
};
