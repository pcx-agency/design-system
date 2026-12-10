// The look of the One-time code, as classes, in a file with no "use client": a server component
// can use them, which it can't do with what a client module exports. The code reads them here.

// The look of one character, on top of the look of the Input, which gives it the line of a field,
// the letters and the look of an error and of a part that can't be used. A character is a square 40
// pixels on a side, the height of the Input, with the letters of the code font in the middle, in
// digits of one width. The characters of a group stand edge on edge: each one after the first steps
// back over the line of the one before it, so the two share one line, and only the two ends of the
// group have the corner of a control. Each end takes the whole corner class and gives up its inner
// side, because only the whole class carries the continuous shape of the corner, which a class for
// one side does not. The focus outline stands on the whole code, never on one character: the
// character under the keyboard shows the caret and a quiet field of the focus color, so a person
// sees where the next digit goes. A digit there is selected, so a new one takes its place, and the
// field alone shows it: a selection in the color of the page would stand as a second mark. Its
// colors are the only thing that moves, and with reduced motion they change at once.
export const oneTimeCodeClasses =
  "size-10 rounded-none px-0 text-center font-mono tabular-nums first:rounded-control first:rounded-e-none last:rounded-control last:rounded-s-none not-first:-ms-px focus-visible:bg-focus/20 selection:bg-transparent selection:text-ink motion-reduce:transition-none";

// The quiet field of the character under the keyboard, held on, for a picture of the focus
// that no keyboard holds. The character draws the same field while it has the focus.
export const oneTimeCodeCurrent = "bg-focus/20";
