import type { Metadata } from "next";

import { InUseForCodeBlock } from "../../../components/code-block-in-use";
import { LooksForCodeBlock } from "../../../components/code-block-looks";
import { OpeningForCodeBlock } from "../../../components/code-block-opening";
import { RulesForCodeBlock } from "../../../components/code-block-rules";
import { ThemeForCodeBlock } from "../../../components/code-block-theme";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/code-block");

const links = [
  { id: "looks", name: "Looks" },
  { id: "the-theme", name: "The theme" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const PageForCodeBlock = function PageForCodeBlock() {
  return (
    <PageFrame current="/components" links={links}>
      <OpeningForCodeBlock />
      <Band />
      <LooksForCodeBlock />
      <ThemeForCodeBlock />
      <InUseForCodeBlock />
      <RulesForCodeBlock />
    </PageFrame>
  );
};

export default PageForCodeBlock;
