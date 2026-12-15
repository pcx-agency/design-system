import type { Metadata } from "next";

import { ButtonColors } from "../../../components/button-colors";
import { ButtonIcons } from "../../../components/button-icons";
import { ButtonInUse } from "../../../components/button-in-use";
import { ButtonOpening } from "../../../components/button-opening";
import { ButtonRules } from "../../../components/button-rules";
import { ButtonSizes } from "../../../components/button-sizes";
import { ButtonStates } from "../../../components/button-states";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/button");

const links = [
  { id: "colors", name: "Colors" },
  { id: "sizes", name: "Sizes" },
  { id: "icons", name: "Icons" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const ButtonPage = function ButtonPage() {
  return (
    <PageFrame current="/components" links={links}>
      <ButtonOpening />
      <Band />
      <ButtonColors />
      <ButtonSizes />
      <ButtonIcons />
      <ButtonStates />
      <ButtonInUse />
      <ButtonRules />
    </PageFrame>
  );
};

export default ButtonPage;
