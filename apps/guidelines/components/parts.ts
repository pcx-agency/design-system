import { inWords } from "./opening-facts";

// The parts the design system holds so far, in alphabetical order by name. The ID is the
// last part of the path of the page of a part.
export const parts = [
  {
    id: "accordion",
    name: "Accordion",
    note: "Questions that open to their answers, one at a time or many.",
  },
  {
    id: "alert",
    name: "Alert",
    note: "A message in the page about how something went, in four statuses.",
  },
  {
    id: "alert-dialog",
    name: "Alert dialog",
    note: "A dialog for a choice a person must make.",
  },
  {
    id: "aspect-ratio",
    name: "Aspect ratio",
    note: "A box that keeps its shape at every width.",
  },
  {
    id: "avatar",
    name: "Avatar",
    note: "The picture of a person, or the first letter of the name, in three sizes.",
  },
  {
    id: "badge",
    name: "Badge",
    note: "A small label for a state or a kind. Three looks in seven colors.",
  },
  {
    id: "button",
    name: "Button",
    note: "An action. Five looks in seven colors, and three sizes.",
  },
  {
    id: "button-group",
    name: "Button group",
    note: "Buttons that belong together, joined into one shape.",
  },
  {
    id: "calendar",
    name: "Calendar",
    note: "A month of days to pick one day or a range, with a date picker.",
  },
  {
    id: "card",
    name: "Card",
    note: "A quiet frame around one thing, alone or in a group that shares lines.",
  },
  {
    id: "carousel",
    name: "Carousel",
    note: "Slides that move one at a time, by button, key or finger.",
  },
  {
    id: "chart",
    name: "Chart",
    note: "Figures drawn as bars, lines or areas, in the colors of the brand.",
  },
  {
    id: "check",
    name: "Check box",
    note: "A box for a choice that is on or off, in seven colors.",
  },
  {
    id: "code-block",
    name: "Code block",
    note: "Code in color, with a copy button, line numbers and marked lines.",
  },
  {
    id: "collapsible",
    name: "Collapsible",
    note: "A panel that opens and closes, with no look of its own.",
  },
  {
    id: "combo-box",
    name: "Combo box",
    note: "A field that filters a list as a person types, for one choice or many.",
  },
  {
    id: "command",
    name: "Command",
    note: "A list of actions a person searches by typing, alone or in a dialog.",
  },
  {
    id: "context-menu",
    name: "Context menu",
    note: "The menu of a pointer, opened by a right-click or a long press.",
  },
  {
    id: "dialog",
    name: "Dialog",
    note: "A surface that takes the page over, for one task.",
  },
  {
    id: "drawer",
    name: "Drawer",
    note: "A surface from an edge of the window that follows the finger.",
  },
  {
    id: "empty",
    name: "Empty",
    note: "What a place shows when it holds nothing yet, with a way forward.",
  },
  {
    id: "field",
    name: "Field",
    note: "A control with its label, its description and its status.",
  },
  {
    id: "hint",
    name: "Hint",
    note: "A few words for a pointer or a keyboard.",
  },
  {
    id: "hover-card",
    name: "Hover card",
    note: "A preview of where a link leads.",
  },
  {
    id: "input",
    name: "Input",
    note: "A field for one line of text, such as a name.",
  },
  {
    id: "input-group",
    name: "Input group",
    note: "One line around an input and what stands beside it.",
  },
  {
    id: "item",
    name: "Item",
    note: "A row for one thing: a mark, its words and an action.",
  },
  {
    id: "key",
    name: "Key",
    note: "A key of the keyboard, to show a shortcut in words.",
  },
  {
    id: "label",
    name: "Label",
    note: "The name of a control, tied to it for a press.",
  },
  {
    id: "marker",
    name: "Marker",
    note: "A few words on a wash of one color, inside a dashed line.",
  },
  {
    id: "menu",
    name: "Menu",
    note: "A list of actions that opens from a button.",
  },
  {
    id: "menu-bar",
    name: "Menu bar",
    note: "A row of menus at the top of a tool, as in a desktop application.",
  },
  {
    id: "multi-line-input",
    name: "Multi-line input",
    note: "A field for several lines of text, such as a brief.",
  },
  {
    id: "native-select",
    name: "Native select",
    note: "The browser's own list of choices, in the look of a field.",
  },
  {
    id: "navigation-menu",
    name: "Navigation menu",
    note: "A bar of links and triggers for the main pages of a website.",
  },
  {
    id: "one-time-code",
    name: "One-time code",
    note: "A code typed one character at a time, in boxes that share lines.",
  },
  {
    id: "pagination",
    name: "Pagination",
    note: "Links to the pages of a long list.",
  },
  {
    id: "pop-up",
    name: "Pop-up",
    note: "A panel that opens beside any element.",
  },
  {
    id: "progress",
    name: "Progress",
    note: "A line that fills as a task moves forward, in seven colors.",
  },
  {
    id: "radio-group",
    name: "Radio group",
    note: "One choice out of a few, in seven colors.",
  },
  {
    id: "resizable",
    name: "Resizable",
    note: "Panels side by side, with a line between them that a person drags.",
  },
  {
    id: "scroll-area",
    name: "Scroll area",
    note: "Content that scrolls inside its own room, with a quiet bar.",
  },
  {
    id: "select",
    name: "Select",
    note: "One choice from a list that opens.",
  },
  {
    id: "separator",
    name: "Separator",
    note: "A hairline between two things, solid or dashed.",
  },
  {
    id: "sheet",
    name: "Sheet",
    note: "A dialog at an edge of the window.",
  },
  {
    id: "side-bar",
    name: "Side bar",
    note: "The navigation of a tool at the side of the window.",
  },
  {
    id: "skeleton",
    name: "Skeleton",
    note: "The shape of content that is still loading, drawn in quiet fields.",
  },
  {
    id: "slider",
    name: "Slider",
    note: "A value on a track, with one thumb or two.",
  },
  {
    id: "spinner",
    name: "Spinner",
    note: "A small turning mark that says a short wait is on.",
  },
  {
    id: "switch",
    name: "Switch",
    note: "A setting that is on or off, at once.",
  },
  {
    id: "table",
    name: "Table",
    note: "Rows and columns of facts, with headings that can sort.",
  },
  {
    id: "tabs",
    name: "Tabs",
    note: "A row of tabs that shows one panel at a time.",
  },
  {
    id: "toast",
    name: "Toast",
    note: "A short message that appears at the edge and goes.",
  },
  {
    id: "toggle",
    name: "Toggle",
    note: "A button with two states, on and off.",
  },
  {
    id: "toggle-group",
    name: "Toggle group",
    note: "Toggles that belong together, with one choice or many.",
  },
  {
    id: "trail",
    name: "Trail",
    note: "The pages above the current one, as a row of links.",
  },
] as const;

// The number of parts the package plans to hold.
export const partsPlanned = 54;

// A count the way the writing rules show it: in digits when it is even or 5, and as a word
// when it is not.
export const countOf = function countOf(total: number): string {
  return total % 2 === 0 || total === 5 ? String(total) : inWords(total);
};
