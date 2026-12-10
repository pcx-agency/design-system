// What the layers share, as classes. A layer is a part that opens above the page: a panel
// beside its trigger, or a surface that takes the page over. Each layer takes its classes from
// here, so every panel, every backdrop and every motion is one and the same. A test holds the
// panel and its motion to the Menu, which drew them first.
export const layerClasses = {
  // A panel that opens beside its trigger: the corner of a control, a hairline in the strong
  // line, and the ground at 82 percent with a blur. It has no shadow.
  panel:
    "rounded-control border border-strong-line bg-ground/82 backdrop-blur-[14px] outline-none",
  // Such a panel moves in from the side of its trigger, and fades. With reduced motion it
  // only appears.
  motion:
    "transition-[opacity,translate] duration-motion motion-reduce:transition-none data-starting-style:opacity-0 data-ending-style:opacity-0 data-[side=bottom]:data-starting-style:-translate-y-1 data-[side=bottom]:data-ending-style:-translate-y-1 data-[side=top]:data-starting-style:translate-y-1 data-[side=top]:data-ending-style:translate-y-1 data-[side=right]:data-starting-style:-translate-x-1 data-[side=right]:data-ending-style:-translate-x-1 data-[side=left]:data-starting-style:translate-x-1 data-[side=left]:data-ending-style:translate-x-1",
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
