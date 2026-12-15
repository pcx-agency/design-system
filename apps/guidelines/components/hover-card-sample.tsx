import { ContentForHoverCard } from "@pcx.agency/design-system/components/hover-card";
import type { PropsForContentForHoverCard } from "@pcx.agency/design-system/components/hover-card";
import { Fragment } from "react";

import { projectPreview } from "./hover-card-data";
import type { PreviewForHoverCard } from "./hover-card-data";
import { Facts } from "./screen";

type PropsForBodyInCard = { card: PreviewForHoverCard };

// What a card holds: the name in the sub-heading style, a quiet sentence of one or two lines
// under it, and a few facts under it in the compact list, each label at the start and its
// value at the end. The facts stand 16 pixels under the sentence, the room of the card at its
// sides, so the sentence reads with the name over it and not with the first fact.
export const BodyInCard = function BodyInCard({ card }: PropsForBodyInCard) {
  return (
    <Fragment>
      <p className="text-sub-heading text-ink">{card.name}</p>
      <p className="mt-1 text-small text-muted-ink">{card.line}</p>
      <Facts
        isCompact
        className="mt-4"
        items={card.facts.map((fact) => ({
          term: fact.label,
          value: fact.value,
        }))}
      />
    </Fragment>
  );
};

type PropsForSampleForHoverCard = Pick<
  PropsForContentForHoverCard,
  "className" | "collisionAvoidance" | "container" | "side"
> & { card?: PreviewForHoverCard };

// The card of the project, the one every example of the page opens, or the card it is given.
export const SampleForHoverCard = function SampleForHoverCard({
  card = projectPreview,
  ...props
}: PropsForSampleForHoverCard) {
  return (
    <ContentForHoverCard {...props}>
      <BodyInCard card={card} />
    </ContentForHoverCard>
  );
};
