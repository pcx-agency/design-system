import { Button } from "@pcx-agency/design-system/components/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyMedia,
  EmptyTitle,
} from "@pcx-agency/design-system/components/empty";
import {
  IconFile,
  IconPicture,
} from "@pcx-agency/design-system/components/icons";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
  ItemValue,
} from "@pcx-agency/design-system/components/item";
import type { FunctionComponent } from "react";

import {
  emptyScene,
  filesScene,
  iconSizes,
  projectsScene,
} from "./iconography-data";
import type { IconSize } from "./iconography-data";
import { inWords } from "./opening-facts";
import { Section } from "./section";
import { StageCase } from "./stage-case";
import { actionIcons, projectMarks } from "./story-marks";

const ExportIcon = actionIcons.export;

// The icon of each kind of file.
const fileIcons = { file: IconFile, picture: IconPicture } as const;

// The small size: the files of the project under their head, with the action that exports them.
// On a phone the action stands under the head, and each row keeps the day alone at its end.
// The button sets its icon, and the icons of the rows have the size of an icon nothing sizes.
const SceneSmall = function SceneSmall() {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between gap-x-6 gap-y-4 max-phone:flex-col max-phone:items-start">
        <div className="min-w-0">
          <p className="text-heading text-ink">{filesScene.title}</p>
          <p className="text-body text-muted-ink">{filesScene.line}</p>
        </div>
        <Button type="button" className="shrink-0">
          <ExportIcon data-icon="inline-start" />
          {filesScene.action}
        </Button>
      </div>
      <ul className="mt-6 dash-between dash-top">
        {filesScene.files.map((file) => {
          const Icon = fileIcons[file.kind];
          return (
            <li
              key={file.name}
              className="flex items-center justify-between gap-6 py-4 last:pb-0">
              <p className="flex min-w-0 items-center gap-2 text-body text-ink">
                <Icon className="shrink-0" />
                <span className="truncate">{file.name}</span>
              </p>
              <p className="shrink-0 text-small text-muted-ink">
                <span className="max-phone:hidden">{filesScene.added} </span>
                {file.added}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

// The medium size: the three projects due first, each an item with the mark of its type in a
// tile of its brand color. The item sets the size of the mark.
const SceneMedium = function SceneMedium() {
  return (
    <ItemGroup>
      {projectsScene.map((project) => {
        const Mark = projectMarks[project.type];
        return (
          <Item key={project.name}>
            <ItemMedia variant="tile" color={project.color}>
              <Mark />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{project.name}</ItemTitle>
              <ItemDescription>{project.line}</ItemDescription>
            </ItemContent>
            <ItemValue className="max-phone:hidden">{project.due}</ItemValue>
          </Item>
        );
      })}
    </ItemGroup>
  );
};

// The large size: the whole of an empty place, its tile, its title, its sentence and its action,
// which takes the color of the tile. The Empty sets the size of the icon.
const SceneLarge = function SceneLarge() {
  return (
    <Empty className="p-0">
      <EmptyMedia>
        <IconFile />
      </EmptyMedia>
      <EmptyTitle>{emptyScene.title}</EmptyTitle>
      <EmptyDescription>{emptyScene.line}</EmptyDescription>
      <EmptyContent>
        <Button type="button" color="electric-blue">
          {emptyScene.action}
        </Button>
      </EmptyContent>
    </Empty>
  );
};

const scenes: Record<IconSize["key"], FunctionComponent> = {
  small: SceneSmall,
  medium: SceneMedium,
  large: SceneLarge,
};

// The three sizes, one case for each: its name, its size and its line, and the sentence that
// says where the parts of the package draw it. Under them, a scene of the sample tool built from
// the parts, where several icons of that size are at work at their real size. Each scene is a
// picture.
export const IconographySizes = function IconographySizes() {
  return (
    <Section
      id="sizes"
      title="Sizes and line"
      text={`${inWords(iconSizes.length)} sizes, each with a line of its own. A class on the icon, or on the part around it, sets the size, and the line follows.`}>
      <ul className="dash-between">
        {iconSizes.map((size) => {
          const Scene = scenes[size.key];
          return (
            <StageCase
              key={size.key}
              name={size.name}
              description={size.description}
              value={size.pixels}
              detail={size.line}
              width={size.width}
              isPicture>
              <Scene />
            </StageCase>
          );
        })}
      </ul>
    </Section>
  );
};
