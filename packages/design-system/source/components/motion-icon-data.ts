// The animation a Motion icon plays, as plain data a test can run: the shape of a Lottie file,
// its last frame, and what in it would break the rules of an icon. It has no "use client", so a
// page on the server reads it too.

// A Lottie file, as much of it as the icon reads. A frame rate, the first and the end frame, the
// size of its drawing, and its layers.
export type MotionIconData = {
  v: string;
  fr: number;
  ip: number;
  op: number;
  w: number;
  h: number;
  layers: readonly unknown[];
  assets?: readonly unknown[];
};

// The kind of effect that is a group of controls, such as the sliders an expression reads. It
// draws nothing, so the icon plays a file that keeps one.
const controlsKind = 5;

// Whether a layer draws an effect, such as a blur, a shadow or a transform. The light player of
// the icon draws none, so a file with one would play without it.
const drawsAnEffect = function drawsAnEffect(layer: unknown): boolean {
  if (typeof layer !== "object" || layer === null) return false;
  const effects = (layer as Record<string, unknown>).ef;
  return (
    Array.isArray(effects) &&
    effects.some(
      (effect: unknown) =>
        typeof effect !== "object" ||
        effect === null ||
        (effect as Record<string, unknown>).ty !== controlsKind,
    )
  );
};

// The layers of a file, with those of each precomposition among its assets.
const layersOf = function layersOf(data: Record<string, unknown>): unknown[] {
  const assets = Array.isArray(data.assets) ? (data.assets as unknown[]) : [];
  const inAssets = assets.flatMap((asset) => {
    if (typeof asset !== "object" || asset === null) return [];
    const { layers } = asset as Record<string, unknown>;
    return Array.isArray(layers) ? (layers as unknown[]) : [];
  });
  return [...(data.layers as unknown[]), ...inAssets];
};

// Whether a value read from a file is a Lottie file the icon can play as drawn: no layer of it
// draws an effect.
export const isMotionIconData = function isMotionIconData(
  value: unknown,
): value is MotionIconData {
  if (typeof value !== "object" || value === null) return false;
  const data = value as Record<string, unknown>;
  return (
    typeof data.v === "string" &&
    ["fr", "ip", "op", "w", "h"].every(
      (key) => typeof data[key] === "number",
    ) &&
    Array.isArray(data.layers) &&
    (data.op as number) > (data.ip as number) &&
    !layersOf(data).some((layer) => drawsAnEffect(layer))
  );
};

// The frame the icon rests on, counted from its first frame: the last one it draws.
export const lastFrameOf = function lastFrameOf(data: MotionIconData): number {
  return data.op - data.ip - 1;
};

// The kinds of layer and of shape that would make an icon more than a flat line in one color: a
// picture, a fill, a gradient, a layer in three dimensions, and a line of a gradient.
const layerKinds: Record<number, string> = {
  2: "a picture",
  6: "a sound",
};
const shapeKinds: Record<string, string> = {
  fl: "a fill",
  gf: "a fill with a gradient",
  gs: "a line with a gradient",
};

// What in the file breaks the rules of an icon, in words, or nothing when it is flat: lines in
// one color, with no fill, no gradient, no picture and no third dimension.
export const notFlatIn = function notFlatIn(data: MotionIconData): string[] {
  const found = new Set<string>();
  const walk = function walk(value: unknown) {
    if (Array.isArray(value)) {
      for (const one of value) walk(one);
      return;
    }
    if (typeof value !== "object" || value === null) return;
    const node = value as Record<string, unknown>;
    if (node.ddd === 1) found.add("a layer in three dimensions");
    if (typeof node.ty === "number" && Object.hasOwn(layerKinds, node.ty)) {
      found.add(layerKinds[node.ty] ?? "");
    }
    if (typeof node.ty === "string" && Object.hasOwn(shapeKinds, node.ty)) {
      found.add(shapeKinds[node.ty] ?? "");
    }
    for (const one of Object.values(node)) walk(one);
  };
  // The layers, and the assets, where a precomposition holds layers of its own.
  walk(data.layers);
  walk(data.assets ?? []);
  if (
    (data.assets ?? []).some(
      (asset) => typeof asset === "object" && asset !== null && "p" in asset,
    )
  ) {
    found.add("a picture");
  }
  return [...found];
};
