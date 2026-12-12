import type { ReactNode } from "react";

import type { Shot } from "./cinematic-data";
import { CinematicImage } from "./cinematic-image";

// The blocks of the Cinematic page that show pictures side by side: a strip that names the block,
// as the Library of the Illustration page does, then the pictures in a row. Each picture fills
// its cell edge to edge, so the lines of the cell are its frame, and its name and one line stand
// in a cell of their own under it.

type CinematicStripProps = {
  id: string;
  title: string;
  // A few words at the end of the strip.
  note: string;
  children: ReactNode;
};

export const CinematicStrip = function CinematicStrip({
  id,
  title,
  note,
  children,
}: CinematicStripProps) {
  return (
    <section id={id} className="rule" aria-labelledby={`${id}-title`}>
      <div className="flex h-14 items-center justify-between gap-4 px-frame-padding">
        <h2 id={`${id}-title`} className="label text-ink">
          {title}
        </h2>
        <p className="label max-phone:hidden">{note}</p>
      </div>
      {children}
    </section>
  );
};

// The columns of a row of pictures, on a wide window, a tablet and a phone.
const columnsFor = {
  two: "grid-cols-2 max-phone:grid-cols-1",
  three: "grid-cols-3 max-phone:grid-cols-1",
  four: "grid-cols-4 max-tablet:grid-cols-2",
} as const;

type ShotsInRowsProps = {
  figures: readonly {
    key: string;
    shot: Shot;
    name: string;
    text?: string;
  }[];
  columns?: keyof typeof columnsFor;
  // The names as large as a title, for a row of a few pictures that each stand for a color.
  isNameLarge?: boolean;
};

// Each figure takes two rows of the grid, the picture and its caption, through a subgrid, so the
// pictures of a row share one height and so do the captions: the line under the pictures runs
// straight across the row. The lines are the ground of the grid, showing through a gap of one
// pixel, as on the Logo page.
export const ShotsInRows = function ShotsInRows({
  figures,
  columns = "two",
  isNameLarge = false,
}: ShotsInRowsProps) {
  return (
    <div className={`rule grid gap-px bg-line ${columnsFor[columns]}`}>
      {figures.map((figure) => (
        <figure
          key={figure.key}
          className="row-span-2 grid grid-rows-subgrid gap-px">
          <CinematicImage
            shot={figure.shot}
            sizes={
              columns === "two"
                ? "(max-width: 640px) 100vw, 50vw"
                : "(max-width: 960px) 50vw, 34vw"
            }
          />
          <figcaption className="bg-ground px-frame-padding pt-6 pb-8 text-center">
            <span
              className={`block text-ink ${isNameLarge ? "text-title max-phone:text-heading" : "text-heading"}`}>
              {figure.name}
            </span>
            {figure.text === undefined ? null : (
              <span className="mx-auto mt-1 block max-w-[30em] text-body text-pretty text-muted-ink">
                {figure.text}
              </span>
            )}
          </figcaption>
        </figure>
      ))}
    </div>
  );
};
