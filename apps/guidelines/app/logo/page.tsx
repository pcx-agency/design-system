import type { Metadata } from "next";

import { LogoAppIcon } from "../../components/logo-app-icon";
import { LogoClearSpace } from "../../components/logo-clear-space";
import { LogoConstruction } from "../../components/logo-construction";
import { LogoGrounds } from "../../components/logo-grounds";
import { LogoMeaning } from "../../components/logo-meaning";
import { LogoMisuse } from "../../components/logo-misuse";
import { LogoOpening } from "../../components/logo-opening";
import { LogoPlacement } from "../../components/logo-placement";
import { LogoRules } from "../../components/logo-rules";
import { LogoSizes } from "../../components/logo-sizes";
import { PageFrame } from "../../components/page-frame";
import { metadataFor } from "../../components/page-metadata";
import { Band } from "../../components/section";

// The title of the tab the App icon section shows, as a browser writes it.
const title = "Logo: PCX brand guidelines";

export const metadata: Metadata = metadataFor("/logo");

const links = [
  { id: "grounds", name: "Grounds" },
  { id: "meaning", name: "Meaning" },
  { id: "construction", name: "Construction" },
  { id: "clear-space", name: "Clear space" },
  { id: "smallest-size", name: "Smallest size" },
  { id: "placement", name: "Placement" },
  { id: "app-icon", name: "App icon" },
  { id: "misuse", name: "Misuse" },
  { id: "rules", name: "Rules" },
];

const LogoPage = function LogoPage() {
  return (
    <PageFrame current="/logo" links={links}>
      <LogoOpening />
      <Band />
      <LogoGrounds />
      <LogoMeaning />
      <LogoConstruction />
      <LogoClearSpace />
      <LogoSizes />
      <LogoPlacement />
      <LogoAppIcon title={title} />
      <LogoMisuse />
      <LogoRules />
    </PageFrame>
  );
};

export default LogoPage;
