// The two disabled states of a small control that is on or off: the check box, the radio and the
// switch. Each page spreads them over its own empty state and sets its own flag for "on", so
// the words and the codes of the three pages stay one.
export const statesWhenDisabled = {
  off: {
    key: "disabled-off",
    name: "Disabled, off",
    description: "Half as strong, and it takes no press.",
    code: "disabled",
    isDisabled: true,
  },
  // The mark is what the control shows when it is on, such as "check", "dot" or "thumb".
  on: function on(mark: string) {
    return {
      key: "disabled-on",
      name: "Disabled, on",
      description: `The same half strength, with its fill and its ${mark}.`,
      code: "disabled",
      isDisabled: true,
    };
  },
};
