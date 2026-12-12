// The rules of a cinematic scene of PCX: screenshots of real pages set in space and seen through
// a camera, for a portrait post. It is data only: the format, the templates with their cameras,
// depths and places, the color families with the steps of each field, the backgrounds, the
// looks, and the tokens that give each measure of a scene. A tool or a page draws a scene from
// it, and the tests hold it to the rules.
//
// The values are those of the shots tool of the studio repository, which keeps its own copy of
// them until this package is published. A scene types no color and no measure of its own: it
// takes them from the tokens of the page it shows. A scene stands in one family of the brand.
// No look and no background draws a shadow, a glow or a gradient of color, and only the focus
// look blurs, on the far side and the near side of the scene. No background shows the mark.
//
// Every number here is even, or 5, as every measure of PCX is.

export type Point = { x: number; y: number };

export type Size = { width: number; height: number };

// A portrait image for a post: 1080 pixels wide and 1350 pixels high.
export const portrait: Size = { width: 1080, height: 1350 };

export type Camera = {
  // The distance of the lens from the canvas, in pixels. A shorter distance bends the lines
  // of the scene more. At 0 there is no lens, and lines that run side by side stay so.
  distance: number;
  // The angles of the screen, in degrees: laid back, turned to a side, and rolled.
  tilt: number;
  turn: number;
  roll: number;
  // How large the screen stands, in percent. At 100, a pixel of the page is a pixel of the
  // canvas.
  zoom: number;
  // The point of the screen the camera looks at, in percent of its width and its height.
  target: Point;
  // Where that point lands on the canvas, in percent of its width and its height.
  position: Point;
};

export type Depth = {
  // How far the screen floats above the floor, in pixels of the page.
  lift: number;
  // The thickness of the screen, in pixels of the page.
  thickness: number;
  // Where the screen throws its own shape on the floor, in pixels of the page. The shape is
  // a flat field with a hard edge.
  throw: Point;
  // The room between the screen and its guides, in pixels of the page.
  margin: number;
  // How many times larger than on a page the lines, the dashes and the points of the floor
  // are drawn, so they still read from where the camera stands.
  scale: number;
};

// The window a page is captured in: a width of the design system by its name, and its pixels.
export type Window = { name: string; pixels: number };

// A phone screen is captured at the compact width, and a wide page at the desktop width.
export const compact: Window = { name: "compact", pixels: 360 };
export const desktop: Window = { name: "desktop", pixels: 1536 };

// One page of a template that sets each page in a place of its own, on a board, in pixels of
// the board. A page is cut off at the bottom of its place.
export type Place = {
  // Which page of the shot the place shows, counted from 0.
  page: number;
  // The window the page is captured in. With none, the page takes the desktop width.
  window?: Window;
  left: number;
  top: number;
  width: number;
  height: number;
  // The page turned in the plane of the board, around its middle, in degrees.
  roll: number;
  // The corner of a phone screen, in pixels of the board, larger than the corner of a control
  // so the screen reads as a phone. With none, the screen takes the corner of the page.
  corner?: number;
};

// Where a template sets two of the backgrounds, so they show around its screens and not only
// behind them: the band of the hatch, from its top to its bottom, and the line where the second
// step of the split starts, in percent of the height of the image.
export type Stage = { band: { top: number; bottom: number }; split: number };

export const templateNames = [
  "angle",
  "front",
  "isometric",
  "close",
  "stack",
  "row",
  "overlap",
  "fan",
  "wall",
  "pair",
] as const;

export type TemplateName = (typeof templateNames)[number];

export const namesForBackgrounds = ["field", "hatch", "grid", "split"] as const;

export type NameForBackground = (typeof namesForBackgrounds)[number];

export type Template = {
  name: TemplateName;
  description: string;
  camera: Camera;
  depth: Depth;
  // The middle of the sharp band of the focus look, in percent from the top of the canvas.
  focus: number;
  // The page is cut off below this height, in pixels of the page.
  cut: number;
  // The room around the whole screen, in pixels of the canvas. Above 0, the screen is fitted
  // into the canvas with this room on every side, and the zoom of the camera isn't used.
  frame: number;
  // For more than one page: how far each next page stands from the one before it, across,
  // down and up, in pixels of the page. All 0 means the template takes one page.
  step: { x: number; y: number; lift: number };
  // For a template that sets each page in a place of its own: the places, in the order they
  // are drawn, each one above the ones before it, and the board they stand on. The floor of
  // these templates draws no guides: the background is their device.
  places?: readonly Place[];
  board?: Size;
  // Where the hatch and the split stand. With none, they take their own places.
  stage?: Stage;
  // The backgrounds the template takes. With none, it takes every one.
  backgrounds?: readonly NameForBackground[];
};

// A camera that faces the board, with no lens, a pixel of the board for a pixel of the image.
const facing: Camera = {
  distance: 0,
  tilt: 0,
  turn: 0,
  roll: 0,
  zoom: 100,
  target: { x: 50, y: 50 },
  position: { x: 50, y: 50 },
};

// The depth of a page that faces the camera: no thickness, and a flat shape thrown down and to
// the left.
const flat: Depth = {
  lift: 0,
  thickness: 0,
  throw: { x: -24, y: 24 },
  margin: 0,
  scale: 2,
};

const none = { x: 0, y: 0, lift: 0 };

const depth: Depth = {
  lift: 84,
  thickness: 12,
  throw: { x: -92, y: -42 },
  margin: 168,
  scale: 2,
};

export const templates: readonly Template[] = [
  {
    name: "angle",
    description:
      "The screen laid back and rolled, with the title of the page near the camera.",
    camera: {
      distance: 1300,
      tilt: 48,
      turn: 0,
      roll: -22,
      zoom: 78,
      target: { x: 44, y: 30 },
      position: { x: 56, y: 40 },
    },
    depth,
    focus: 44,
    cut: 2400,
    frame: 0,
    step: none,
  },
  {
    name: "front",
    description:
      "The screen faces the camera, whole, with an even frame around it.",
    camera: facing,
    depth: {
      lift: 40,
      thickness: 0,
      throw: { x: -40, y: 40 },
      margin: 0,
      scale: 2,
    },
    focus: 50,
    cut: 2400,
    frame: 64,
    step: none,
  },
  {
    name: "isometric",
    description:
      "No lens: the lines stay side by side, as in a technical drawing.",
    camera: {
      distance: 0,
      tilt: 54,
      turn: 0,
      roll: -30,
      zoom: 70,
      target: { x: 40, y: 24 },
      position: { x: 50, y: 40 },
    },
    depth,
    focus: 44,
    cut: 2400,
    frame: 0,
    step: none,
  },
  {
    name: "close",
    description: "The camera near one part of the page, large in the image.",
    camera: {
      distance: 1300,
      tilt: 40,
      turn: 0,
      roll: -14,
      zoom: 160,
      target: { x: 50, y: 20 },
      position: { x: 50, y: 46 },
    },
    depth,
    focus: 46,
    cut: 2400,
    frame: 0,
    step: none,
  },
  {
    name: "stack",
    description:
      "Two or more pages in layers, each one above the page before it.",
    camera: {
      distance: 1600,
      tilt: 48,
      turn: 0,
      roll: -22,
      zoom: 60,
      target: { x: 48, y: 34 },
      position: { x: 52, y: 44 },
    },
    depth,
    focus: 46,
    cut: 1400,
    frame: 0,
    step: { x: 120, y: 560, lift: 80 },
  },
  {
    name: "row",
    description:
      "Three phone screens side by side, facing the camera, at stepped heights.",
    camera: facing,
    depth: flat,
    focus: 50,
    cut: 2400,
    frame: 0,
    step: none,
    board: portrait,
    stage: { band: { top: 64, bottom: 92 }, split: 72 },
    places: [
      {
        page: 0,
        window: compact,
        left: 60,
        top: 414,
        width: 300,
        height: 650,
        roll: 0,
        corner: 40,
      },
      {
        page: 1,
        window: compact,
        left: 390,
        top: 334,
        width: 300,
        height: 650,
        roll: 0,
        corner: 40,
      },
      {
        page: 2,
        window: compact,
        left: 720,
        top: 254,
        width: 300,
        height: 650,
        roll: 0,
        corner: 40,
      },
    ],
  },
  {
    name: "overlap",
    description:
      "One wide page in front of another, both facing the camera, cropped by the image.",
    camera: facing,
    depth: flat,
    focus: 50,
    cut: 2400,
    frame: 0,
    step: none,
    board: portrait,
    places: [
      { page: 0, left: 300, top: 130, width: 1240, height: 660, roll: 0 },
      { page: 1, left: 60, top: 560, width: 1240, height: 660, roll: 0 },
    ],
  },
  {
    name: "fan",
    description:
      "Three phone screens turned like a hand of cards, the middle one in front.",
    camera: facing,
    depth: flat,
    focus: 50,
    cut: 2400,
    frame: 0,
    step: none,
    board: portrait,
    stage: { band: { top: 70, bottom: 94 }, split: 76 },
    places: [
      {
        page: 1,
        window: compact,
        left: 130,
        top: 300,
        width: 360,
        height: 780,
        roll: -10,
        corner: 48,
      },
      {
        page: 2,
        window: compact,
        left: 590,
        top: 300,
        width: 360,
        height: 780,
        roll: 10,
        corner: 48,
      },
      {
        page: 0,
        window: compact,
        left: 360,
        top: 270,
        width: 360,
        height: 780,
        roll: 0,
        corner: 48,
      },
    ],
  },
  {
    name: "wall",
    description:
      "Six pages tiled on a tilted plane, in columns that run off the image.",
    camera: {
      distance: 0,
      tilt: 50,
      turn: 0,
      roll: -30,
      zoom: 50,
      target: { x: 50, y: 50 },
      position: { x: 50, y: 50 },
    },
    depth: flat,
    focus: 50,
    cut: 2400,
    frame: 0,
    step: none,
    board: { width: 3560, height: 3600 },
    // The wall fills the picture, so the lines of the grid and of the hatch would only crowd it.
    backgrounds: ["field", "split"],
    places: [
      { page: 3, left: 0, top: 400, width: 1120, height: 1500, roll: 0 },
      { page: 1, left: 0, top: 1980, width: 1120, height: 1500, roll: 0 },
      { page: 2, left: 1220, top: 0, width: 1120, height: 1500, roll: 0 },
      // The first page stands in the middle of the image.
      { page: 0, left: 1220, top: 1580, width: 1120, height: 1500, roll: 0 },
      { page: 4, left: 2440, top: 400, width: 1120, height: 1500, roll: 0 },
      { page: 5, left: 2440, top: 1980, width: 1120, height: 1500, roll: 0 },
    ],
  },
  {
    name: "pair",
    description:
      "One page twice: wide behind, and as a phone shows it in front.",
    camera: facing,
    depth: flat,
    focus: 50,
    cut: 2400,
    frame: 0,
    step: none,
    board: portrait,
    stage: { band: { top: 80, bottom: 100 }, split: 82 },
    places: [
      { page: 0, left: 300, top: 150, width: 1240, height: 860, roll: 0 },
      {
        page: 0,
        window: compact,
        left: 60,
        top: 500,
        width: 320,
        height: 700,
        roll: 0,
        corner: 44,
      },
    ],
  },
];

// How many pages a template with places shows: one for each page its places name. A template
// without places takes one page, or two and more when it has a step, so it names no number.
export const pagesFor = function pagesFor(
  template: Template,
): number | undefined {
  return template.places
    ? new Set(template.places.map((place) => place.page)).size
    : undefined;
};

// Where the picture may cut a wide page that runs off its right side: how far the cut may move
// from the edge, at most, to fall between two words, and the room kept clear on each side of
// the cut, in pixels of the page.
export const edgeMeasures = { reach: 320, room: 8 } as const;

// The colors of a scene. Every color is a step of one family of the brand.
export type ScenePart =
  "field" | "band" | "pattern" | "shade" | "guide" | "point" | "edge" | "line";

export const sceneParts: readonly { part: ScenePart; role: string }[] = [
  { part: "field", role: "The field the scene stands on." },
  {
    part: "band",
    role: "The second step of the field: the other half of a split, and the lines of the grid.",
  },
  {
    part: "pattern",
    role: "The strokes of the hatch, and the ticks of the grid.",
  },
  { part: "shade", role: "The flat shape a screen throws on the floor." },
  { part: "guide", role: "The dashed guides on the floor." },
  { part: "point", role: "The points where two guides cross." },
  {
    part: "edge",
    role: "The edge of the screen, which gives it its thickness.",
  },
  { part: "line", role: "The hairline around the screen." },
];

export const namesForFields = ["dark", "light", "bright"] as const;

export type NameForField = (typeof namesForFields)[number];

export type Step =
  50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950;

export const namesForFamilies = [
  "deep-tech-purple",
  "electric-blue",
  "digital-pink",
  "innovation-yellow",
  "slate",
] as const;

export type NameForFamily = (typeof namesForFamilies)[number];

// A family is one color of the brand. A scene stands in one family: its field, the shape a
// screen throws, the edge, the guides, the points and the background all take a step of it.
export type Family = {
  name: NameForFamily;
  description: string;
  // The step the design system names as the brand color. Slate is no brand color, and has
  // none.
  brand?: Step;
  // The step behind each color of a scene, on a dark field, on a light one, and on the bright
  // field, which stands on the brand color. Slate has no bright field.
  steps: {
    dark: Record<ScenePart, Step>;
    light: Record<ScenePart, Step>;
    bright?: Record<ScenePart, Step>;
  };
};

// The steps most families take. On a dark field the screen stands on the deep 900 and throws
// the deeper 950. On a light field it stands on the pale 100 and throws 300.
const steps = {
  dark: {
    field: 900,
    band: 800,
    pattern: 700,
    shade: 950,
    guide: 400,
    point: 300,
    edge: 600,
    line: 500,
  },
  light: {
    field: 100,
    band: 200,
    pattern: 300,
    shade: 300,
    guide: 500,
    point: 600,
    edge: 400,
    line: 300,
  },
} as const;

export const families: readonly Family[] = [
  {
    name: "deep-tech-purple",
    description: "Deep Tech Purple, the first color of the brand.",
    // The brand step of purple is its deep 900, which is its dark field already. So its bright
    // field is the lighter 700, still the purple of the brand.
    brand: 900,
    steps: {
      ...steps,
      bright: {
        field: 700,
        band: 600,
        pattern: 800,
        shade: 950,
        guide: 300,
        point: 200,
        edge: 500,
        line: 400,
      },
    },
  },
  {
    name: "electric-blue",
    description: "Electric Blue.",
    brand: 500,
    steps: {
      ...steps,
      bright: {
        field: 500,
        band: 400,
        pattern: 600,
        shade: 800,
        guide: 200,
        point: 100,
        edge: 700,
        line: 300,
      },
    },
  },
  {
    name: "digital-pink",
    description:
      "Digital Pink. Its deep steps lean to red, so its dark field is 600.",
    brand: 400,
    steps: {
      dark: {
        field: 600,
        band: 500,
        pattern: 700,
        shade: 800,
        guide: 200,
        point: 100,
        edge: 400,
        line: 400,
      },
      light: steps.light,
      bright: {
        field: 400,
        band: 300,
        pattern: 500,
        shade: 700,
        guide: 200,
        point: 100,
        edge: 600,
        line: 300,
      },
    },
  },
  {
    name: "innovation-yellow",
    description:
      "Innovation Yellow. Its dark field is the clean 400, because the deep steps turn brown.",
    brand: 300,
    // No step is deeper than 600, so no part of the scene turns brown.
    steps: {
      dark: {
        field: 400,
        band: 300,
        pattern: 500,
        shade: 500,
        guide: 600,
        point: 600,
        edge: 500,
        line: 500,
      },
      light: steps.light,
      bright: {
        field: 300,
        band: 200,
        pattern: 400,
        shade: 500,
        guide: 600,
        point: 600,
        edge: 500,
        line: 500,
      },
    },
  },
  {
    name: "slate",
    description: "Slate, the neutral of the brand.",
    steps: {
      // A dark page is slate 950, so the dark field stands one step above it, on 800.
      dark: {
        field: 800,
        band: 700,
        pattern: 600,
        shade: 900,
        guide: 400,
        point: 300,
        edge: 600,
        line: 500,
      },
      // A light page is slate 50, so the light field stands on 200, and its band is the paler
      // 100.
      light: {
        field: 200,
        band: 100,
        pattern: 300,
        shade: 400,
        guide: 500,
        point: 600,
        edge: 400,
        line: 300,
      },
    },
  },
];

// A page takes the theme of the field: a light field shows light pages, and a dark or a bright
// field shows dark ones.
export const themeForField = function themeForField(
  field: NameForField,
): "dark" | "light" {
  return field === "light" ? "light" : "dark";
};

export type Background =
  | { name: "field"; description: string }
  | {
      name: "hatch";
      description: string;
      // The band of hatch, from its top to its bottom, in percent of the height of the image.
      band: { top: number; bottom: number };
    }
  | {
      name: "grid";
      description: string;
      // How far each ruler with its ticks stands from the middle of the image, above it and
      // under it, in pixels of the devices before they are scaled.
      ruler: number;
    }
  | {
      name: "split";
      description: string;
      // Where the second step starts, in percent of the height of the image.
      at: number;
    };

export const backgrounds: readonly Background[] = [
  {
    name: "field",
    description: "One flat step of the family, with nothing drawn on it.",
  },
  {
    name: "hatch",
    description:
      "A band of the diagonal hatch across the middle, between two hairlines.",
    band: { top: 30, bottom: 70 },
  },
  {
    name: "grid",
    description:
      "The grid of the figures, with a ruler of ticks above and under the screens.",
    ruler: 240,
  },
  {
    name: "split",
    description:
      "Two steps of the field, divided by one hard line across the image.",
    at: 64,
  },
];

// The devices of the design system a background is drawn with, and how many times larger than
// on a page, as the floor of a scene is, so their lines still read in a post shown small.
export const devicesForBackgrounds: {
  utilities: Record<NameForBackground, readonly string[]>;
  scale: number;
} = {
  utilities: {
    field: [],
    hatch: ["hatch"],
    grid: ["figure-grid", "ticks"],
    split: [],
  },
  scale: 2,
};

export const namesForLooks = ["lines", "focus"] as const;

export type NameForLook = (typeof namesForLooks)[number];

// A look is how a scene shows depth. Both looks are drawn with lines, points and flat fields.
export type Look = {
  name: NameForLook;
  description: string;
  // The scene is sharp where the camera looks, and out of focus toward the far side and the
  // near side, as a lens shows it.
  hasFocus: boolean;
};

export const looks: readonly Look[] = [
  {
    name: "lines",
    description: "Lines and flat fields only, sharp everywhere.",
    hasFocus: false,
  },
  {
    name: "focus",
    description: "The same, with the far side and the near side out of focus.",
    hasFocus: true,
  },
];

// The blur of the focus look. Each step has a radius in pixels, and the place where it starts
// and where it is full, in percent from the middle of the sharp band to the edge of the canvas.
export type FocusStep = { radius: number; start: number; full: number };

export const focusSteps: readonly FocusStep[] = [
  { radius: 2, start: 56, full: 70 },
  { radius: 2, start: 68, full: 84 },
  { radius: 6, start: 82, full: 100 },
];

// The measures of a scene, each from a token of the design system. The point is a device with
// a class of its own, so it names that utility, not a variable.
export type SceneMeasure = "hairline" | "line" | "dash" | "corner" | "point";

export const sceneMeasures: readonly {
  part: SceneMeasure;
  role: string;
  variable?: string;
  utility?: string;
}[] = [
  {
    part: "hairline",
    role: "The weight of the thin line around the screen, and of the lines of a background.",
    variable: "--line-hairline",
  },
  {
    part: "line",
    role: "The weight of a guide, before the scale of the floor.",
    variable: "--line-strong",
  },
  {
    part: "dash",
    role: "One dash of a guide with the room after it. Half of it is line.",
    variable: "--line-dash",
  },
  {
    part: "corner",
    role: "The corner of a wide screen.",
    variable: "--radius-control",
  },
  {
    part: "point",
    role: "The ring where two guides cross: its size and its line.",
    utility: "point",
  },
];

// The variable that is above one where the corners take the continuous shape.
export const cornerScaleVariable = "--corner-scale";

// The template, the look, the family or the background of the given name.
export const chooseTemplate = function chooseTemplate(
  name: TemplateName,
): Template {
  const template = templates.find((candidate) => candidate.name === name);
  if (!template) {
    throw new Error(`There is no template named "${name}".`);
  }
  return template;
};

export const chooseLook = function chooseLook(name: NameForLook): Look {
  const look = looks.find((candidate) => candidate.name === name);
  if (!look) {
    throw new Error(`There is no look named "${name}".`);
  }
  return look;
};

export const chooseFamily = function chooseFamily(name: NameForFamily): Family {
  const family = families.find((candidate) => candidate.name === name);
  if (!family) {
    throw new Error(`There is no color family named "${name}".`);
  }
  return family;
};

export const chooseBackground = function chooseBackground(
  name: NameForBackground,
): Background {
  const background = backgrounds.find((candidate) => candidate.name === name);
  if (!background) {
    throw new Error(`There is no background named "${name}".`);
  }
  return background;
};

// The backgrounds a template takes: the wall takes the field and the split only.
export const backgroundsFor = function backgroundsFor(
  template: Template,
): readonly NameForBackground[] {
  return template.backgrounds ?? namesForBackgrounds;
};

// The steps of a family on a field. Slate is no brand color, so it has no bright field.
export const stepsFor = function stepsFor(
  family: Family,
  field: NameForField,
): Record<ScenePart, Step> {
  const chosen = family.steps[field];
  if (!chosen) {
    throw new Error(
      `The family "${family.name}" has no brand color, so it has no bright field.`,
    );
  }
  return chosen;
};

// The CSS variable of the design system behind one color of a scene, such as
// --color-electric-blue-900.
export const sceneVariable = function sceneVariable(
  family: Family,
  field: NameForField,
  part: ScenePart,
): string {
  return `--color-${family.name}-${String(stepsFor(family, field)[part])}`;
};
