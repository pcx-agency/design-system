import { Camera } from "@pcx-agency/design-system/illustration/camera";
import { OpenBook } from "@pcx-agency/design-system/illustration/open-book";
import { Phone } from "@pcx-agency/design-system/illustration/phone";

import { inWords } from "./opening-facts";

// The subjects drawn so far, each with its name and its color.
const subjects = [
  {
    key: "open-book",
    name: "Open book",
    color: "Deep Tech Purple",
    Illustration: OpenBook,
  },
  { key: "phone", name: "Phone", color: "Electric Blue", Illustration: Phone },
  {
    key: "camera",
    name: "Camera",
    color: "Digital Pink",
    Illustration: Camera,
  },
] as const;

// Lines between the cells: three columns, then one below the tablet width.
const borders = ["", "border-l max-tablet:border-t max-tablet:border-l-0"];

// The library: every subject of the package, large, across the whole column, under a strip
// that names the block, as the Devices page shows its devices. Each drawing stands at the foot
// of its cell, so the platforms of a low and a tall subject sit on one line. The strip is in
// the ink of the page, not a brand color, beside drawings of three colors.
export const IllustrationLibrary = function IllustrationLibrary() {
  return (
    <section id="library" className="rule" aria-labelledby="library-title">
      <div className="flex h-14 items-center justify-between gap-4 px-frame-padding">
        <h2 id="library-title" className="label text-ink">
          Library
        </h2>
        <p className="label max-phone:hidden">
          {inWords(subjects.length)} subjects, one platform
        </p>
      </div>
      <div className="rule grid grid-cols-3 max-tablet:grid-cols-1">
        {subjects.map(({ key, name, color, Illustration }, index) => (
          <figure
            key={key}
            className={`flex flex-col justify-end border-line px-5 pt-8 pb-7 max-tablet:px-frame-padding ${borders[Math.min(index, 1)] ?? ""}`}>
            <Illustration
              title={`${name}, in ${color}`}
              className="mx-auto max-w-[600px]"
            />
            <figcaption className="mt-6">
              <span className="block text-heading text-ink">{name}</span>
              <span className="mt-1 block text-body text-muted-ink">
                {color}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};
