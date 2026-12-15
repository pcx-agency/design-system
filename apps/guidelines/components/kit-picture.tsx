import { guideDashes, logoPlacing, pointLine, pointRadius } from "./kit-files";
import type { KitDrawing } from "./kit-files";

type KitPictureProps = {
  drawing: KitDrawing;
  // The size of a picture file in pixels. On a page the picture takes the width of its cell.
  size?: { width: number; height: number };
  className?: string;
};

// One brand file as the page shows it and as its picture file is made: the same drawing as its
// vector file, so the three never differ. On a page it fills its cell from edge to edge.
export const KitPicture = function KitPicture({
  drawing,
  size,
  className = "block h-auto w-full",
}: KitPictureProps) {
  const { guide } = drawing;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${String(drawing.width)} ${String(drawing.height)}`}
      width={size?.width}
      height={size?.height}
      className={size ? undefined : className}
      aria-hidden="true">
      <rect
        width={drawing.width}
        height={drawing.height}
        fill={drawing.ground}
      />
      {guide
        ? drawing.lines.map((line) => (
            <line
              key={`${String(line.x1)}-${String(line.y1)}-${String(line.x2)}-${String(line.y2)}`}
              {...line}
              stroke={guide.line}
              strokeWidth={guide.weight}
              strokeDasharray={guideDashes(guide.weight)}
            />
          ))
        : null}
      {guide
        ? drawing.points.map((point) => (
            <circle
              key={`${String(point.x)}-${String(point.y)}`}
              cx={point.x}
              cy={point.y}
              r={pointRadius(guide.weight)}
              fill={drawing.ground}
              stroke={guide.point}
              strokeWidth={pointLine(guide.weight)}
            />
          ))
        : null}
      <path
        d={drawing.mark.path}
        fill={drawing.ink}
        transform={logoPlacing(drawing)}
      />
    </svg>
  );
};
