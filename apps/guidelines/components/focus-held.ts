// The focus ring every part draws from the keyboard, held on, so a row can show the focus
// without one: the strong line, outside the part, in the focus color. A part adds what its own
// example needs beside it: pointer-events-none where the example would still take a press, and
// the corner of the part where its outline doesn't follow a corner of its own.
export const focusHeld =
  "outline-(length:--line-strong) outline-offset-focus outline-focus";

// The wash an outline button keeps while what it opens is open, or under the pointer: the ink
// of the button at the quiet strength, so a picture of the state draws what the part draws.
export const quietWash = "bg-(color:--button-ink)/quiet";
