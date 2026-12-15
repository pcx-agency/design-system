export type OpeningFact = { term: string; detail: string };

type OpeningFactsProps = { facts: readonly OpeningFact[] };

const ones = [
  "Zero",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
  "Eleven",
  "Twelve",
  "Thirteen",
  "Fourteen",
  "Fifteen",
  "Sixteen",
  "Seventeen",
  "Eighteen",
  "Nineteen",
];

const tens = [
  "",
  "",
  "Twenty",
  "Thirty",
  "Forty",
  "Fifty",
  "Sixty",
  "Seventy",
  "Eighty",
  "Ninety",
];

// A count in words, so the strip reads as text and keeps to the writing rules. A count of a
// hundred or more stands in digits, as no count on the pages reaches it.
export const inWords = function inWords(count: number): string {
  if (!Number.isInteger(count) || count < 0 || count >= 100) {
    return String(count);
  }
  if (count < 20) return ones[count] ?? String(count);
  const ten = tens[Math.floor(count / 10)] ?? "";
  const one = count % 10;
  return one === 0 ? ten : `${ten}-${(ones[one] ?? "").toLowerCase()}`;
};

// Lines between the facts: six columns, then three on a tablet, then two on a phone.
const factBorders = [
  "max-tablet:border-l-0 max-phone:border-l-0",
  "border-l max-tablet:border-l max-phone:border-l",
  "border-l max-tablet:border-l max-phone:border-l-0 max-phone:border-t",
  "border-l max-tablet:border-l-0 max-tablet:border-t max-phone:border-l",
  "border-l max-tablet:border-l max-tablet:border-t max-phone:border-l-0",
  "border-l max-tablet:border-l max-tablet:border-t max-phone:border-l",
];

// On the smallest phones the right padding gives way, so a fact keeps to one line.
const factPadding = [
  "px-frame-padding max-roomy:pl-frame-padding max-roomy:pr-3 max-tablet:px-frame-padding max-compact:pr-2",
  "px-frame-padding max-roomy:px-3 max-tablet:px-frame-padding max-compact:pr-2",
];

// The strip of six facts under an opening.
export const OpeningFacts = function OpeningFacts({
  facts,
}: OpeningFactsProps) {
  return (
    <dl className="col-span-full grid grid-cols-6 border-t border-line max-tablet:grid-cols-3 max-phone:grid-cols-2">
      {facts.map((fact, index) => (
        <div
          key={fact.term}
          className={`grid justify-start gap-1.5 border-line pt-[18px] pb-5 ${factBorders[index] ?? ""} ${factPadding[index === 0 ? 0 : 1]}`}>
          <dt className="label">{fact.term}</dt>
          <dd className="text-sub-heading text-ink tabular-nums max-roomy:text-small max-roomy:font-semi-bold max-tablet:text-sub-heading">
            {fact.detail}
          </dd>
        </div>
      ))}
    </dl>
  );
};
