// What other parts take from the button, as classes: the press on a touch screen, the focus
// outline and the look of a part that can't be used. A part that takes a press the way a
// button does reads them from here and types none of them, the button itself included. The
// offset of the focus outline is the one of the layout tokens, as `outline-offset-focus`.
export const buttonClasses = {
  // On a touch screen the part takes a press within 44 pixels each way, whatever its height:
  // an unseen box, centered on it, is never smaller than that. The part is the frame of the
  // box, so it is `relative`.
  touch:
    "relative pointer-coarse:after:absolute pointer-coarse:after:top-1/2 pointer-coarse:after:left-1/2 pointer-coarse:after:size-full pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 pointer-coarse:after:-translate-1/2",
  // The color of the focus outline is named at all times, and only its line waits for the
  // focus. A part that animates its colors would otherwise start the outline as the ink of
  // its letters and fade to the focus color.
  focus:
    "outline-focus focus-visible:outline-(length:--line-strong) focus-visible:outline-offset-focus",
  // A part that can't be used is half as strong and takes no pointer.
  disabled: "data-disabled:pointer-events-none data-disabled:opacity-50",
} as const;
