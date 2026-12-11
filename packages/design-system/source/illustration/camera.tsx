import { camera } from "./camera-drawing.ts";
import { IllustrationDrawing } from "./drawing.tsx";
import type { IllustrationProps } from "./drawing.tsx";

// A camera, its lens, viewfinder and shutter button, on the platform of the illustrations.
export const Camera = function Camera(props: IllustrationProps) {
  return <IllustrationDrawing drawing={camera} {...props} />;
};
