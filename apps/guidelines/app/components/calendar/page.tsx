import type { Metadata } from "next";

import { CalendarDatePicker } from "../../../components/calendar-date-picker";
import { CalendarInUse } from "../../../components/calendar-in-use";
import { CalendarLimits } from "../../../components/calendar-limits";
import { CalendarModes } from "../../../components/calendar-modes";
import { CalendarOpening } from "../../../components/calendar-opening";
import { CalendarRules } from "../../../components/calendar-rules";
import { CalendarStates } from "../../../components/calendar-states";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/calendar");

const links = [
  { id: "modes", name: "Modes" },
  { id: "limits", name: "Limits" },
  { id: "date-picker", name: "Date picker" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const CalendarPage = function CalendarPage() {
  return (
    <PageFrame current="/components" links={links}>
      <CalendarOpening />
      <Band />
      <CalendarModes />
      <CalendarLimits />
      <CalendarDatePicker />
      <CalendarStates />
      <CalendarInUse />
      <CalendarRules />
    </PageFrame>
  );
};

export default CalendarPage;
