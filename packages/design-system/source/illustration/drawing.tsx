import { classNames } from "../class-names.ts";

import {
  canvas,
  cylinderPath,
  frameOf,
  paperTopsOf,
  outlinePath,
  paintValue,
  paperOutline,
  platformOrigin,
  shapesOf,
} from "./rules.ts";
import type { Drawing, Shape } from "./rules.ts";

export type IllustrationProps = {
  // What a screen reader hears, such as "An open book". With no title the picture is
  // decoration, hidden from a screen reader, for a picture beside words that say the same.
  title?: string;
  // Classes from outside win over the picture's own. It fills the width it is given.
  className?: string;
};

type DrawingProps = IllustrationProps & { drawing: Drawing };

// One shape of a picture, as SVG.
const ShapeElement = function ShapeElement({
  drawing,
  shape,
}: {
  drawing: Drawing;
  shape: Shape;
}) {
  if (shape.kind === "cylinder") {
    return (
      <path
        d={cylinderPath(platformOrigin, shape)}
        style={{ fill: paintValue(shape.fill, drawing.accent) }}
      />
    );
  }
  return (
    <path
      d={outlinePath(platformOrigin, shape)}
      style={{
        fill: shape.fill ? paintValue(shape.fill, drawing.accent) : "none",
        ...(shape.stroke
          ? {
              stroke: paintValue(shape.stroke.paint, drawing.accent),
              strokeWidth: shape.stroke.weight,
            }
          : {}),
        strokeLinecap: "butt",
        strokeLinejoin: "round",
      }}
    />
  );
};

// The outline of a top of paper, drawn under the subject: only its outer edge stays seen.
const OutlineElement = function OutlineElement({ shape }: { shape: Shape }) {
  return (
    <path
      d={
        shape.kind === "cylinder"
          ? cylinderPath(platformOrigin, shape)
          : outlinePath(platformOrigin, shape)
      }
      style={{
        fill: "none",
        stroke: paperOutline.stroke,
        strokeWidth: paperOutline.weight,
        strokeLinejoin: "round",
      }}
    />
  );
};

// A picture of the illustrations, as an SVG that scales with the width it is given: the
// platform, then its subject. It has no background: the platform stands on the section, in
// either theme. Every color is a variable of the theme, never a typed one.
export const IllustrationDrawing = function IllustrationDrawing({
  drawing,
  title,
  className,
}: DrawingProps) {
  const isNamed = title !== undefined && title !== "";
  const frame = frameOf(drawing);
  // Every shape in the order it is drawn, and how many of them come before the subject: the
  // outline of paper goes between the two.
  const shapes = shapesOf(drawing);
  const ground = shapes.length - drawing.subject.length;
  return (
    <svg
      data-slot="illustration"
      viewBox={`0 ${String(frame.top)} ${String(canvas.width)} ${String(frame.height)}`}
      role={isNamed ? "img" : undefined}
      aria-label={isNamed ? title : undefined}
      aria-hidden={isNamed ? undefined : true}
      className={classNames("block h-auto w-full", className)}>
      {/* A picture never changes, so the place of a shape in it is its key. */}
      {shapes.slice(0, ground).map((shape, index) => (
        <ShapeElement key={index} drawing={drawing} shape={shape} />
      ))}
      {paperTopsOf(drawing).map((shape, index) => (
        <OutlineElement key={index} shape={shape} />
      ))}
      {shapes.slice(ground).map((shape, index) => (
        <ShapeElement key={index} drawing={drawing} shape={shape} />
      ))}
    </svg>
  );
};
