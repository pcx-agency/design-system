"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import { DatePicker } from "@pcx.agency/design-system/components/date-picker";
import { useState } from "react";

import {
  daysClosed,
  dateInWords,
  firstMonth,
  lastMonth,
  moveInWords,
  planWords,
  projectDueDays,
  storyToday,
  studioDue,
} from "./calendar-data";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import {
  ScreenHead,
  ScreenList,
  ScreenRow,
  RowWords,
  ScreenFoot,
} from "./screen";
import { Section } from "./section";

const [first, ...others] = projectDueDays;

// The plan of the team in the sample tool: every project of the story with its type and its due
// day, the one due first at the top. The first project's due day stands in a date picker at
// the end of its row, so a person moves it there, and the main action saves the plan. The
// change and the save are read out beside the list.
export const CalendarInUse = function CalendarInUse() {
  const [due, setDue] = useState<Date>(studioDue);
  const [change, setChange] = useState<string>(readoutWords.none);
  return (
    <Section
      id="in-use"
      title="In use"
      text="The plan of a team, with the due day of each project. A date picker moves the first one, and only to a day the team works."
      head={
        <Readout label={planWords.readout} className="mt-7">
          {change}
        </Readout>
      }>
      <ScreenHead title={planWords.title} text={planWords.line} />
      <ScreenList>
        {first ? (
          <ScreenRow>
            <RowWords name={first.name} detail={first.type} />
            <DatePicker
              size="small"
              label={planWords.label}
              value={due}
              onValueChange={(day) => {
                if (day) {
                  setDue(day);
                  setChange(moveInWords(day));
                }
              }}
              disabled={daysClosed}
              startMonth={firstMonth}
              endMonth={lastMonth}
              today={storyToday}
            />
          </ScreenRow>
        ) : null}
        {others.map((project) => (
          <ScreenRow key={project.name}>
            <RowWords name={project.name} detail={project.type} />
            <span className="text-small text-ink tabular-nums">
              {dateInWords(project.due)}
            </span>
          </ScreenRow>
        ))}
      </ScreenList>
      <ScreenFoot>
        <Button onClick={() => setChange(planWords.saved)}>
          {planWords.save}
        </Button>
      </ScreenFoot>
    </Section>
  );
};
