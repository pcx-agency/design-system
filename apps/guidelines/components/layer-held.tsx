"use client";

import { useState } from "react";
import type { ReactNode } from "react";

type PropsForLayerHeld = {
  // The size of the box, and where the part stands in it, as classes.
  className?: string;
  // The part, held open. It is given the box, to stand in it through its `container`.
  children: (container: HTMLElement) => ReactNode;
};

// A held panel keeps its side and its alignment whatever room the window has, so a picture
// stays the same while the page scrolls. It goes on the panel as `collisionAvoidance`.
export const stayInPlace = { side: "none", align: "none" } as const;

// For a panel wider than the room beside its trigger. It keeps its side, and slides along its
// trigger to stay inside the nearest element that clips. A held box with `overflow-clip` is
// that element, so the panel answers to its picture as it would to a window, and the scroll
// of the page never moves it.
export const stayInside = { side: "none", align: "shift" } as const;

// The box of a part held open for a picture: a dialog, a pop-up, a menu or any other layer.
// Every held picture of a page stands in one, so the rule is written once.
// The box is inert: a picture takes no focus and no press, and a screen reader passes it by.
// The part is drawn once the box stands in the page, because a layer needs the element it
// stands in, and the page has that element only in the browser. The box keeps its size from
// the start, so nothing around it moves when the part appears.
// The box is a layer of its own (`isolate`). A layer stands over everything in its window, and
// in a picture that window is the box: so the part stands over nothing but its box, and the
// picture scrolls under the top bar with the rest of the page.
// The box also holds the layout of what it holds (`contain-layout`), so it is the containing
// block of a fixed element in it. Base UI puts the focus guards of a layer in its container,
// fixed to the window. Safari counted them in the overflow of the box as if they stood far below
// it, and so made the page taller than its content. Held in the box, they stand in its corner.
// A guard is one pixel and clipped away, so nothing of it shows.
// The part itself is held by its page: `open`, no modal behavior and no focus taken. A panel
// beside a trigger also takes `stayInPlace`, or `stayInside` in a box that clips.
export const LayerHeld = function LayerHeld({
  className = "",
  children,
}: PropsForLayerHeld) {
  const [container, setContainer] = useState<HTMLElement | null>(null);

  return (
    <div
      ref={setContainer}
      inert
      className={`relative isolate max-w-full contain-layout ${className}`}>
      {container ? children(container) : null}
    </div>
  );
};
