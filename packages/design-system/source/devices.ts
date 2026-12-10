// The devices of the fingerprint look: the six things a page of PCX is drawn with, and the
// underline of emphasis. The owner accepted the six, each with its job and its rule, on a sample
// screen on 2026-12-05. Each is a utility of devices.css, so a page draws a device by naming
// its class. The job and the rule of a device are the owner's words, kept as he accepted them.

export type Device = {
  key: string;
  name: string;
  // What the device does on a page.
  job: string;
  // The one rule it keeps.
  rule: string;
  // The utility that draws it.
  utility: string;
  // The other utilities of the same device: another edge, another color or another shape.
  twins: readonly string[];
};

// The keys are kept as they are typed, so a page that holds something for each device names
// every key, and a seventh device added here is missing there until it is added.
export const devices = [
  {
    key: "hatch",
    name: "Hatch",
    job: "Fills the margins and the empty bands.",
    rule: "Never behind text",
    utility: "hatch",
    twins: ["hatch-neutral", "hatch-highlight", "hatch-frame", "frame-margins"],
  },
  {
    key: "rule",
    name: "Rule",
    job: "A solid hairline that divides blocks, edge to edge.",
    rule: "One weight",
    utility: "rule",
    twins: [],
  },
  {
    key: "dash",
    name: "Dash",
    job: "Divides rows inside a block and extends an edge as a guide.",
    rule: "One rhythm",
    utility: "dash-top",
    twins: ["dash-left", "dash-between", "dash-top-bottom", "guides"],
  },
  {
    key: "point",
    name: "Point",
    job: "Marks an exact value or the place where two guides meet.",
    rule: "A ring or a dot, always small",
    utility: "point",
    twins: ["point-dot"],
  },
  {
    key: "tick",
    name: "Tick",
    job: "Shows steps and scale along a line.",
    rule: "Only on a line that measures",
    utility: "ticks",
    twins: [],
  },
  {
    key: "grid",
    name: "Grid",
    job: "A ground for figures and diagrams.",
    rule: "Never under running text",
    utility: "figure-grid",
    twins: [],
  },
] as const satisfies readonly Device[];

// The key of a device, such as "hatch".
export type DeviceName = (typeof devices)[number]["key"];

// The underline of emphasis is no device of its own: it is the dash, under a few words.
export const underline = {
  name: "Underline",
  utility: "underline-dash",
  // The role whose color it takes.
  role: "highlight",
  // The line of the layout tokens whose weight it takes.
  weight: "strong",
} as const;

// The measures of the devices, as devices.css draws them. A test holds the two together.
export const deviceMeasures = {
  // The tile of the hatch, in pixels. It holds two strokes.
  hatch: { tile: 10 },
  // The width of a ring or a dot, and of the ring of the ground around a dot, in pixels.
  point: { size: 12, ring: 3 },
  // In units of space: the room between two strokes, and the height of a long stroke. Every
  // long stroke is the fifth.
  tick: { units: 2, height: 3, long: 5 },
  // In units of space: the size of a cell. Every strong line is the fifth.
  grid: { units: 4, strong: 5 },
  // How far the underline stands under the words, in pixels.
  underline: { offset: 3 },
} as const;
