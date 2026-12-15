import type { Metadata } from "next";

import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";
import { TableInUse } from "../../../components/table-in-use";
import { TableKinds } from "../../../components/table-kinds";
import { TableOpening } from "../../../components/table-opening";
import { TableRules } from "../../../components/table-rules";
import { TableSelection } from "../../../components/table-selection";
import { TableSorting } from "../../../components/table-sorting";
import { TableStates } from "../../../components/table-states";

export const metadata: Metadata = metadataFor("/components/table");

const links = [
  { id: "kinds", name: "Kinds" },
  { id: "sorting", name: "Sorting" },
  { id: "selection", name: "Selection" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const TablePage = function TablePage() {
  return (
    <PageFrame current="/components" links={links}>
      <TableOpening />
      <Band />
      <TableKinds />
      <TableSorting />
      <TableSelection />
      <TableStates />
      <TableInUse />
      <TableRules />
    </PageFrame>
  );
};

export default TablePage;
