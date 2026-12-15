// The breaches the pages keep today, each with its page, a piece of the breach as the check
// words it, and the reason it stands. A check lets a breach through only when its page and that
// piece match, so an exception never covers more than it names.
export type ExceptionOnRecord = {
  check: "room" | "text sizes" | "touch" | "wording";
  // A path, or every page for what stands in the frame of every page.
  page: string;
  // A piece of the breach, such as its section and the element.
  match: string;
  reason: string;
};

const fieldsByDecision =
  "Fields are 40 pixels high by decision (Input, Input group, Select, Native select).";

export const exceptionsOnRecord: readonly ExceptionOnRecord[] = [
  {
    check: "text sizes",
    page: "/components/trail",
    match: 'long: the sentence "Drag the handle to change the room."',
    reason:
      "The long trail example and its room slider stand in their structure, by decision.",
  },
  {
    check: "wording",
    page: "/brand-core",
    match: 'architecture: the sentence "Is your website failing?"',
    reason:
      "The name of a PCX product, set as a name in the brand architecture, not a sentence.",
  },
  {
    check: "wording",
    page: "/layout",
    match: 'corners: the sentence "Buttons and small controls."',
    reason:
      "Open point: the words come from the layout tokens, to reword there.",
  },
  {
    check: "wording",
    page: "/layout",
    match: 'corners: the sentence "Color fields and large shapes."',
    reason:
      "Open point: the words come from the layout tokens, to reword there.",
  },
  {
    check: "room",
    page: "/components/navigation-menu",
    match: 'bar: <div> "WorkHelpActivity"',
    reason:
      "The bar stands in the middle by its boxes. Its last item is a plain link with the padding of a trigger, and this check measures a link by its letters.",
  },
  {
    check: "room",
    page: "/components/side-bar",
    match: "collapse: the names of a list start at different edges",
    reason:
      "Each window holds its side bar in another state, so the page beside it starts where that side bar ends.",
  },
  {
    check: "room",
    page: "/typography",
    match: 'weights: <div> "Gilroy"',
    reason:
      "A specimen of type stands on the start guide of its stage, as type is set.",
  },
  {
    check: "touch",
    page: "every page",
    match: "<input input>",
    reason: fieldsByDecision,
  },
  {
    check: "touch",
    page: "every page",
    match: "<input input-group-control>",
    reason: fieldsByDecision,
  },
  {
    check: "touch",
    page: "every page",
    match: "<select native-select>",
    reason: fieldsByDecision,
  },
  {
    check: "touch",
    page: "/components/tabs",
    match: "<button tabs-trigger>",
    reason:
      "Vertical tabs stand stacked and do not grow. A pill tab in a row stands inside its list, 38 pixels high.",
  },
  {
    check: "touch",
    page: "/color",
    match: "shade-scales: <button>",
    reason: "Open point: a step of a shade scale is 26 pixels wide.",
  },
  {
    check: "touch",
    page: "/components/check",
    match: "<span check>",
    reason:
      "Check boxes side by side stand closer than 44 pixels, so their targets overlap at the edge.",
  },
  {
    check: "touch",
    page: "/components/radio-group",
    match: "<span radio-group-item>",
    reason:
      "Radios side by side stand closer than 44 pixels, so their targets overlap at the edge.",
  },
  {
    check: "touch",
    page: "/components/field",
    match: "<span ",
    reason:
      "Choices that stand stacked do not grow, so a press on one never covers the next.",
  },
  {
    check: "touch",
    page: "/components/hover-card",
    match: "<a hover-card-trigger>",
    reason:
      "The trigger of a hover card is a link in a line of words, as high as its line.",
  },
  {
    check: "touch",
    page: "/components/toggle-group",
    match: "choice: <button toggle-group-item>",
    reason:
      "The items of a column stand stacked, 32 pixels high, so a taller target would cover the item beside it.",
  },
  {
    check: "touch",
    page: "/components/toggle-group",
    match: "looks: <button toggle-group-item>",
    reason:
      "The items of a column stand stacked, 32 or 40 pixels high, so a taller target would cover the item beside it.",
  },
  {
    check: "touch",
    page: "/components/button",
    match: "colors: <button button>",
    reason:
      "The buttons of two rows of colors stand closer than 44 pixels, so their targets overlap at the edge.",
  },
  {
    check: "touch",
    page: "/components/toggle",
    match: "colors: <button toggle>",
    reason:
      "Where a narrow window wraps the line of colors, its toggles stand closer than 44 pixels, so their targets overlap at the edge.",
  },
  {
    check: "touch",
    page: "/components/button-group",
    match: "<button ",
    reason:
      "The buttons of a group are joined, so none takes room from its neighbor.",
  },
  {
    check: "touch",
    page: "/layout",
    match: "frame: <button button>",
    reason:
      "The copy buttons of the frame stand in the rows of its measures, 36 pixels high.",
  },
  {
    check: "room",
    page: "/components/combo-box",
    match: 'many: <div> "Projects in the weekly report',
    reason:
      "The hidden input of the form, from Base UI, is fixed at the corner of the window and clipped to nothing, so the measure reads it.",
  },
  {
    check: "touch",
    page: "/components/combo-box",
    match: "many: <input combo-box-chips-input>",
    reason:
      "The field of chips takes a press anywhere and moves the focus to its input.",
  },
  {
    check: "touch",
    page: "/components/calendar",
    match: "<button calendar-day>",
    reason:
      "A day of a calendar takes a press in its whole cell of 40 pixels, and the cells stand edge on edge, so a larger area would cover the day beside it.",
  },
  {
    check: "touch",
    page: "/components/one-time-code",
    match: "<input one-time-code-input>",
    reason:
      "A character of a code is a field, 40 pixels wide and high by decision. Its group takes a press above and below it, which this check doesn't count.",
  },
];

// The breaches of a page that no recorded exception covers.
export const unrecorded = function unrecorded(
  check: ExceptionOnRecord["check"],
  page: string,
  breaches: readonly string[],
) {
  return breaches.filter(
    (breach) =>
      !exceptionsOnRecord.some(
        (exception) =>
          exception.check === check &&
          (exception.page === page || exception.page === "every page") &&
          breach.includes(exception.match),
      ),
  );
};
