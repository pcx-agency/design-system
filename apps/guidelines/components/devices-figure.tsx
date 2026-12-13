// The figure of the Devices page, drawn with the devices themselves: two axes with their
// ticks, dashed guides, rings where the guides meet and two dots. It is the figure Kepler drew
// for the path of a planet: an ellipse, the circle around it, and the angle that finds one
// point on each.

// The half axes of the ellipse, in the units of the drawing.
const major = 170;
const minor = 102;

// A focus of the ellipse stands this far from its middle.
const focus = Math.sqrt(major ** 2 - minor ** 2);

// The angle at the middle, a sixth of a turn.
const angle = Math.PI / 3;

// Two decimals, so the server and the browser write the same number.
const round = function round(value: number) {
  return Math.round(value * 100) / 100;
};

// The point on the circle, and the point on the ellipse right under it.
const across = round(major * Math.cos(angle));
const onCircle = round(-major * Math.sin(angle));
const onEllipse = round(-minor * Math.sin(angle));

// The window of the drawing: its middle is the middle of the ellipse, and it holds the circle
// with a little room around it.
const view = { left: -220, top: -180, width: 440, height: 360 };

// A tick stands at every step of an axis.
const step = 34;
const stepsAcross = [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6];
const stepsUp = [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5];
const tick = 5;

// The arc of the angle, around the middle.
const arc = 28;
const arcEnd = {
  x: round(arc * Math.cos(angle)),
  y: round(-arc * Math.sin(angle)),
};

// Where a place of the drawing stands in its window, as the shares CSS positions by.
const place = function place(x: number, y: number) {
  return {
    left: `${round(((x - view.left) / view.width) * 100)}%`,
    top: `${round(((y - view.top) / view.height) * 100)}%`,
  };
};

// The rings stand where guides meet: the middle, the other focus, the point on the circle and
// the foot of its guide. The dots are the two values of the figure: the focus that holds the
// sun, in the color kept for points, and the planet, in the color of what is active.
const points = [
  { key: "middle", x: 0, y: 0, look: "point bg-ground text-frame-ink" },
  { key: "focus", x: -focus, y: 0, look: "point bg-ground text-frame-ink" },
  {
    key: "circle",
    x: across,
    y: onCircle,
    look: "point bg-ground text-frame-ink",
  },
  { key: "foot", x: across, y: 0, look: "point bg-ground text-frame-ink" },
  { key: "sun", x: focus, y: 0, look: "point-dot text-accent" },
  { key: "planet", x: across, y: onEllipse, look: "point-dot text-action" },
];

// A letter names a place of the figure. It keeps its size and its room from the place at every
// size of the drawing, so its room is in pixels. The letter of the angle is the exception: it
// stands inside the angle, halfway between its two lines, so its place is in the units of
// the drawing.
const letters = [
  { letter: "O", x: 0, y: 0, right: -14, down: 16 },
  { letter: "F", x: focus, y: 0, right: 0, down: 20 },
  { letter: "P", x: across, y: onEllipse, right: 16, down: -10 },
  { letter: "Q", x: across, y: onCircle, right: 16, down: -10 },
  { letter: "E", x: 40, y: -24, right: 0, down: 0 },
];

// Every line keeps its weight at every size of the drawing.
const line = "fill-none [vector-effect:non-scaling-stroke]";
const hairline = `${line} stroke-strong-line stroke-(length:--line-hairline)`;
const guide = `${hairline} [stroke-dasharray:calc(var(--line-dash)/2)]`;

// The axes run on past the drawing, and the figure around it clips them at its edges.
const reach = 3000;

export const DevicesFigure = function DevicesFigure() {
  return (
    <div className="relative w-[min(100%,360px)]" aria-hidden="true">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={`${view.left} ${view.top} ${view.width} ${view.height}`}
        className="block h-auto w-full overflow-visible">
        <line className={hairline} x1={-reach} y1={0} x2={reach} y2={0} />
        <line className={hairline} x1={0} y1={-reach} x2={0} y2={reach} />
        {stepsAcross.map((count) => (
          <line
            key={count}
            className={hairline}
            x1={count * step}
            y1={0}
            x2={count * step}
            y2={tick}
          />
        ))}
        {stepsUp.map((count) => (
          <line
            key={count}
            className={hairline}
            x1={0}
            y1={count * step}
            x2={-tick}
            y2={count * step}
          />
        ))}
        <circle className={guide} cx={0} cy={0} r={major} />
        <line className={guide} x1={across} y1={onCircle} x2={across} y2={0} />
        <line className={guide} x1={0} y1={0} x2={across} y2={onCircle} />
        <path
          className={guide}
          d={`M ${arc} 0 A ${arc} ${arc} 0 0 0 ${arcEnd.x} ${arcEnd.y}`}
        />
        <ellipse
          className={`${line} stroke-frame-ink stroke-(length:--line-strong)`}
          cx={0}
          cy={0}
          rx={major}
          ry={minor}
        />
        <line
          className={`${line} stroke-frame-ink stroke-(length:--line-hairline)`}
          x1={round(focus)}
          y1={0}
          x2={across}
          y2={onEllipse}
        />
      </svg>
      {points.map((point) => (
        <i
          key={point.key}
          className={`absolute -m-1.5 ${point.look}`}
          style={place(point.x, point.y)}
        />
      ))}
      {letters.map((letter) => (
        <span
          key={letter.letter}
          className="absolute -translate-1/2 label"
          style={{
            ...place(letter.x, letter.y),
            marginLeft: letter.right,
            marginTop: letter.down,
          }}>
          {letter.letter}
        </span>
      ))}
    </div>
  );
};
