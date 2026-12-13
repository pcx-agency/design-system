import { Badge } from "@pcx-agency/design-system/components/badge";
import {
  MarkerPhrase,
  markerColors,
  markerSurface,
} from "@pcx-agency/design-system/components/marker";
import type { MarkerColor } from "@pcx-agency/design-system/components/marker";

import { founder } from "./pcx-people";

// The accepted voice of PCX, word for word: the five tones by place, each with its example,
// who speaks, and the always and never lines.
const tones: {
  place: string;
  tone: string;
  before: string;
  marked: string;
  after: string;
  color: MarkerColor;
  cell: string;
  size: string;
  form?: "tight";
}[] = [
  {
    place: "The website and the guidelines",
    tone: "Calm and exact",
    before:
      "We always begin by talking to business owners who may not have a technical background, using ",
    marked: "simple, symptom-based language",
    after: " to explain how the issue affects their businesses.",
    color: "electric-blue",
    cell: "col-span-6 max-tablet:col-span-12",
    size: "text-[clamp(22px,2.4vw,34px)] leading-[1.5]",
  },
  {
    place: "A review for an owner",
    tone: "What they see and what it costs",
    before: "You see ",
    marked: "a noticeable drop in mobile phone purchases",
    after:
      " after customers add your products to their carts, particularly compared with your desktop numbers.",
    color: "digital-pink",
    cell: "col-span-6 border-l max-tablet:col-span-12 max-tablet:border-l-0",
    size: "text-[clamp(22px,2.4vw,34px)] leading-[1.5]",
  },
  {
    place: "Inside a product or a technical finding",
    tone: "Precise technical language",
    before: "The issue occurs because the ",
    marked: "server-rendered HTML",
    after: " differs from the client-rendered HTML.",
    color: "deep-tech-purple",
    cell: "col-span-12",
    size: "text-[clamp(24px,3.2vw,46px)] leading-[1.45]",
  },
  {
    place: "A post or a headline",
    tone: "One firm line",
    before: "Pages ",
    marked: "crash entirely",
    after: ", and your visitors leave without informing you.",
    form: "tight",
    color: "innovation-yellow",
    cell: "col-span-7 max-tablet:col-span-12",
    size: "text-[clamp(32px,4.5vw,66px)] leading-[1.16] font-extra-bold",
  },
  {
    place: `${founder.first}’s own experience`,
    tone: "First person, short and true",
    before:
      "When I open my student portal on my mobile phone, I often click the wrong links and buttons, which can be so frustrating that ",
    marked: "I give up",
    after: ".",
    color: "slate",
    cell: "col-span-5 border-l max-tablet:col-span-12 max-tablet:border-l-0",
    size: "text-[clamp(20px,2vw,28px)] leading-[1.55]",
  },
];

// The four speakers, each with its accepted line and a brand color of its own.
const speakers: {
  word: string;
  who: string;
  where: string;
  color: Exclude<MarkerColor, "slate">;
}[] = [
  {
    word: "PCX",
    who: "The brand",
    where: "Where the brand is introduced or defined.",
    color: "deep-tech-purple",
  },
  {
    word: "We",
    who: "The team",
    where: "Where the text explains or helps.",
    color: "electric-blue",
  },
  {
    word: "You",
    who: "The owner",
    where: "As the main word of every text.",
    color: "digital-pink",
  },
  {
    word: "I",
    who: founder.first,
    where: `For ${founder.first}’s own experience or a personal aside, wherever it makes the symptom real.`,
    color: "innovation-yellow",
  },
];

// The always and never lines. Read in order, `before`, `marked` and `after` give each accepted
// line word for word.
const rules: {
  name: string;
  color: MarkerColor;
  lines: { before: string; marked: string; after: string }[];
}[] = [
  {
    name: "Always",
    color: "electric-blue",
    lines: [
      { before: "The diagnosis comes ", marked: "before the work", after: "." },
      {
        before: "Every claim comes with ",
        marked: "the evidence behind it",
        after: ".",
      },
      {
        before:
          "The owner reads symptoms, and the product delivers engineering. The two are ",
        marked: "never mixed in one text",
        after: ".",
      },
    ],
  },
  {
    name: "Never",
    color: "digital-pink",
    lines: [
      {
        before: "",
        marked: "Alarm",
        after: ". A problem is named with its cost, never with fear.",
      },
      { before: "A promise that ", marked: "nothing can measure", after: "." },
      { before: "The origin, used as ", marked: "a reason to buy", after: "." },
    ],
  },
];

// The color of a badge for the color of a highlight: Slate is the ink of the theme.
const badgeColor = (color: MarkerColor) => (color === "slate" ? "ink" : color);

// The head of a part of the section: a heading, and a line under it where the part has one.
const PartHead = function PartHead({
  title,
  text,
}: {
  title: string;
  text?: string;
}) {
  return (
    <div className="border-t border-line px-frame-padding pt-12 pb-10 max-tablet:pt-9 max-tablet:pb-8">
      <h3 className="text-title text-ink">{title}</h3>
      {text === undefined ? null : (
        <p className="mt-3.5 max-w-[34em] text-body text-pretty text-muted-ink">
          {text}
        </p>
      )}
    </div>
  );
};

// The voice as specimens: the sentence that names it, large; the five tones as cells of
// different sizes, each example set at the size of its tone, with its key words under the
// dashed highlight; the four speakers as four highlights at the size of a cell; and always
// and never as two big words, each over its three lines.
export const CoreVoice = function CoreVoice() {
  return (
    <section id="voice" className="rule" aria-labelledby="voice-title">
      <div className="px-frame-padding pt-14 pb-14 max-tablet:pt-10 max-tablet:pb-10">
        <h2 id="voice-title" className="text-title text-ink">
          Voice
        </h2>
        <p className="mt-9 max-w-[14em] text-[clamp(34px,5.4vw,80px)] leading-[1.12] font-extra-bold tracking-[-0.05em] text-ink max-tablet:mt-7">
          PCX speaks like a{" "}
          <MarkerPhrase
            color="deep-tech-purple"
            marked="calm expert"
            after="."
            form="tight"
          />
        </p>
        <p className="mt-8 max-w-[34em] text-lead text-pretty text-muted-ink">
          It examines first and claims second. It uses plain words, exact facts
          and short sentences. The owner leads every text, so “you” comes before
          “we”.
        </p>
      </div>

      <PartHead
        title="Tones, by place"
        text="The examples come from the book The Anatomy of a Failing Website. The last one is shortened from it."
      />
      <ol className="grid grid-cols-12 border-t border-line">
        {tones.map((tone, index) => (
          <li
            key={tone.place}
            className={`flex flex-col gap-10 border-line px-frame-padding pt-9 pb-11 max-tablet:gap-8 ${index < 2 ? "" : "border-t"} ${index === 1 ? "max-tablet:border-t" : ""} ${tone.cell}`}>
            <div>
              <h4 className="text-heading text-ink">{tone.place}</h4>
              <p className="mt-3">
                <Badge point color={badgeColor(tone.color)}>
                  {tone.tone}
                </Badge>
              </p>
            </div>
            <blockquote className="my-auto">
              <p
                className={`max-w-[26em] font-bold tracking-[-0.035em] text-pretty text-ink ${tone.size}`}>
                “{tone.before}
                <MarkerPhrase
                  color={tone.color}
                  marked={tone.marked}
                  after={tone.after}
                  form={tone.form}
                />
                ”
              </p>
            </blockquote>
          </li>
        ))}
      </ol>

      <PartHead title="Who speaks" />
      {/* Each speaker stands in a highlight of its own, at the size of a cell, two to a row:
          who it is on top, the word in the middle and where it speaks at the foot. The word
          is sized from the width of the window, as a word sized from its panel collapses in
          the rows the panels share. The panels of a row share three rows of the grid, so
          their labels, their words and their feet line up, whatever the length of the foot. */}
      <dl className="grid grid-cols-2 gap-4 border-t border-line p-frame-padding max-phone:grid-cols-1 max-phone:gap-3">
        {speakers.map((speaker) => (
          <div
            key={speaker.word}
            className={`row-span-3 grid grid-rows-subgrid justify-items-center gap-0 rounded-field px-8 pt-8 pb-10 text-center max-phone:pb-8 ${markerSurface} ${markerColors[speaker.color]}`}>
            <Badge point color={speaker.color}>
              {speaker.who}
            </Badge>
            {/* PCX is three capitals, so its letters stand a little apart. */}
            <dt
              className={`flex min-h-[280px] items-center py-10 text-[clamp(76px,12.5vw,184px)] leading-[0.82] font-extra-bold text-ink max-tablet:min-h-[200px] max-phone:min-h-0 max-phone:py-8 ${speaker.word === "PCX" ? "tracking-[-0.02em]" : "tracking-[-0.06em]"}`}>
              {speaker.word}
            </dt>
            <dd className="max-w-[20em] text-heading text-balance text-ink max-tablet:text-sub-heading">
              {speaker.where}
            </dd>
          </div>
        ))}
      </dl>

      <div className="grid grid-cols-2 border-t border-line max-phone:grid-cols-1">
        {rules.map((rule, index) => (
          <div
            key={rule.name}
            className={`px-frame-padding pt-12 pb-12 max-tablet:pt-9 max-tablet:pb-10 ${index === 0 ? "" : "border-l border-line max-phone:border-t max-phone:border-l-0"}`}>
            <h3 className="-ml-[0.04em] text-[clamp(48px,8vw,104px)] leading-[0.92] font-extra-bold tracking-[-0.055em] text-ink">
              {rule.name}
            </h3>
            <ul className="mt-10 max-tablet:mt-8">
              {rule.lines.map((line) => (
                <li
                  key={line.marked}
                  className="max-w-[22em] border-t border-dashed border-line py-6 text-heading leading-[1.6] text-pretty text-ink">
                  {line.before}
                  <MarkerPhrase
                    color={rule.color}
                    marked={line.marked}
                    after={line.after}
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};
