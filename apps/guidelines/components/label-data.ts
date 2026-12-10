// What the Label page says about the label. The classes themselves live with the part, in the
// design system.

export const factsForLabel = [
  {
    key: "size",
    name: "Size",
    detail: "Small text, the size of the description under a field.",
  },
  {
    key: "weight",
    name: "Weight",
    detail: "Semi-bold, so it stands apart from what a person types.",
  },
  {
    key: "dim",
    name: "When disabled",
    detail: "Half as strong inside something disabled, and it takes no press.",
  },
] as const;

// The words of the short form the In use section shows, and of its read-out of the field that
// has the focus.
export const inUseForLabel = {
  title: "Project details",
  text: "The details your team and the client see about the project.",
  readout: "Field in focus",
  none: "None",
} as const;
