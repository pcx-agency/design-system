import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children">;

// The small marks the components need, drawn here so the package doesn't choose an icon
// set before the owner does. Each one is a line in the current color, so it takes the color of
// the text around it. The mark is hidden from screen readers: the part that holds it says what
// it means. The size comes from the part, as a `size-*` class, and is 16 pixels by default.
const propsMark = {
  "width": 16,
  "height": 16,
  "viewBox": "0 0 16 16",
  "fill": "none",
  "stroke": "currentColor",
  "strokeWidth": 1.5,
  "strokeLinecap": "round",
  "strokeLinejoin": "round",
  "aria-hidden": true,
} as const;

// A check, for a choice that is on.
export const IconCheck = function IconCheck(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <path d="M3 8.5 6.5 12 13 4.5" />
    </svg>
  );
};

// A chevron that points to the end, for a row that opens more.
export const IconChevron = function IconChevron(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <path d="M6 3.5 10.5 8 6 12.5" />
    </svg>
  );
};

// A cross, for the button that closes a layer.
export const IconClose = function IconClose(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <path d="m4 4 8 8M12 4l-8 8" />
    </svg>
  );
};

// Three dots, for the steps that a row of links leaves out, and for more actions. Each dot is a
// line of no length, which the round cap draws as a circle as wide as the stroke, so the stroke
// is the size of a dot. At the stroke of the other marks a dot would be a pixel and a half across
// and read as a speck, so the dots take a stroke of 2, and are 2 pixels across.
export const IconMore = function IconMore(props: IconProps) {
  return (
    <svg {...propsMark} strokeWidth={2} {...props}>
      <path d="M3 8h.01M8 8h.01M13 8h.01" />
    </svg>
  );
};

// A lens, for a field that searches.
export const IconSearch = function IconSearch(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <circle cx="7" cy="7" r="4.25" />
      <path d="m10.25 10.25 3 3" />
    </svg>
  );
};

// A window with a bar at its side, for the button that opens and closes a side bar.
export const IconPanel = function IconPanel(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <rect x="2.25" y="3.25" width="11.5" height="9.5" rx="1.5" />
      <path d="M6.25 3.25v9.5" />
    </svg>
  );
};

// A sheet of a calendar, for the button that opens a date picker.
export const IconCalendar = function IconCalendar(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <rect x="2.25" y="3.25" width="11.5" height="10.5" rx="1.5" />
      <path d="M2.25 6.75h11.5M5.5 1.75v3M10.5 1.75v3" />
    </svg>
  );
};

// A page with a folded corner and a plus on it, for the action that adds a page.
export const IconNewPage = function IconNewPage(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <path d="M9.25 1.75h-4.5a1.5 1.5 0 0 0-1.5 1.5v9.5a1.5 1.5 0 0 0 1.5 1.5h6.5a1.5 1.5 0 0 0 1.5-1.5v-7.5zM9.25 1.75v3.5h3.5M8 7.5v4M6 9.5h4" />
    </svg>
  );
};

// An arrow that rises out of an open box, for the action that shares a thing with others.
export const IconShare = function IconShare(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <path d="M8 1.75v7.5M5.25 4.5 8 1.75l2.75 2.75M5.5 6.75h-1.25a1.5 1.5 0 0 0-1.5 1.5v4a1.5 1.5 0 0 0 1.5 1.5h7.5a1.5 1.5 0 0 0 1.5-1.5v-4a1.5 1.5 0 0 0-1.5-1.5h-1.25" />
    </svg>
  );
};

// An arrow that comes down into a tray, for the action that exports files to the computer.
export const IconExport = function IconExport(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <path d="M8 2.25v7.5M5.25 7 8 9.75 10.75 7M2.75 10.25v1.75a1.5 1.5 0 0 0 1.5 1.5h7.5a1.5 1.5 0 0 0 1.5-1.5v-1.75" />
    </svg>
  );
};

// A person with a plus beside the head, for the action that invites a person to the team.
export const IconInvite = function IconInvite(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <circle cx="6" cy="5.25" r="2.5" />
      <path d="M1.75 13.5a4.25 4.25 0 0 1 8.5 0M12.5 3.75v3.5M10.75 5.5h3.5" />
    </svg>
  );
};

// Two sliders, each with its knob, for the action that opens the settings.
export const IconSettings = function IconSettings(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <path d="M2.25 5H8M12 5h1.75M2.25 11H4M8 11h5.75" />
      <circle cx="10" cy="5" r="2" />
      <circle cx="6" cy="11" r="2" />
    </svg>
  );
};

// A globe with its lines, for a website, such as a project of the team that is a website.
export const IconGlobe = function IconGlobe(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <circle cx="8" cy="8" r="6.25" />
      <path d="M1.75 8h12.5M8 1.75c-1.6 1.7-2.4 3.78-2.4 6.25s.8 4.55 2.4 6.25M8 1.75c1.6 1.7 2.4 3.78 2.4 6.25s-.8 4.55-2.4 6.25" />
    </svg>
  );
};

// A shopping bag with its handle, for an online store, such as a project that sells online.
export const IconBag = function IconBag(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <rect x="2.75" y="5.25" width="10.5" height="8.5" rx="1.5" />
      <path d="M5.5 7.5V4.75a2.5 2.5 0 0 1 5 0V7.5" />
    </svg>
  );
};

// A page with a folded corner and two lines of words, for a document or a page of a website.
export const IconFile = function IconFile(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <path d="M9.25 1.75h-4.5a1.5 1.5 0 0 0-1.5 1.5v9.5a1.5 1.5 0 0 0 1.5 1.5h6.5a1.5 1.5 0 0 0 1.5-1.5v-7.5zM9.25 1.75v3.5h3.5M6 8.5h4M6 11h2.5" />
    </svg>
  );
};

// A frame with a sun and a hill, for a picture, such as a layout of a page saved as a picture.
export const IconPicture = function IconPicture(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <rect x="2.25" y="2.75" width="11.5" height="10.5" rx="1.5" />
      <circle cx="5.75" cy="6.25" r="1.25" />
      <path d="m13.75 10.25-2.47-2.47a1 1 0 0 0-1.41 0L4.25 13.25" />
    </svg>
  );
};

// The marks of a status are one circle with a sign inside, and the sign is what tells them
// apart, so a status never leans on color alone: a cross for an error, a mark of exclamation
// for a warning, a check for a success and the letter of a note for a note.

// A circle with a cross, for the message of an error.
export const IconError = function IconError(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <circle cx="8" cy="8" r="6.25" />
      <path d="m5.75 5.75 4.5 4.5M10.25 5.75l-4.5 4.5" />
    </svg>
  );
};

// A circle with a mark of exclamation, for the message of a warning.
export const IconWarning = function IconWarning(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <circle cx="8" cy="8" r="6.25" />
      <path d="M8 5v3.5M8 11h.01" />
    </svg>
  );
};

// A circle with a check, for the message of a success.
export const IconSuccess = function IconSuccess(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <circle cx="8" cy="8" r="6.25" />
      <path d="M5.25 8.25 7.25 10.25 10.75 6" />
    </svg>
  );
};

// A circle with the letter of a note, for the message of a note.
export const IconNote = function IconNote(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <circle cx="8" cy="8" r="6.25" />
      <path d="M8 7.5V11M8 5h.01" />
    </svg>
  );
};

// The sign of a status alone, without the circle, for a part that draws the status in a tile:
// the tile is the shape, so a circle in it would be a shape inside a shape. The line is heavier
// than a mark's, because the sign stands alone on a field of color.
const propsSign = { ...propsMark, strokeWidth: 2 } as const;

// A cross, for the tile of an error.
export const IconSignError = function IconSignError(props: IconProps) {
  return (
    <svg {...propsSign} {...props}>
      <path d="m4.25 4.25 7.5 7.5M11.75 4.25l-7.5 7.5" />
    </svg>
  );
};

// A mark of exclamation, for the tile of a warning.
export const IconSignWarning = function IconSignWarning(props: IconProps) {
  return (
    <svg {...propsSign} {...props}>
      <path d="M8 3.25v5.5M8 12.5h.01" />
    </svg>
  );
};

// A check, for the tile of a success.
export const IconSignSuccess = function IconSignSuccess(props: IconProps) {
  return (
    <svg {...propsSign} {...props}>
      <path d="M3.25 8.5 6.5 11.75 12.75 4.5" />
    </svg>
  );
};

// The letter of a note, for the tile of a note.
export const IconSignNote = function IconSignNote(props: IconProps) {
  return (
    <svg {...propsSign} {...props}>
      <path d="M8 7.25v5.5M8 3.5h.01" />
    </svg>
  );
};

// The signs of the keys, which the Key draws in place of a word. A font draws these signs thin
// and small, and each system draws them from another font, or not at all, so the set draws them
// as it draws every mark. A sign stands about 10 pixels tall in its box of 16, the height of a
// capital of the code font beside it.

// Four loops around a square, for the Command key of a Mac.
export const IconKeyCommand = function IconKeyCommand(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <path d="M9.75 4.5v7a1.75 1.75 0 1 0 1.75-1.75h-7a1.75 1.75 0 1 0 1.75 1.75v-7a1.75 1.75 0 1 0-1.75 1.75h7a1.75 1.75 0 1 0-1.75-1.75" />
    </svg>
  );
};

// A hollow arrow that points up, for the Shift key.
export const IconKeyShift = function IconKeyShift(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <path d="M8 2.75 13 8.25h-2.75v5h-4.5v-5H3z" />
    </svg>
  );
};

// A line that turns down from the top to the bottom, beside a short line at the top, for the
// Option key.
export const IconKeyOption = function IconKeyOption(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <path d="M2.75 3.25h3.5l3.5 9.5h3.5M9.5 3.25h3.75" />
    </svg>
  );
};

// A chevron that points up, for the Control key.
export const IconKeyControl = function IconKeyControl(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <path d="M3.25 10.5 8 5l4.75 5.5" />
    </svg>
  );
};

// A line that comes down and turns back to the start, with its arrow, for the Enter key.
export const IconKeyEnter = function IconKeyEnter(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <path d="M13.25 3.25V8a1.5 1.5 0 0 1-1.5 1.5h-9M5.75 6.5l-3 3 3 3" />
    </svg>
  );
};

// A key that points to the start, with a cross in it, for the Backspace key.
export const IconKeyBackspace = function IconKeyBackspace(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <path d="M5.5 3.25h7a1.5 1.5 0 0 1 1.5 1.5v6.5a1.5 1.5 0 0 1-1.5 1.5h-7L2 8zM7.75 6l4 4M11.75 6l-4 4" />
    </svg>
  );
};

// An arrow that points to the end, up against a bar, for the Tab key.
export const IconKeyTab = function IconKeyTab(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <path d="M2.75 8h8.5M8 4.75 11.25 8 8 11.25M13.25 3.25v9.5" />
    </svg>
  );
};

// A broken circle, with an arrow out of its gap to the top start corner, for the Escape key.
export const IconKeyEscape = function IconKeyEscape(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <path d="M8.75 3.75a4.75 4.75 0 1 1-5 5M2.75 6V2.75H6M3 3l5 5" />
    </svg>
  );
};

// An arrow that points up, for the Up arrow key.
export const IconKeyUp = function IconKeyUp(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <path d="M8 13.25V2.75M3.75 7 8 2.75 12.25 7" />
    </svg>
  );
};

// An arrow that points down, for the Down arrow key.
export const IconKeyDown = function IconKeyDown(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <path d="M8 2.75v10.5M3.75 9 8 13.25 12.25 9" />
    </svg>
  );
};

// An arrow that points to the left, for the Left arrow key.
export const IconKeyLeft = function IconKeyLeft(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <path d="M13.25 8H2.75M7 3.75 2.75 8 7 12.25" />
    </svg>
  );
};

// An arrow that points to the right, for the Right arrow key.
export const IconKeyRight = function IconKeyRight(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <path d="M2.75 8h10.5M9 3.75 13.25 8 9 12.25" />
    </svg>
  );
};
