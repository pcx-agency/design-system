import { sceneShot, shotSize } from "./cinematic-data";
import { CinematicImage } from "./cinematic-image";
import { StripSection } from "./section";

// The picture of the isometric template, large and edge to edge in its cell, with its parts
// named in the cell beside it. A numbered ring sits on each part, at a fixed place of the
// picture, in its pixels, read from the picture itself; the list beside it names the same
// numbers. The rings and the names are in the inks of the page, never in a brand color.

// Each part, from the top of the picture down, with the place of its ring.
const parts = [
  {
    key: "point",
    name: "Point",
    text: "A small ring where two guides cross, in a pale step of the family.",
    at: { x: 940, y: 50 },
  },
  {
    key: "field",
    name: "Field",
    text: "One step of one family of the brand, from edge to edge.",
    at: { x: 160, y: 160 },
  },
  {
    key: "guide",
    name: "Guide",
    text: "A dashed line on the floor along the side of the screen, running off the image.",
    at: { x: 204, y: 300 },
  },
  {
    key: "screen",
    name: "Screen",
    text: "A real page of this website, at the desktop width, captured whole.",
    at: { x: 480, y: 780 },
  },
  {
    key: "thrown-shape",
    name: "Thrown shape",
    text: "The flat shape the screen throws on the floor, a deeper step of the same family.",
    at: { x: 300, y: 818 },
  },
] as const;

const share = function share(part: number, whole: number): string {
  return `${String((part / whole) * 100)}%`;
};

// The letter of each part, A to E, so the callouts carry no number.
const calloutLetters = ["A", "B", "C", "D", "E"] as const;

// A letter in a ring of the page's own ground and ink, so it reads on any field.
const ringClasses =
  "flex size-8 items-center justify-center rounded-full border-(length:--line-strong) border-ink bg-ground font-mono text-small text-ink";

export const CinematicParts = function CinematicParts() {
  return (
    <StripSection
      id="the-scene"
      title="The scene"
      note="The same few parts, in one family">
      <div className="rule grid grid-cols-[minmax(0,6fr)_minmax(0,4fr)] max-laptop:grid-cols-1">
        <figure className="relative border-r border-line max-laptop:border-r-0">
          <CinematicImage
            shot={sceneShot}
            sizes="(max-width: 1100px) 100vw, 60vw"
          />
          {parts.map((part, index) => (
            <span
              key={part.key}
              className={`absolute -translate-x-1/2 -translate-y-1/2 ${ringClasses}`}
              style={{
                left: share(part.at.x, shotSize.width),
                top: share(part.at.y, shotSize.height),
              }}
              aria-hidden="true">
              {calloutLetters[index]}
            </span>
          ))}
        </figure>
        <div className="max-laptop:border-t max-laptop:border-line">
          <ol className="grid h-full grid-rows-5 dash-between">
            {parts.map((part, index) => (
              <li
                key={part.key}
                className="grid grid-cols-[auto_minmax(0,1fr)] content-center gap-x-5 px-frame-padding py-5">
                <span className={ringClasses} aria-hidden="true">
                  {calloutLetters[index]}
                </span>
                <div>
                  <p className="text-heading text-ink">{part.name}</p>
                  <p className="mt-1 text-reading text-pretty text-muted-ink">
                    {part.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,5fr)] items-baseline gap-6 border-t border-line px-frame-padding py-6 max-narrow:grid-cols-1 max-narrow:gap-1">
        <p className="text-heading text-ink">Other parts</p>
        <p className="text-reading text-pretty text-muted-ink">
          The templates with places, such as the pair, draw no guides: a
          background is their device, and a page can stand twice, wide and at
          the compact width, as a phone shows it.
        </p>
      </div>
    </StripSection>
  );
};
