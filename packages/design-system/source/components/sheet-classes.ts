// The sizes of the Sheet, shared with the Drawer, as classes, in a file with no "use client": a
// server component can use them, which it can't do with what a client module exports.

// The sizes of an edge surface, shared with the Drawer, which stands at the same edges. At the
// left or the right it is three quarters of the window wide and at most 384 pixels. At the top
// or the bottom it is never taller than the window less 64 pixels, and with snap points the
// Drawer is that tall. The room inside is 24 pixels, and a surface that reaches the bottom of
// the window keeps its last line clear of the home bar of a phone. One that reaches the top
// keeps its first line clear of the notch, on a page that draws under it (`viewport-fit=cover`).
//
// At the top or the bottom the surface is as wide as the window and at most 640 pixels, the
// width of the widest phone, and it stands in the middle of its edge. So on a wide window the
// surface is as wide as what it holds needs, the page shows at both sides of it, and no empty
// ground is left inside it. It has a line at each side. It reaches one pixel past each side of
// its window (`-inset-x-px`), so where it is as wide as the window those two lines stand out
// of sight, and a phone shows the surface from edge to edge as before. The automatic margins
// put it in the middle once the window is wider than it.
export const sheetClasses = {
  width: "w-3/4 max-w-96",
  height: "max-h-[calc(100dvh-(--spacing(16)))]",
  heightFull: "h-[calc(100dvh-(--spacing(16)))]",
  span: "-inset-x-px mx-auto max-w-160 border-x",
  room: "p-6",
  homeBar: "pb-[calc(--spacing(6)+env(safe-area-inset-bottom))]",
  notch: "pt-[calc(--spacing(6)+env(safe-area-inset-top))]",
} as const;
