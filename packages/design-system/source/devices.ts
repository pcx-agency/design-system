// The measures of the devices of the fingerprint look, as devices.css draws them. A page that
// shows a device reads its numbers here. A test holds the two files together.
export const deviceMeasures = {
  // The tile of the hatch, in pixels. It holds two strokes.
  hatch: { tile: 10 },
  // The width of a ring or a dot, and of the ring of the ground around a dot, in pixels.
  point: { size: 12, ring: 3 },
} as const;
