import type { IconProps } from "@pcx.agency/design-system/components/icons";
import {
  IconBag,
  IconExport,
  IconGlobe,
  IconInvite,
  IconNewPage,
  IconSettings,
  IconShare,
} from "@pcx.agency/design-system/components/icons";
import type { ComponentType } from "react";

import {
  ExampleIconAppWindow,
  ExampleIconCopy,
  ExampleIconCopyPlus,
  ExampleIconMessage,
  ExampleIconPhone,
  ExampleIconPalette,
} from "./example-icons";
import type { storyProjects } from "./project-story";

// One meaning, one icon: the marks and the icons of the sample tool, beside its story, so a kind
// of project or an action of the tool looks the same on every page. A mark the design system
// draws comes from the package, and any other is borrowed through the example icons.
type StoryIcon = ComponentType<IconProps>;

// The type of a project, as the story names it.
type ProjectType = (typeof storyProjects)[keyof typeof storyProjects]["type"];

// The mark of each type of project, which says what the project is. Both kinds of application
// for a phone take the phone.
export const projectMarks: Record<ProjectType, StoryIcon> = {
  "website": IconGlobe,
  "online-store": IconBag,
  "web-application": ExampleIconAppWindow,
  "iphone-application": ExampleIconPhone,
  "android-application": ExampleIconPhone,
};

// The icon of each action of the tool. Copying a link is copying, so it takes the copy icon,
// and making a second of a thing takes an icon of its own. The comments of a project have their
// own icon, never the mark of the note status.
export const actionIcons = {
  "add-page": IconNewPage,
  "comments": ExampleIconMessage,
  "copy": ExampleIconCopy,
  "duplicate": ExampleIconCopyPlus,
  "export": IconExport,
  "invite": IconInvite,
  "settings": IconSettings,
  "share": IconShare,
  "theme": ExampleIconPalette,
} as const satisfies Record<string, StoryIcon>;
