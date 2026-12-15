import type { Metadata } from "next";

import {
  ClaudeCodeOpening,
  claudeCodeSections,
} from "../../components/claude-code-notes";
import { NoteSections } from "../../components/note-blocks";
import { PageFrame } from "../../components/page-frame";
import { metadataFor } from "../../components/page-metadata";
import { Band } from "../../components/section";

export const metadata: Metadata = metadataFor("/claude-code");

const links = claudeCodeSections.map((section) => ({
  id: section.id,
  name: section.title,
}));

const ClaudeCodePage = function ClaudeCodePage() {
  return (
    <PageFrame current="/claude-code" links={links}>
      <ClaudeCodeOpening />
      <Band />
      <NoteSections sections={claudeCodeSections} />
    </PageFrame>
  );
};

export default ClaudeCodePage;
