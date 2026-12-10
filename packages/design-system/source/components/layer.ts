// What the layers share, as classes. A layer is a part that opens above the page: a panel
// beside its trigger, or a surface that takes the page over. Each layer takes its classes from
// here, so every panel, every backdrop and every motion is one and the same, the Menu's and
// the Select's too.

// The motion of a panel below or above its trigger: it moves in from the side of its trigger,
// and fades. With reduced motion it only appears.
const motionAboveOrBelow =
  "transition-[opacity,translate] duration-motion motion-reduce:transition-none data-starting-style:opacity-0 data-ending-style:opacity-0 data-[side=bottom]:data-starting-style:-translate-y-1 data-[side=bottom]:data-ending-style:-translate-y-1 data-[side=top]:data-starting-style:translate-y-1 data-[side=top]:data-ending-style:translate-y-1";

export const layerClasses = {
  // A panel that opens beside its trigger: the corner of a control, a hairline in the strong
  // line, and the ground at 82 percent with a blur. It has no shadow.
  panel:
    "rounded-control border border-strong-line bg-ground/82 backdrop-blur-[14px] outline-none",
  // Such a panel moves in from the side of its trigger, and fades. With reduced motion it
  // only appears.
  motion: `${motionAboveOrBelow} data-[side=right]:data-starting-style:-translate-x-1 data-[side=right]:data-ending-style:-translate-x-1 data-[side=left]:data-starting-style:translate-x-1 data-[side=left]:data-ending-style:translate-x-1`,
  // The motion of a panel that opens only below or above its trigger, as the panel of the
  // Select does: it names no side a panel of an inner menu opens at.
  motionAboveOrBelow,
  // The element that places a panel beside its trigger: above the page, with an order of its
  // own inside, so nothing in the panel climbs over another layer.
  positioner: "isolate z-50 outline-none",
  // The wash over the page, behind a layer that takes the page over. It is flat, because a
  // blur over the whole window costs too much on a phone. It fades with its layer.
  scrim:
    "fixed inset-0 z-50 min-h-dvh bg-scrim transition-opacity duration-motion motion-reduce:transition-none data-starting-style:opacity-0 data-ending-style:opacity-0",
  // A surface that takes the page over: the solid ground and the strong line. The part names
  // the edges that carry the line. It is a group, so its pieces can read what it holds.
  surface: "group/layer border-strong-line bg-ground text-ink outline-none",
  // The head of such a surface holds its name and the words under that name. Where the
  // surface says it holds a close button, with `data-close-button`, the head keeps 32 pixels
  // clear at its end, so the name never runs under the button.
  header: "flex flex-col gap-2 group-data-[close-button]/layer:pe-8",
  title: "text-heading text-ink",
  // The words under the name break so that no word is left alone on the last line, where the
  // browser knows how. On a phone the surface is narrow, and such a word was common.
  description: "text-body text-pretty text-muted-ink",
  // The body of a surface that takes the page over, in the Dialog and in the Sheet: the part of
  // a long surface that scrolls. It keeps the height of what it holds, and may get smaller than
  // that where the surface has no more room: then it scrolls, and the head, the close button and
  // the actions keep their place. It never takes `flex-1`: the surface is as tall as its blocks,
  // and Safari on a phone gives a block that grows from nothing no height at all there. It
  // reaches both edges of the surface, whose padding is 24 pixels in both, so its scroll bar
  // stands on the edge and not over the words, and it keeps that padding inside. A dashed line
  // stands along its top and its bottom, so what scrolls ends on a line, with 16 pixels between
  // a line and the words. Its focus outline is drawn 2 pixels inside it, where the surface
  // can't clip it.
  body: "-mx-6 min-h-0 overflow-y-auto overscroll-contain px-6 py-4 dash-top-bottom focus-visible:outline-offset-focus-in-2",
  // The actions stand at the end, the main one last. On a phone they stack, the main one on top.
  footer: "flex flex-col-reverse gap-2 phone:flex-row phone:justify-end",
  // The button that closes the layer stands in the top corner at the end, 12 pixels in.
  close: "absolute end-3 top-3",
} as const;

// The look of the button that closes a surface: the small button of the ink with no line,
// which holds a cross. Every surface with such a button gives it these props.
export const closeButtonLook = {
  variant: "ghost",
  color: "ink",
  size: "icon-small",
} as const;
