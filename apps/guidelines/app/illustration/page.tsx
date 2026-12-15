import type { Metadata } from "next";

import { IllustrationColor } from "../../components/illustration-color";
import { IllustrationInUse } from "../../components/illustration-in-use";
import { IllustrationLibrary } from "../../components/illustration-library";
import { IllustrationOpening } from "../../components/illustration-opening";
import { IllustrationPlatform } from "../../components/illustration-platform";
import { IllustrationRecipe } from "../../components/illustration-recipe";
import { IllustrationRules } from "../../components/illustration-rules";
import { IllustrationSystem } from "../../components/illustration-system";
import { PageFrame } from "../../components/page-frame";
import { metadataFor } from "../../components/page-metadata";
import { Band } from "../../components/section";

export const metadata: Metadata = metadataFor("/illustration");

const links = [
  { id: "the-system", name: "The system" },
  { id: "platform", name: "Platform" },
  { id: "color", name: "Color" },
  { id: "library", name: "Library" },
  { id: "in-use", name: "In use" },
  { id: "draw-a-new-subject", name: "Draw a new subject" },
  { id: "rules", name: "Rules" },
];

const IllustrationPage = function IllustrationPage() {
  return (
    <PageFrame current="/illustration" links={links}>
      <IllustrationOpening />
      <Band />
      <IllustrationSystem />
      <IllustrationPlatform />
      <IllustrationColor />
      <IllustrationLibrary />
      <IllustrationInUse />
      <IllustrationRecipe />
      <IllustrationRules />
    </PageFrame>
  );
};

export default IllustrationPage;
