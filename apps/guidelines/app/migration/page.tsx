import type { Metadata } from "next";

import {
  MigrationOpening,
  migrationSections,
} from "../../components/migration-notes";
import { NoteSections } from "../../components/note-blocks";
import { PageFrame } from "../../components/page-frame";
import { metadataFor } from "../../components/page-metadata";
import { Band } from "../../components/section";

export const metadata: Metadata = metadataFor("/migration");

const links = migrationSections.map((section) => ({
  id: section.id,
  name: section.title,
}));

const MigrationPage = function MigrationPage() {
  return (
    <PageFrame current="/migration" links={links}>
      <MigrationOpening />
      <Band />
      <NoteSections sections={migrationSections} />
    </PageFrame>
  );
};

export default MigrationPage;
