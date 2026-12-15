import type { Metadata } from "next";

import { FilesForBrand } from "../../components/files-brand";
import { FilesForLogo } from "../../components/files-logo";
import { FilesOpening } from "../../components/files-opening";
import { FilesSources } from "../../components/files-sources";
import { PageFrame } from "../../components/page-frame";
import { metadataFor } from "../../components/page-metadata";
import { Band } from "../../components/section";

export const metadata: Metadata = metadataFor("/files");

const links = [
  { id: "logo-files", name: "Logo files" },
  { id: "brand-files", name: "Brand files" },
  { id: "typeface-and-icons", name: "Typeface and icons" },
];

// The files of the brand, and only them: the logo files, the brand files for the networks and
// the screens, then where the typeface and the icons come from, under their licenses. The rules
// stay on the pages that hold them.
const FilesPage = function FilesPage() {
  return (
    <PageFrame current="/files" links={links}>
      <FilesOpening />
      <Band />
      <FilesForLogo />
      <FilesForBrand />
      <FilesSources />
    </PageFrame>
  );
};

export default FilesPage;
