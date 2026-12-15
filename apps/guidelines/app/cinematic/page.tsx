import type { Metadata } from "next";

import { CinematicBackgrounds } from "../../components/cinematic-backgrounds";
import { CinematicColor } from "../../components/cinematic-color";
import { CinematicLooks } from "../../components/cinematic-looks";
import { CinematicOpening } from "../../components/cinematic-opening";
import { CinematicParts } from "../../components/cinematic-parts";
import { CinematicRules } from "../../components/cinematic-rules";
import { CinematicTemplates } from "../../components/cinematic-templates";
import { PageFrame } from "../../components/page-frame";
import { metadataFor } from "../../components/page-metadata";
import { Band } from "../../components/section";

export const metadata: Metadata = metadataFor("/cinematic");

const links = [
  { id: "the-scene", name: "The scene" },
  { id: "templates", name: "Templates" },
  { id: "color", name: "Color" },
  { id: "backgrounds", name: "Backgrounds" },
  { id: "looks", name: "Looks" },
  { id: "rules", name: "Rules" },
];

const CinematicPage = function CinematicPage() {
  return (
    <PageFrame current="/cinematic" links={links}>
      <CinematicOpening />
      <Band />
      <CinematicParts />
      <CinematicTemplates />
      <CinematicColor />
      <CinematicBackgrounds />
      <CinematicLooks />
      <CinematicRules />
    </PageFrame>
  );
};

export default CinematicPage;
