import type { Metadata } from "next";
import { Fragment } from "react";

import { ButtonColors } from "../../components/button-colors";
import { ButtonIcons } from "../../components/button-icons";
import { ButtonSizes } from "../../components/button-sizes";
import { ButtonStates } from "../../components/button-states";
import { ComponentsOpening } from "../../components/components-opening";
import { ComponentsRules } from "../../components/components-rules";
import { PageFoot } from "../../components/page-foot";
import { Band } from "../../components/section";
import { TopBar } from "../../components/top-bar";

export const metadata: Metadata = {
  title: "Components: PCX brand guidelines",
};

const links = [
  { id: "button", name: "Button" },
  { id: "sizes", name: "Sizes" },
  { id: "icons", name: "Icons" },
  { id: "states", name: "States" },
  { id: "rules", name: "Rules" },
];

const ComponentsPage = function ComponentsPage() {
  return (
    <Fragment>
      <a
        className="absolute -top-16 left-4 z-30 rounded-control bg-ink px-3 py-2 font-semi-bold text-ground focus:top-3"
        href="#main">
        Skip to the content
      </a>
      <TopBar current="/components" links={links} />
      <main
        id="main"
        className="frame-margins mx-auto max-w-frame px-frame-margin">
        <ComponentsOpening />
        <Band />
        <ButtonColors />
        <ButtonSizes />
        <ButtonIcons />
        <ButtonStates />
        <ComponentsRules />
        <PageFoot />
      </main>
    </Fragment>
  );
};

export default ComponentsPage;
