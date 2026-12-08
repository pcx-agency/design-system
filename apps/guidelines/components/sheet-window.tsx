"use client";

import { Fragment } from "react";
import type { ReactNode } from "react";

import { LayerHeld } from "./layer-held";

type PropsForSheetWindow = {
  // The size of the window, and its line where no guides draw its edge, as classes.
  box: string;
  // The screen in the window, which the surface stands over: a real screen of the sample
  // project, the one a person opens the surface from.
  page: ReactNode;
  // How strong the scrim over that screen is, as a class, where it is not at its full strength:
  // it fades as a drawer is dragged toward its edge.
  scrim?: string;
  // The surface, held open. It is given the window, to stand in it through its `container`.
  children: (container: HTMLElement) => ReactNode;
};

// A window drawn in the page, for a picture of a surface at its edge: a sheet or a drawer. The
// screen in it is a real one of the sample project, never a sketch, under the scrim, as the
// page stands behind an open surface. So the window reads as a window and the surface as the
// thing over it. The screen is a column as tall as the window, so a list in it can show whole
// rows only. The window is the
// container of the surface and the containing block of its fixed position (`contain-paint`), so
// the surface stands at the edge of the window and never covers the page around it. It clips
// what reaches past it, and it is inert, as every held box is, so nothing in the screen takes
// the focus or a press, and a screen reader passes it by. It has the corner of a control, as
// every shape of the brand has a corner, and what it holds is clipped to that corner, as the
// screen of a phone clips what it shows. It is a container too, so a screen in it can leave a
// line out where the window is narrow. The Sheet and Drawer pages share it.
export const SheetWindow = function SheetWindow({
  box,
  page,
  scrim = "",
  children,
}: PropsForSheetWindow) {
  return (
    <LayerHeld className={`@container rounded-control contain-paint ${box}`}>
      {(container) => (
        <Fragment>
          <div
            className="absolute inset-0 flex flex-col p-6"
            aria-hidden="true">
            {page}
          </div>
          <div
            className={`absolute inset-0 bg-scrim ${scrim}`}
            aria-hidden="true"
          />
          {children(container)}
        </Fragment>
      )}
    </LayerHeld>
  );
};
