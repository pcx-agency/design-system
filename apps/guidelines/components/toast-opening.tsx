"use client";

import { Toaster } from "@pcx.agency/design-system/components/toast";
import { toastMeasures as measures } from "@pcx.agency/design-system/measures/toast";
import { Fragment, useEffect, useId, useRef, useState } from "react";

import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { figureToasts } from "./toast-data";
import { useToastsHeld } from "./toast-held";

const { parts, width, timeout, limit, stack } = measures;

const facts = [
  { term: "Parts", detail: inWords(parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Package", detail: "Sonner" },
  { term: "Width", detail: `${String(width)}px` },
  { term: "Time", detail: `${String(timeout)}ms` },
  { term: "At once", detail: inWords(limit) },
];

// How tall the open stack of the toaster in a box is: the heights of its toasts and the room
// between them. A toaster stands its stack on the bottom of its box, so a box taller than the
// stack would set the toasts low in the figure. The height is read only while every toast
// stands, so the box keeps it while a closed toast is away, and the rest never jump.
const useToastsHeight = function useToastsHeight(count: number) {
  const box = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>();
  useEffect(() => {
    const element = box.current;
    if (element === null) {
      return undefined;
    }
    const read = function read() {
      const toasts = element.querySelectorAll<HTMLElement>(
        "[data-sonner-toast][data-mounted=true]:not([data-removed=true])",
      );
      if (toasts.length !== count) {
        return;
      }
      let sum = stack * (count - 1);
      for (const toast of toasts) {
        sum += toast.offsetHeight;
      }
      setHeight(sum);
    };
    // The toasts come, go and change their height as the box changes its width.
    const changes = new MutationObserver(read);
    changes.observe(element, {
      attributes: true,
      childList: true,
      subtree: true,
    });
    const sizes = new ResizeObserver(read);
    sizes.observe(element);
    return () => {
      changes.disconnect();
      sizes.disconnect();
    };
  }, [count]);
  return { box, height };
};

// The figure holds real toasts, live, in a toaster of its own that stands inside the figure,
// with the stack held open. Their time never runs out, and a toast closed with its button or a
// swipe comes back a moment later, so the figure is never empty. The box is as tall as the stack,
// so the figure centers the toasts themselves. Its class is the height of the stack before the
// page reads it: three toasts of two lines each.
const ToastFigure = function ToastFigure() {
  const id = useId();
  useToastsHeld(id, figureToasts, true);
  const { box, height } = useToastsHeight(figureToasts.length);
  return (
    <div
      ref={box}
      className="relative isolate h-74 w-96 max-w-full"
      style={height === undefined ? undefined : { height }}>
      <Toaster id={id} label="Toasts of the figure" isExpanded />
    </div>
  );
};

export const ToastOpening = function ToastOpening() {
  return (
    <Opening
      title="Toast"
      lead={
        <Fragment>
          A short message on <Highlight>how something went</Highlight>, such as
          a save. Several stand as one stack in the bottom corner, and each goes
          after a moment.
        </Fragment>
      }
      facts={facts}
      figure={
        // The stage is at least as tall as its usual height and grows with the stack, whose
        // toasts wrap into more lines in a narrow figure, so the stage never cuts them.
        <PartFigure caption="A stack of three toasts">
          <ToastFigure />
        </PartFigure>
      }
    />
  );
};
