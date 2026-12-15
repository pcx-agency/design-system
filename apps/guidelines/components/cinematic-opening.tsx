import {
  backgrounds,
  families,
  looks,
  portrait,
  templates,
} from "@pcx.agency/design-system/cinematic";

import { openingShot } from "./cinematic-data";
import { CinematicImage } from "./cinematic-image";
import { Kicker } from "./kicker";
import { Highlight } from "./opening";
import { inWords } from "./opening-facts";

// The facts of the opening, read from the package.
const cinematicFacts = [
  {
    term: "Format",
    detail: `${String(portrait.width)} by ${String(portrait.height)}`,
  },
  { term: "Screens", detail: "Real pages" },
  { term: "Templates", detail: inWords(templates.length) },
  { term: "Families", detail: inWords(families.length) },
  { term: "Backgrounds", detail: inWords(backgrounds.length) },
  { term: "Looks", detail: inWords(looks.length) },
];

// The opening of this page differs from the shared one: the sentence stands right under the
// long title, and the picture and the facts share the row under them. The picture fills its
// cell edge to edge, cut to a square around its screens, which stay whole; the facts fill the
// cell beside it, one to a line, as tall as the picture. As on the Illustration page, the
// underline of the sentence takes the color of the picture, so the opening holds one brand
// color: here Electric Blue.
export const CinematicOpening = function CinematicOpening() {
  return (
    <section>
      <div className="px-frame-padding pt-22 pb-14 max-tablet:pt-16 max-tablet:pb-10">
        <Kicker />
        {/* The display style is sized by the width of this block, so the long title always
            fits. */}
        <div className="@container">
          <h1 className="mt-7 -ml-[0.05em] text-display text-ink">Cinematic</h1>
        </div>
        <p className="mt-10 max-w-measure text-lead text-muted-ink max-tablet:mt-8">
          Pictures for portrait posts: real pages of this website,{" "}
          <span className="[--role-highlight:var(--role-electric-blue-ink)]">
            <Highlight>set in space</Highlight>
          </span>
          , seen through a camera.
        </p>
      </div>
      <div className="grid grid-cols-2 border-t border-line max-phone:grid-cols-1">
        <figure className="relative overflow-hidden border-r border-line max-phone:border-r-0">
          {/* The square keeps the least height of the cell; the picture covers the cell. */}
          <div className="aspect-square" />
          <CinematicImage
            shot={openingShot}
            sizes="(max-width: 640px) 100vw, 50vw"
            isFirst
            isCover
          />
        </figure>
        <dl className="grid grid-rows-6 max-phone:border-t max-phone:border-line">
          {cinematicFacts.map((fact, index) => (
            <div
              key={fact.term}
              className={`flex items-center justify-between gap-6 border-line px-frame-padding py-4 ${index === 0 ? "" : "border-t"}`}>
              <dt className="label">{fact.term}</dt>
              <dd className="text-title text-ink tabular-nums max-laptop:text-heading">
                {fact.detail}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
