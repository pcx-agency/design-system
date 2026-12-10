// The focus ring every part draws from the keyboard, held on, so a row can show the focus
// without one: the strong line, outside the part, in the focus color. A part adds what its own
// example needs beside it: pointer-events-none where the example would still take a press, and
// the corner of the part where its outline doesn't follow a corner of its own.
export const focusHeld =
  "outline-(length:--line-strong) outline-offset-focus outline-focus";
