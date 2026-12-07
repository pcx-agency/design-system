import type { Metadata } from "next";
import { Fragment } from "react";

import { ComponentsOpening } from "../../components/components-opening";
import { PageFoot } from "../../components/page-foot";
import { PartsList } from "../../components/parts-list";
import { Band } from "../../components/section";
import { StatusColors } from "../../components/status-colors";
import { TopBar } from "../../components/top-bar";

export const metadata: Metadata = {
  title: "Components: PCX brand guidelines",
};

const links = [
  { id: "parts", name: "Parts" },
  { id: "status-colors", name: "Status colors" },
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
        <PartsList />
        <StatusColors />
        <PageFoot />
      </main>
    </Fragment>
  );
};

export default ComponentsPage;
