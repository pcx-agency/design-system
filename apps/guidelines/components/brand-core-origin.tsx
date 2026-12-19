import { Badge } from "@pcx.agency/design-system/components/badge";
import {
  Marker,
  MarkerPhrase,
} from "@pcx.agency/design-system/components/marker";
import type { MarkerColor } from "@pcx.agency/design-system/components/marker";

import { artist, founder, writers } from "./pcx-people";
import { WideSection, WidePart } from "./section";

// The accepted origin story, word for word, in the order it is told. Read in order, `before`,
// `marked` and `after` give each paragraph.
const works: {
  kind: string;
  name: string;
  before: string;
  marked: string;
  after: string;
  color: Exclude<MarkerColor, "slate">;
}[] = [
  {
    kind: "The book",
    name: "A Human But From Gaza",
    before: `Together they published A Human But From Gaza, a book that brings together the diaries ${writers[0].first} and ${writers[1].first} wrote in Gaza during the war with the artwork of ${artist.name}, who lived through it with them. Readers ordered `,
    marked: "more than 1,000 copies",
    after: ".",
    color: "digital-pink",
  },
  {
    kind: "The archive",
    name: "The Truth Museum",
    before:
      "They also built The Truth Museum, an online archive where people in Gaza ",
    marked: "publish their own diaries",
    after: ".",
    color: "electric-blue",
  },
];

const letters: {
  letter: string;
  before: string;
  marked: string;
  after: string;
  color: Exclude<MarkerColor, "slate">;
}[] = [
  {
    letter: "P",
    before: "P stands for ",
    marked: "Palestinian",
    after: ", where it began.",
    color: "digital-pink",
  },
  {
    letter: "C",
    before: "C stands for ",
    marked: "Causes",
    after: ", the initiative it grew from.",
    color: "electric-blue",
  },
  {
    letter: "X",
    before: "X stands for ",
    marked: "expansion, technology and the future",
    after: ".",
    color: "deep-tech-purple",
  },
];

// The origin as the story it is, in five steps down the page: the day it began, beside the
// first paragraph; the book and the archive, side by side; the turn of the story, large; the
// three letters of the name, each in an open column with a highlight of its own; and where it
// stands today.
export const CoreOrigin = function CoreOrigin() {
  return (
    <WideSection id="origin" title="Where PCX comes from">
      <div className="grid grid-cols-[4fr_6fr] border-t border-line max-tablet:grid-cols-1">
        <div className="flex flex-col justify-between gap-10 px-frame-padding pt-9 pb-11 max-tablet:pb-0">
          <p>
            <Badge point color="deep-tech-purple">
              It began on
            </Badge>
          </p>
          <p className="-ml-[0.04em] text-[clamp(44px,6vw,92px)] leading-[0.92] font-extra-bold tracking-[-0.055em] text-ink">
            20 December 2024
          </p>
        </div>
        <div className="flex items-end border-l border-line px-frame-padding pt-9 pb-11 max-tablet:border-l-0 max-tablet:pt-7">
          <p className="max-w-measure-short text-heading leading-[1.6] text-pretty text-ink">
            It started as a WhatsApp conversation between three friends.
            PalestinianCauses began on 20 December 2024 as an initiative to{" "}
            <MarkerPhrase
              color="deep-tech-purple"
              marked="document the Palestinian story"
              after={` and share it with the world. ${founder.name} started it with ${writers[0].name} and ${writers[1].name}, and around them grew a group of young professionals who write, design and build for the web.`}
            />
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 border-t border-line max-tablet:grid-cols-1">
        {works.map((work, index) => (
          <div
            key={work.name}
            className={`flex flex-col gap-10 px-frame-padding pt-9 pb-11 ${index === 0 ? "" : "border-l border-line max-tablet:border-t max-tablet:border-l-0"}`}>
            <div>
              <p>
                <Badge point color={work.color}>
                  {work.kind}
                </Badge>
              </p>
              <h3 className="mt-6 -ml-[0.04em] max-w-[10em] text-[clamp(34px,4.2vw,62px)] leading-[0.98] font-extra-bold tracking-headline text-balance text-ink">
                {work.name}
              </h3>
            </div>
            <p className="mt-auto max-w-[28em] text-lead leading-marked text-pretty text-muted-ink">
              {work.before}
              <span className="font-semi-bold">
                <MarkerPhrase
                  color={work.color}
                  marked={work.marked}
                  after={work.after}
                />
              </span>
            </p>
          </div>
        ))}
      </div>

      <div className="border-t border-line px-frame-padding pt-14 pb-16 max-tablet:pt-10 max-tablet:pb-11">
        <p className="max-w-[24em] text-[clamp(26px,3.5vw,52px)] leading-[1.5] font-bold tracking-[-0.04em] text-pretty text-ink">
          Both reached readers far from Gaza and moved them. Being moved,
          though,{" "}
          <MarkerPhrase
            color="innovation-yellow"
            marked="rarely turns into work"
            after=". The team had more to show than what it went through: it planned, wrote, designed and built digital products that people use and pay for."
          />
        </p>
        {/* What came next, under the turn: the request of the readers, in the book’s color. */}
        <p className="mt-10 max-w-measure-short text-heading leading-[1.6] text-pretty text-ink max-tablet:mt-8">
          After people purchased and received the book, some returned with
          another request:{" "}
          <MarkerPhrase
            color="digital-pink"
            marked="“Can you build something similar for us?”"
            after=" That demand revealed the next direction."
          />
        </p>
      </div>

      <WidePart
        title="PalestinianCauses became PCX"
        text="The old name tied that work to one cause and one place. So PalestinianCauses became PCX, which keeps where it came from and leaves room for what comes next."
      />
      {/* The three letters of the name, in three open columns of the section's own grid:
          each letter large, in a tight highlight of its color, and under it what it stands
          for, with the word it stands for in the same highlight. */}
      <dl className="grid grid-cols-3 border-t border-line max-tablet:grid-cols-1">
        {letters.map((item, index) => (
          <div
            key={item.letter}
            className={`flex flex-col gap-10 border-line px-frame-padding pt-10 pb-12 max-roomy:px-6 max-tablet:flex-row max-tablet:items-center max-tablet:gap-8 max-tablet:px-frame-padding max-tablet:pt-8 max-tablet:pb-9 ${index === 0 ? "" : "border-l max-tablet:border-t max-tablet:border-l-0"}`}>
            {/* The letter in a square highlight, the same size for all three, with the
                letter in its middle. */}
            <dt className="shrink-0 text-[clamp(120px,14vw,200px)] font-extra-bold max-tablet:text-[clamp(72px,16vw,112px)]">
              <Marker color={item.color} form="square">
                {item.letter}
              </Marker>
            </dt>
            <dd className="max-w-[16em] text-heading leading-[1.6] text-pretty text-ink">
              {item.before}
              <MarkerPhrase
                color={item.color}
                marked={item.marked}
                after={item.after}
              />
            </dd>
          </div>
        ))}
      </dl>

      <div className="grid grid-cols-[4fr_6fr] border-t border-line max-tablet:grid-cols-1">
        <div className="flex items-end px-frame-padding pt-9 pb-11 max-tablet:pb-0">
          <p className="-ml-[0.04em] text-[clamp(44px,6vw,92px)] leading-[0.92] font-extra-bold tracking-[-0.055em] text-ink">
            Today
          </p>
        </div>
        <div className="flex items-end border-l border-line px-frame-padding pt-9 pb-11 max-tablet:border-l-0 max-tablet:pt-7">
          {/* A hyphen that never breaks, twice, so the word never splits at "re-". */}
          <p className="max-w-measure-short text-heading leading-[1.6] text-pretty text-ink">
            PalestinianCauses continues as a project under PCX, and{" "}
            {writers[0].first} and {writers[1].first} now write, translate and
            proofread PCX’s words. PCX reviews, builds, and re‑engineers
            websites, web applications, platforms, and digital products for
            business owners who sell online, and it{" "}
            <MarkerPhrase
              color="deep-tech-purple"
              marked="diagnoses before it re‑engineers"
              after="."
            />
          </p>
        </div>
      </div>
    </WideSection>
  );
};
