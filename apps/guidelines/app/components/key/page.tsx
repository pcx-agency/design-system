import type { Metadata } from "next";

import { KeyInPlace } from "../../../components/key-in-place";
import { KeyInUse } from "../../../components/key-in-use";
import { KeyKeys } from "../../../components/key-keys";
import { KeyOpening } from "../../../components/key-opening";
import { KeyRules } from "../../../components/key-rules";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/key");

const links = [
  { id: "keys", name: "Keys" },
  { id: "in-place", name: "In place" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const KeyPage = function KeyPage() {
  return (
    <PageFrame current="/components" links={links}>
      <KeyOpening />
      <Band />
      <KeyKeys />
      <KeyInPlace />
      <KeyInUse />
      <KeyRules />
    </PageFrame>
  );
};

export default KeyPage;
