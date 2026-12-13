import type {
  NameForBackground,
  NameForFamily,
  NameForField,
  NameForLook,
  TemplateName,
} from "@pcx-agency/design-system/cinematic";

// The words and the pictures of the Cinematic page. Every picture is an image the shots tool of
// the studio made from real pages of this website, kept in public/cinematic as lossless WebP.
//
// To make a picture again: run this website on port 4260, then run the command `remakeCommand`
// gives for its shot from the root of the studio repository, with the output in a folder of
// your own, never in the output folder of the studio. The tool writes PNG, and the page keeps
// the same pixels as lossless WebP, made with cwebp in its lossless mode at its strongest
// compression setting, with no metadata.

// A picture of the page: the shot that made it, which also names its file, and what it shows.
// The shot is the template, the pages of this website in their order, the family and the field,
// and the background, the look and the aim where they are not the first of their kind.
export type Shot = {
  template: TemplateName;
  pages: readonly string[];
  family: NameForFamily;
  field: NameForField;
  background?: NameForBackground;
  look?: NameForLook;
  aim?: string;
  alt: string;
};

// Where the website runs while the tool shoots it.
export const shotHost = "http://localhost:4260";

// The file of a picture, without its extension: the template, the family and the field, then
// the background and the look where the shot names them, such as
// "pair-innovation-yellow-bright-grid".
export const fileOf = function fileOf(shot: Shot): string {
  return [shot.template, shot.family, shot.field, shot.background, shot.look]
    .filter((word) => word !== undefined)
    .join("-");
};

// The command of the shots tool that makes a picture again.
export const remakeCommand = function remakeCommand(shot: Shot): string {
  return [
    "node packages/shots/source/command-line.ts",
    `--template ${shot.template}`,
    ...shot.pages.map((path) => `--address ${shotHost}${path}`),
    ...(shot.aim === undefined ? [] : [`--aim ${shot.aim}`]),
    `--color ${shot.family}`,
    `--field ${shot.field}`,
    ...(shot.background === undefined
      ? []
      : [`--background ${shot.background}`]),
    ...(shot.look === undefined ? [] : [`--look ${shot.look}`]),
    `--output ${fileOf(shot)}.png`,
  ].join(" ");
};

// Every picture is the format of a post.
export const shotSize = { width: 1080, height: 1350 };

export const shotSource = function shotSource(shot: Shot): string {
  return `/cinematic/${fileOf(shot)}.webp`;
};

// A name of the package, such as "angle" or "deep-tech-purple", as a title: "Angle", "Deep
// Tech Purple".
export const titleOf = function titleOf(name: string): string {
  return name
    .split("-")
    .map((word) => word.replace(/^./, (first) => first.toUpperCase()))
    .join(" ");
};

export const openingShot: Shot = {
  template: "row",
  pages: ["/color", "/typography", "/logo"],
  family: "electric-blue",
  field: "bright",
  background: "hatch",
  alt: "The Color, Typography and Logo pages as a phone shows them, side by side at stepped heights, on the bright field of Electric Blue over a band of the hatch.",
};

// When each template serves, in one line.
export const templateUses: Record<TemplateName, string> = {
  angle: "The first choice: a page in depth, its title near the camera.",
  front: "A whole page, flat and even, when every part of it counts.",
  isometric: "A calm, technical view, with no lens to bend the lines.",
  close: "One part of a page, large, when a detail carries the post.",
  stack: "Pages in layers, to show a flow from one to the next.",
  row: "Pages as a phone shows them, side by side, at stepped heights.",
  overlap: "Wide pages, one over the other, cut by the side of the image.",
  fan: "Phone screens in a hand of cards, the first page in front.",
  wall: "Pages tiled on a tilted plane, for the breadth of a website.",
  pair: "One page twice, to show it wide and as a phone shows it.",
};

// The templates that show one page, and the ones that show several.
export const templateGroups: readonly {
  key: string;
  name: string;
  templates: readonly TemplateName[];
}[] = [
  {
    key: "one-page",
    name: "One page",
    templates: ["angle", "front", "isometric", "close"],
  },
  {
    key: "several-pages",
    name: "Several pages",
    templates: ["stack", "row", "overlap", "fan", "wall", "pair"],
  },
];

// Each template in a family of its own beside its neighbors, so the grid shows every color of
// the brand, and each picture still stands in one family.
export const templateShots: Record<TemplateName, Shot> = {
  angle: {
    template: "angle",
    pages: ["/color"],
    family: "deep-tech-purple",
    field: "bright",
    alt: "The Color page laid back and rolled on the bright field of Deep Tech Purple, its title near the camera, with dashed guides on the floor.",
  },
  front: {
    template: "front",
    pages: ["/color"],
    family: "electric-blue",
    field: "bright",
    alt: "The Color page facing the camera, whole, with an even frame of Electric Blue around it.",
  },
  isometric: {
    template: "isometric",
    pages: ["/color"],
    family: "digital-pink",
    field: "bright",
    alt: "The Color page tilted with no lens, its lines side by side as in a technical drawing, throwing a flat shape on the bright field of Digital Pink.",
  },
  close: {
    template: "close",
    pages: ["/color"],
    family: "innovation-yellow",
    field: "bright",
    aim: "h1",
    alt: "The title of the Color page and its first words up close, large in the image, under a strip of the bright field of Innovation Yellow.",
  },
  stack: {
    template: "stack",
    pages: ["/typography", "/color"],
    family: "slate",
    field: "dark",
    alt: "The Typography page with the Color page in a layer above it, laid back on the dark field of Slate.",
  },
  row: {
    template: "row",
    pages: ["/color", "/typography", "/logo"],
    family: "deep-tech-purple",
    field: "bright",
    alt: "The Color, Typography and Logo pages as a phone shows them, side by side at stepped heights, on the bright field of Deep Tech Purple.",
  },
  overlap: {
    template: "overlap",
    pages: ["/color", "/typography"],
    family: "electric-blue",
    field: "bright",
    alt: "The Typography page wide in front of the Color page, both facing the camera and cut by the side of the image, on the bright field of Electric Blue.",
  },
  fan: {
    template: "fan",
    pages: ["/color", "/components/button", "/typography"],
    family: "digital-pink",
    field: "bright",
    alt: "The Color page as a phone shows it, in front of the Button and Typography pages turned like a hand of cards, on the bright field of Digital Pink.",
  },
  wall: {
    template: "wall",
    pages: [
      "/color",
      "/typography",
      "/logo",
      "/iconography",
      "/illustration",
      "/components/menu",
    ],
    family: "innovation-yellow",
    field: "bright",
    alt: "The Color, Typography, Logo, Iconography, Illustration and Menu pages tiled on a tilted plane that runs off the image, on the bright field of Innovation Yellow.",
  },
  pair: {
    template: "pair",
    pages: ["/color"],
    family: "slate",
    field: "dark",
    alt: "The Color page wide behind and as a phone shows it in front, on the dark field of Slate.",
  },
};

// The picture of the parts: the isometric template shows the field, the screen, the flat shape
// it throws, and the guides and their point, each large enough to name.
export const sceneShot: Shot = templateShots.isometric;

// Each family on its bright field, the brand color itself. Slate has none, so it stands on its
// dark field.
export const familyFields: Record<NameForFamily, NameForField> = {
  "deep-tech-purple": "bright",
  "electric-blue": "bright",
  "digital-pink": "bright",
  "innovation-yellow": "bright",
  "slate": "dark",
};

// Each family on the fan template, with the Color page in front. Digital Pink is the fan of
// the templates already.
const pictureInFamily = function pictureInFamily(
  family: NameForFamily,
  name: string,
): Shot {
  const field = familyFields[family];
  return {
    template: "fan",
    pages: ["/color", "/components/button", "/typography"],
    family,
    field,
    alt: `The Color page as a phone shows it, in front of the Button and Typography pages turned like a hand of cards, on the ${field} field of ${name}.`,
  };
};

export const picturesForFamilies: Record<NameForFamily, Shot> = {
  "deep-tech-purple": pictureInFamily("deep-tech-purple", "Deep Tech Purple"),
  "electric-blue": pictureInFamily("electric-blue", "Electric Blue"),
  "digital-pink": templateShots.fan,
  "innovation-yellow": pictureInFamily(
    "innovation-yellow",
    "Innovation Yellow",
  ),
  "slate": pictureInFamily("slate", "Slate"),
};

// The three fields of one family, on the angle template.
export const fieldsFamily: NameForFamily = "electric-blue";

export const meaningsForFields: Record<NameForField, string> = {
  dark: "A deep step of the family. The pages show in the dark theme.",
  light: "A pale step of the family. The pages show in the light theme.",
  bright:
    "The brand color itself. The pages show in the dark theme, so they stand out.",
};

const pictureOnField = function pictureOnField(
  field: NameForField,
  theme: string,
): Shot {
  return {
    template: "angle",
    pages: ["/color"],
    family: fieldsFamily,
    field,
    alt: `The Color page laid back and rolled, in the ${theme} theme, on the ${field} field of Electric Blue.`,
  };
};

export const picturesForFields: Record<NameForField, Shot> = {
  dark: pictureOnField("dark", "dark"),
  light: pictureOnField("light", "light"),
  bright: pictureOnField("bright", "dark"),
};

const pictureOnBackground = function pictureOnBackground(
  background: NameForBackground,
  shown: string,
): Shot {
  return {
    template: "pair",
    pages: ["/color"],
    family: "innovation-yellow",
    field: "bright",
    background,
    alt: `The Color page wide behind and as a phone shows it in front, on the bright field of Innovation Yellow, with ${shown}.`,
  };
};

export const picturesForBackgrounds: Record<NameForBackground, Shot> = {
  field: pictureOnBackground("field", "the plain field behind them"),
  hatch: pictureOnBackground(
    "hatch",
    "a band of the diagonal hatch under the screens",
  ),
  grid: pictureOnBackground("grid", "the grid behind them and rulers of ticks"),
  split: pictureOnBackground(
    "split",
    "a paler step of the field under one hard line",
  ),
};

// The lines look is the first of its kind, so its picture is the angle of the templates.
export const picturesForLooks: Record<NameForLook, Shot> = {
  lines: templateShots.angle,
  focus: {
    ...templateShots.angle,
    look: "focus",
    alt: "The same picture of the Color page, with its far side and its near side out of focus.",
  },
};
