import type { Metadata } from "next";

import { AvatarColors } from "../../../components/avatar-colors";
import { AvatarGroups } from "../../../components/avatar-groups";
import { AvatarInUse } from "../../../components/avatar-in-use";
import { AvatarOpening } from "../../../components/avatar-opening";
import { AvatarRules } from "../../../components/avatar-rules";
import { AvatarShapes } from "../../../components/avatar-shapes";
import { AvatarSizes } from "../../../components/avatar-sizes";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/avatar");

const links = [
  { id: "sizes", name: "Sizes" },
  { id: "shapes", name: "Shapes" },
  { id: "colors", name: "Colors" },
  { id: "group", name: "Group" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const AvatarPage = function AvatarPage() {
  return (
    <PageFrame current="/components" links={links}>
      <AvatarOpening />
      <Band />
      <AvatarSizes />
      <AvatarShapes />
      <AvatarColors />
      <AvatarGroups />
      <AvatarInUse />
      <AvatarRules />
    </PageFrame>
  );
};

export default AvatarPage;
