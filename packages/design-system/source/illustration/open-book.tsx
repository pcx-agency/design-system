import { IllustrationDrawing } from "./drawing.tsx";
import type { IllustrationProps } from "./drawing.tsx";
import { openBook } from "./open-book-drawing.ts";

// An open book, its ribbon out of the gutter, on the platform of the illustrations.
export const OpenBook = function OpenBook(props: IllustrationProps) {
  return <IllustrationDrawing drawing={openBook} {...props} />;
};
