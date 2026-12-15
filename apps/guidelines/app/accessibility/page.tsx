import type { Metadata } from "next";

import {
  AccessibilityOpening,
  accessibilitySections,
} from "../../components/accessibility-notes";
import { NoteSections } from "../../components/note-blocks";
import { PageFrame } from "../../components/page-frame";
import { metadataFor } from "../../components/page-metadata";
import { Band } from "../../components/section";

export const metadata: Metadata = metadataFor("/accessibility");

const links = accessibilitySections.map((section) => ({
  id: section.id,
  name: section.title,
}));

const AccessibilityPage = function AccessibilityPage() {
  return (
    <PageFrame current="/accessibility" links={links}>
      <AccessibilityOpening />
      <Band />
      <NoteSections sections={accessibilitySections} />
    </PageFrame>
  );
};

export default AccessibilityPage;
