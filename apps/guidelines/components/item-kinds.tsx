"use client";

import { AvatarBadge } from "@pcx-agency/design-system/components/avatar";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
  ItemValue,
} from "@pcx-agency/design-system/components/item";
import { Switch } from "@pcx-agency/design-system/components/switch";
import { useId } from "react";

import { avatarPeople } from "./avatar-data";
import { PersonAvatar } from "./avatar-person";
import { Cover, coverColorAt } from "./cover";
import { itemKinds } from "./item-data";
import type { ItemKind, RowForKind } from "./item-data";
import { ItemMark } from "./item-marks";
import { Row } from "./row";
import { Section } from "./section";

type PropsForRowForKind = {
  kind: ItemKind["key"];
  row: RowForKind;
  index: number;
};

// What stands at the start of a row of one kind: nothing, an icon, a tile, an avatar or a
// picture.
const MediaForKind = function MediaForKind({
  kind,
  row,
  index,
}: PropsForRowForKind) {
  const person = avatarPeople[index];
  if (kind === "avatar" && person !== undefined) {
    return (
      <ItemMedia>
        <PersonAvatar person={person} isNamed={false}>
          {person.isActive ? <AvatarBadge /> : null}
        </PersonAvatar>
      </ItemMedia>
    );
  }
  if (kind === "picture") {
    return (
      <ItemMedia variant="picture" aria-hidden="true">
        <Cover color={coverColorAt(index)} />
      </ItemMedia>
    );
  }
  if (row.mark === undefined) {
    return null;
  }
  return kind === "tile" ? (
    <ItemMedia variant="tile" color={row.color}>
      <ItemMark name={row.mark} />
    </ItemMedia>
  ) : (
    <ItemMedia>
      <ItemMark name={row.mark} />
    </ItemMedia>
  );
};

// One row of a kind. The switch of a control is named by the name of its row, and described by
// the line under it.
const ItemForKind = function ItemForKind({
  kind,
  row,
  index,
}: PropsForRowForKind) {
  const id = useId();
  return (
    <Item>
      <MediaForKind kind={kind} row={row} index={index} />
      <ItemContent>
        <ItemTitle id={`${id}-name`}>{row.name}</ItemTitle>
        <ItemDescription id={`${id}-line`}>{row.line}</ItemDescription>
      </ItemContent>
      {row.value === undefined ? null : <ItemValue>{row.value}</ItemValue>}
      {row.isOn === undefined ? null : (
        <ItemActions>
          <Switch
            defaultChecked={row.isOn}
            aria-labelledby={`${id}-name`}
            aria-describedby={`${id}-line`}
          />
        </ItemActions>
      )}
    </Item>
  );
};

// The kinds of an item, by what stands at its start and at its end. Each one is a short list of
// something real the team's tool holds, at the width of a panel, with its words beside it.
export const ItemKinds = function ItemKinds() {
  return (
    <Section
      id="kinds"
      title="Kinds"
      text="What stands at the start of a row says what it lists. What stands at its end says what a person can do with it.">
      <ul className="dash-between">
        {itemKinds.map((kind) => (
          <Row
            key={kind.key}
            width="panel"
            name={kind.name}
            description={kind.description}
            code={kind.code}>
            <ItemGroup aria-label={kind.label}>
              {kind.rows.map((row, index) => (
                <ItemForKind
                  key={row.name}
                  kind={kind.key}
                  row={row}
                  index={index}
                />
              ))}
            </ItemGroup>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
