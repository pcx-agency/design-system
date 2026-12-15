import type { Metadata } from "next";

import { DeviceCells } from "../../components/device-cells";
import { DevicesOpening } from "../../components/devices-opening";
import { DevicesRules } from "../../components/devices-rules";
import { DevicesUnderline } from "../../components/devices-underline";
import { LineColors } from "../../components/line-colors";
import { PageFrame } from "../../components/page-frame";
import { metadataFor } from "../../components/page-metadata";
import { Band } from "../../components/section";

export const metadata: Metadata = metadataFor("/devices");

const links = [
  { id: "devices", name: "The six devices" },
  { id: "line-colors", name: "Line colors" },
  { id: "underline", name: "Underline" },
  { id: "rules", name: "Rules" },
];

const DevicesPage = function DevicesPage() {
  return (
    <PageFrame current="/devices" links={links}>
      <DevicesOpening />
      <Band />
      <DeviceCells />
      <LineColors />
      <DevicesUnderline />
      <DevicesRules />
    </PageFrame>
  );
};

export default DevicesPage;
