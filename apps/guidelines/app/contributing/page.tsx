import type { Metadata } from "next";

import {
  ContributingOpening,
  contributingSections,
} from "../../components/contributing-notes";
import { NoteSections } from "../../components/note-blocks";
import { PageFrame } from "../../components/page-frame";
import { metadataFor } from "../../components/page-metadata";
import { Band } from "../../components/section";

export const metadata: Metadata = metadataFor("/contributing");

const links = contributingSections.map((section) => ({
  id: section.id,
  name: section.title,
}));

const ContributingPage = function ContributingPage() {
  return (
    <PageFrame current="/contributing" links={links}>
      <ContributingOpening />
      <Band />
      <NoteSections sections={contributingSections} />
    </PageFrame>
  );
};

export default ContributingPage;
