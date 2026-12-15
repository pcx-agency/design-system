import {
  LucideArrowBigUp,
  LucideArrowDown,
  LucideArrowLeft,
  LucideArrowRight,
  LucideArrowRightToLine,
  LucideArrowUp,
  LucideCalendar,
  LucideCheck,
  LucideChevronRight,
  LucideChevronUp,
  LucideCircleArrowUpLeftExit,
  LucideCircleCheck,
  LucideCircleExclamationPoint,
  LucideCircleX,
  LucideCommand,
  LucideCornerDownLeft,
  LucideDelete,
  LucideDownload,
  LucideCopy,
  LucideEllipsis,
  LucideExclamationMark,
  LucideFilePlus,
  LucideFileText,
  LucideGlobe,
  LucideImage,
  LucideInfo,
  LucideOption,
  LucidePanelLeft,
  LucideSearch,
  LucideSettings2,
  LucideShare,
  LucideShoppingBag,
  LucideSquareTerminal,
  LucideUserRoundPlus,
  LucideX,
} from "lucide-react";
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children">;

// The small marks the components need, taken from Lucide (https://lucide.dev): this is the one
// file of the package that imports it, and it draws nothing of its own. Each mark is a line in
// the current color, so it takes the color of the text around it. The mark is hidden from screen
// readers: the part that holds it says what it means. The size comes from the part, as a `size-*`
// class, and is 16 pixels by default. Each icon is imported by its name with the prefix Lucide,
// so it never reads as a part of the package of the same name, such as the Check or the Calendar.
//
// The line of an icon is fixed by its rendered size: 1.5 pixels at 16 and at 20, and 2 pixels
// at 24 (`iconMeasures`). The stylesheet of the components draws that rule, because the size
// comes from a class that only the browser resolves. The props here give the line at any other
// size: the set's 1.5 on a grid of 16, which on Lucide's grid of 24 is 1.5 times 24 over 16, and
// it scales with the mark there. A part that passes a line of its own, as the Check passes 2,
// keeps it only at such a size.
const strokeInSet = 1.5;
const sizeInSet = 16;
const lucideSize = 24;

const propsMark = {
  "size": sizeInSet,
  "stroke": "currentColor",
  "strokeWidth": (strokeInSet * lucideSize) / sizeInSet,
  "strokeLinecap": "round",
  "strokeLinejoin": "round",
  "aria-hidden": true,
} as const;

// The props a mark draws with: its own, then the caller's. A part that passes a line of its own,
// as the Check passes 2, gives it on the set's grid of 16, so the line is scaled to Lucide's grid
// and draws as wide as the part asks.
const propsFrom = function propsFrom(
  own: typeof propsMark,
  { strokeWidth, ...props }: IconProps,
) {
  return strokeWidth === undefined
    ? { ...own, ...props }
    : {
        ...own,
        ...props,
        strokeWidth: (Number(strokeWidth) * lucideSize) / sizeInSet,
      };
};

// A check, for a choice that is on.
export const IconCheck = function IconCheck(props: IconProps) {
  return <LucideCheck {...propsFrom(propsMark, props)} />;
};

// A chevron that points to the end, for a row that opens more.
export const IconChevron = function IconChevron(props: IconProps) {
  return <LucideChevronRight {...propsFrom(propsMark, props)} />;
};

// A cross, for the button that closes a layer.
export const IconClose = function IconClose(props: IconProps) {
  return <LucideX {...propsFrom(propsMark, props)} />;
};

// Three dots, for the steps that a row of links leaves out, and for more actions. Lucide draws
// each dot as a small circle, so a dot is wider than the line by the circle: about 2.8 pixels
// across at 16 pixels, more than the 2 pixels the heavier stroke once gave it. The dots take the
// line of every mark, and still read as dots and not as specks.
export const IconMore = function IconMore(props: IconProps) {
  return <LucideEllipsis {...propsFrom(propsMark, props)} />;
};

// A lens, for a field that searches.
export const IconSearch = function IconSearch(props: IconProps) {
  return <LucideSearch {...propsFrom(propsMark, props)} />;
};

// A window with a bar at its side, for the button that opens and closes a side bar.
export const IconPanel = function IconPanel(props: IconProps) {
  return <LucidePanelLeft {...propsFrom(propsMark, props)} />;
};

// A sheet of a calendar, for the button that opens a date picker.
export const IconCalendar = function IconCalendar(props: IconProps) {
  return <LucideCalendar {...propsFrom(propsMark, props)} />;
};

// A page with a folded corner and a plus on it, for the action that adds a page.
export const IconNewPage = function IconNewPage(props: IconProps) {
  return <LucideFilePlus {...propsFrom(propsMark, props)} />;
};

// An arrow that rises out of an open box, for the action that shares a thing with others.
export const IconShare = function IconShare(props: IconProps) {
  return <LucideShare {...propsFrom(propsMark, props)} />;
};

// An arrow that comes down into a tray, for the action that exports files to the computer.
export const IconExport = function IconExport(props: IconProps) {
  return <LucideDownload {...propsFrom(propsMark, props)} />;
};

// Two sheets, one over the other, for the action that copies, such as the copy of a block of
// code.
export const IconCopy = function IconCopy(props: IconProps) {
  return <LucideCopy {...propsFrom(propsMark, props)} />;
};

// A person with a plus beside them, for the action that invites a person to the team.
export const IconInvite = function IconInvite(props: IconProps) {
  return <LucideUserRoundPlus {...propsFrom(propsMark, props)} />;
};

// Two sliders, each with its knob, for the action that opens the settings.
export const IconSettings = function IconSettings(props: IconProps) {
  return <LucideSettings2 {...propsFrom(propsMark, props)} />;
};

// A globe with its lines, for a website, such as a project of the team that is a website.
export const IconGlobe = function IconGlobe(props: IconProps) {
  return <LucideGlobe {...propsFrom(propsMark, props)} />;
};

// A shopping bag with its handle, for an online store, such as a project that sells online.
export const IconBag = function IconBag(props: IconProps) {
  return <LucideShoppingBag {...propsFrom(propsMark, props)} />;
};

// A page with a folded corner and lines of words, for a document or a page of a website.
export const IconFile = function IconFile(props: IconProps) {
  return <LucideFileText {...propsFrom(propsMark, props)} />;
};

// A frame with a sun and a hill, for a picture, such as a layout of a page saved as a picture.
export const IconPicture = function IconPicture(props: IconProps) {
  return <LucideImage {...propsFrom(propsMark, props)} />;
};

// A window with a prompt in it, for a terminal, such as the output of a command.
export const IconTerminal = function IconTerminal(props: IconProps) {
  return <LucideSquareTerminal {...propsFrom(propsMark, props)} />;
};

// The marks of a status are one circle with a sign inside, and the sign is what tells them
// apart, so a status never leans on color alone: a cross for an error, a mark of exclamation
// for a warning, a check for a success and the letter of a note for a note. No status is a
// triangle.

// A circle with a cross, for the message of an error.
export const IconError = function IconError(props: IconProps) {
  return <LucideCircleX {...propsFrom(propsMark, props)} />;
};

// A circle with a mark of exclamation, for the message of a warning.
export const IconWarning = function IconWarning(props: IconProps) {
  return <LucideCircleExclamationPoint {...propsFrom(propsMark, props)} />;
};

// A circle with a check, for the message of a success.
export const IconSuccess = function IconSuccess(props: IconProps) {
  return <LucideCircleCheck {...propsFrom(propsMark, props)} />;
};

// A circle with the letter of a note, for the message of a note.
export const IconNote = function IconNote(props: IconProps) {
  return <LucideInfo {...propsFrom(propsMark, props)} />;
};

// The sign of a status alone, without the circle, for a part that draws the status in a tile:
// the tile is the shape, so a circle in it would be a shape inside a shape. The line given is
// heavier than a mark's, 2 on the grid of 16 and not 1.5, because the sign stands alone on a
// field of color. At 16, 20 or 24 pixels the rule of the stylesheet draws its line instead.
const strokeInSign = 2;
const propsSign = {
  ...propsMark,
  strokeWidth: (strokeInSign * lucideSize) / sizeInSet,
} as const;

// A cross, for the tile of an error.
export const IconSignError = function IconSignError(props: IconProps) {
  return <LucideX {...propsFrom(propsSign, props)} />;
};

// A mark of exclamation, for the tile of a warning.
export const IconSignWarning = function IconSignWarning(props: IconProps) {
  return <LucideExclamationMark {...propsFrom(propsSign, props)} />;
};

// A check, for the tile of a success.
export const IconSignSuccess = function IconSignSuccess(props: IconProps) {
  return <LucideCheck {...propsFrom(propsSign, props)} />;
};

// The letter of a note, for the tile of a note. Lucide has no letter i with its dot alone, so the
// mark of exclamation is turned over: its dot stands on top and its line below, as an i.
export const IconSignNote = function IconSignNote(props: IconProps) {
  return (
    <LucideExclamationMark
      {...propsFrom(propsSign, props)}
      style={{ rotate: "180deg", ...props.style }}
    />
  );
};

// The signs of the keys, which the Key draws in place of a word. A font draws these signs thin
// and small, and each system draws them from another font, or not at all, so the set draws them
// as it draws every mark, in the box of 16 with the line of a mark.

// Four loops around a square, for the Command key of a Mac.
export const IconKeyCommand = function IconKeyCommand(props: IconProps) {
  return <LucideCommand {...propsFrom(propsMark, props)} />;
};

// A hollow arrow that points up, for the Shift key.
export const IconKeyShift = function IconKeyShift(props: IconProps) {
  return <LucideArrowBigUp {...propsFrom(propsMark, props)} />;
};

// A line that turns down from the top to the bottom, beside a short line at the top, for the
// Option key.
export const IconKeyOption = function IconKeyOption(props: IconProps) {
  return <LucideOption {...propsFrom(propsMark, props)} />;
};

// A chevron that points up, for the Control key.
export const IconKeyControl = function IconKeyControl(props: IconProps) {
  return <LucideChevronUp {...propsFrom(propsMark, props)} />;
};

// A line that comes down and turns back to the start, with its arrow, for the Enter key.
export const IconKeyEnter = function IconKeyEnter(props: IconProps) {
  return <LucideCornerDownLeft {...propsFrom(propsMark, props)} />;
};

// A key that points to the start, with a cross in it, for the Backspace key.
export const IconKeyBackspace = function IconKeyBackspace(props: IconProps) {
  return <LucideDelete {...propsFrom(propsMark, props)} />;
};

// An arrow that points to the end, up against a bar, for the Tab key.
export const IconKeyTab = function IconKeyTab(props: IconProps) {
  return <LucideArrowRightToLine {...propsFrom(propsMark, props)} />;
};

// A broken circle, with an arrow out of its gap to the top start corner, for the Escape key.
export const IconKeyEscape = function IconKeyEscape(props: IconProps) {
  return <LucideCircleArrowUpLeftExit {...propsFrom(propsMark, props)} />;
};

// An arrow that points up, for the Up arrow key.
export const IconKeyUp = function IconKeyUp(props: IconProps) {
  return <LucideArrowUp {...propsFrom(propsMark, props)} />;
};

// An arrow that points down, for the Down arrow key.
export const IconKeyDown = function IconKeyDown(props: IconProps) {
  return <LucideArrowDown {...propsFrom(propsMark, props)} />;
};

// An arrow that points to the left, for the Left arrow key.
export const IconKeyLeft = function IconKeyLeft(props: IconProps) {
  return <LucideArrowLeft {...propsFrom(propsMark, props)} />;
};

// An arrow that points to the right, for the Right arrow key.
export const IconKeyRight = function IconKeyRight(props: IconProps) {
  return <LucideArrowRight {...propsFrom(propsMark, props)} />;
};
