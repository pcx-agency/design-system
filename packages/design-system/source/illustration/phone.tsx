import { IllustrationDrawing } from "./drawing.tsx";
import type { IllustrationProps } from "./drawing.tsx";
import { phone } from "./phone-drawing.ts";

// A phone lying on its back, a few bars on its screen, on the platform of the illustrations.
export const Phone = function Phone(props: IllustrationProps) {
  return <IllustrationDrawing drawing={phone} {...props} />;
};
