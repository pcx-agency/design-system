// What the Toast measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes and hands them to Sonner, and a test holds the two together, so a number here that
// the component no longer draws fails `pnpm test`. Sizes are in pixels and times in
// milliseconds.
import { layout } from "../../generated/layout.ts";

export const toastMeasures = {
  // The unit of space, which the classes of the toast count in.
  unit: layout.unit,
  // The widest a toast is. In a narrower room, and below Sonner's phone width of 600 pixels, it
  // spans the room less the edges.
  width: 384,
  // The room between the toasts and the edges of the window.
  edge: 16,
  // The room inside a toast, and between its words and its action.
  padding: 20,
  gap: 16,
  // The tile of the sign, a square, the sign inside it, and the room between the tile and
  // the words.
  tile: 28,
  mark: 16,
  tileGap: 12,
  // The close button, a square, the cross inside it, and how far the button stands in from the
  // top and from the end of the toast, as on every layer, so its cross stands on the padding.
  close: 32,
  cross: 16,
  closeInset: 12,
  // The room the words keep clear at their end, so the close button stands in a column of its
  // own and the nearest word ends 16 pixels before the cross.
  closeRoom: 32,
  // How far each toast behind the front one stands above the one before it in the closed
  // stack, and the room between two toasts in the open stack.
  stack: 16,
  // How long a toast stands before it closes on its own, as in Sonner.
  timeout: 4000,
  // How many toasts show at once, as in Sonner. The ones past it wait, hidden.
  limit: 3,
  // How long a toast takes to come in, to move in the stack and to go, as in Sonner.
  motion: 400,
  // How long the words of a new toast stay in the unseen line a screen reader is told them from.
  spoken: 1000,
  // The two exports a caller takes: the `Toaster` and `toast`.
  parts: 2,
} as const;
