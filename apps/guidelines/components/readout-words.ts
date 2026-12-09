// The words of the read-outs, so every page names the same thing the same way.
export const readoutWords = {
  // The value of a read-out before a person has used the example.
  none: "None yet",
  // The same, on the pages whose read-out names a thing done or an answer given.
  nothing: "Nothing yet",
  // The same, on the page whose read-out names the time a form was saved.
  notYet: "Not yet",
  // The labels of a read-out that names the last thing a person did.
  row: "Last row chosen",
  side: "Last side opened",
  width: "Last width opened",
  edge: "Last edge opened",
  alignment: "Last alignment opened",
} as const;
