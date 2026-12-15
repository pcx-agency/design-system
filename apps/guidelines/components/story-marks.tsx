import type { IconProps } from "@pcx.agency/design-system/components/icons";
import {
  IconBag,
  IconCopy,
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
  ExampleIconCart,
  ExampleIconCreditCard,
  ExampleIconHouse,
  ExampleIconMail,
  ExampleIconStore,
  ExampleIconTag,
  ExampleIconCopyPlus,
  ExampleIconMessage,
  ExampleIconPalette,
} from "./example-icons";
import type { projectStory, storyReview } from "./project-story";

// One meaning, one icon: the marks and the icons of the sample tool, beside its story, so a kind
// of project or an action of the tool looks the same on every page. A mark the design system
// draws comes from the package, and any other is borrowed through the example icons.
type StoryIcon = ComponentType<IconProps>;

// The type of a project, as the select of types names it.
type ProjectType =
  (typeof projectStory)["type"]["groups"][number]["choices"][number]["value"];

// The mark of each type of project, which says what the project is. A landing page is a
// website of one page, so it takes the globe, and a client portal is a web application, so it
// takes the window.
export const projectMarks: Record<ProjectType, StoryIcon> = {
  "website": IconGlobe,
  "online-store": IconBag,
  "landing-page": IconGlobe,
  "web-application": ExampleIconAppWindow,
  "client-portal": ExampleIconAppWindow,
};

// The icon of each action of the tool. Copying a link is copying, so it takes the copy icon,
// and making a second of a thing takes an icon of its own. The comments of a project have their
// own icon, never the mark of the note status.
export const actionIcons = {
  "add-page": IconNewPage,
  "comments": ExampleIconMessage,
  "copy": IconCopy,
  "duplicate": ExampleIconCopyPlus,
  "export": IconExport,
  "invite": IconInvite,
  "settings": IconSettings,
  "share": IconShare,
  "theme": ExampleIconPalette,
} as const satisfies Record<string, StoryIcon>;

// The key of a page of the store, as the story names it.
type PageKey = (typeof storyReview)["pages"][number]["key"];

// The mark of each page of the store, which says what the page is for. A finding and a check of
// speed take the mark of their page.
export const pageMarks = {
  home: ExampleIconHouse,
  shop: ExampleIconStore,
  product: ExampleIconTag,
  cart: ExampleIconCart,
  checkout: ExampleIconCreditCard,
  contact: ExampleIconMail,
} as const satisfies Record<PageKey, StoryIcon>;
