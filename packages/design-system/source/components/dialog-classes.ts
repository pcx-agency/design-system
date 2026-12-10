// The classes of the Dialog, which the Alert dialog takes too, in a file with no "use client": a
// server component can use them, which it can't do with what a client module exports.

// What the Dialog and the Alert dialog share beyond `layerClasses`: where the popup stands, how
// big it is, and how it moves. The Alert dialog takes these from here, so the two never drift.
//
// The popup stands in the middle of the window with no transform (`inset-0 m-auto h-fit`), so
// the motion owns the translate. It is as wide as the window less 16 pixels each side and at
// most as wide as its width says, and never taller than the window less 16 pixels each side.
// Its words scroll inside it when they are longer: in its body where it has one, and as a whole
// where it has none. It has 24 pixels of padding and 16 between its blocks.
//
// The width is no part of the popup, so a dialog picks one of three: 384 pixels for one short
// choice or one field, 448 for a form, and 640 for a list or content in two columns, the same
// measure a surface from the top or the bottom takes in the Sheet. The Alert dialog takes the
// default and no other, because a question is short. Each class stands written out in full, so
// Tailwind finds it.
//
// Its blocks stand in a column of a flex box, never in a grid: Safari on a phone stretches a
// grid that is placed this way to its tallest, whatever `h-fit` says, and leaves the dialog as
// tall as the window with empty room in its middle. A flex box keeps the height of its blocks.
//
// It fades and rises 4 pixels. With reduced motion it only appears.
export const classesForDialog = {
  popup:
    "fixed inset-0 z-50 m-auto flex h-fit max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] flex-col gap-4 overflow-y-auto overscroll-contain rounded-control border p-6",
  widths: {
    small: "max-w-sm",
    default: "max-w-md",
    large: "max-w-160",
  },
  motion:
    "transition-[opacity,translate] duration-motion motion-reduce:transition-none data-starting-style:translate-y-1 data-starting-style:opacity-0 data-ending-style:translate-y-1 data-ending-style:opacity-0",
  // The actions stand 32 pixels under the last element: the gap of the dialog and 16 more. So
  // they read as the end of the dialog, and not as one more line of what stands above them.
  footer: "mt-4",
} as const;
