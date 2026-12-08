import { Facts } from "./screen";
import { sheetDetails } from "./sheet-data";

// The body of a sheet of project details: each fact, its name at the start and its value at
// the end, with a dashed line between them.
export const SheetDetails = function SheetDetails() {
  return <Facts items={sheetDetails} />;
};
