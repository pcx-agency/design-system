"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@pcx.agency/design-system/components/drawer";
import type { DrawerProps } from "@pcx.agency/design-system/components/drawer";
import { Input } from "@pcx.agency/design-system/components/input";
import { Label } from "@pcx.agency/design-system/components/label";
import { useState } from "react";

import {
  drawerProjects,
  drawerSnapPoints,
  drawerSnapWords as words,
} from "./drawer-data";
import { projectStory } from "./project-story";
import { Readout } from "./readout";
import { Row } from "./row";
import { Section } from "./section";

type SnapPoint = NonNullable<DrawerProps["snapPoint"]>;

const points = drawerSnapPoints.map((point) => point.value);

// The name of a snap point, for the read-out.
const nameOf = function nameOf(point: SnapPoint | null) {
  return (
    drawerSnapPoints.find((entry) => entry.value === point)?.name ?? "Closed"
  );
};

type PropsForSnapDrawer = {
  // The snap point the drawer opens at, and the name of its trigger.
  start: SnapPoint;
  trigger: string;
  // Called with the snap point the drawer rests on, or null once it has closed.
  onRest: (point: SnapPoint | null) => void;
};

// The drawer of the projects of the team, opened at one snap point. It snaps between half the
// window and its full height, and the point it rests on is sent up to the read-out. A search
// field over the list narrows it by name. Each project has a button at the end of its row that
// opens it and closes the drawer, and Close in the footer closes it without a swipe.
const SnapDrawer = function SnapDrawer({
  start,
  trigger,
  onRest,
}: PropsForSnapDrawer) {
  const [isOpen, setIsOpen] = useState(false);
  const [snapPoint, setSnapPoint] = useState<SnapPoint | null>(start);
  const [query, setQuery] = useState("");
  const shown = drawerProjects.filter((project) =>
    project.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <Drawer
      snapPoints={points}
      snapPoint={snapPoint}
      onSnapPointChange={(next) => {
        setSnapPoint(next);
        onRest(next);
      }}
      open={isOpen}
      onOpenChange={(next) => {
        setIsOpen(next);
        if (next) {
          setSnapPoint(start);
          setQuery("");
        }
        onRest(next ? start : null);
      }}>
      <DrawerTrigger
        render={<Button variant="outline" color="ink" className="w-full" />}>
        {trigger}
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{words.title}</DrawerTitle>
          <DrawerDescription>{words.description}</DrawerDescription>
        </DrawerHeader>
        <div className="grid gap-2">
          <Label for={`snap-search-${trigger}`}>
            {projectStory.search.label}
          </Label>
          <Input
            id={`snap-search-${trigger}`}
            type="search"
            autoComplete="off"
            placeholder={projectStory.search.placeholder}
            value={query}
            onChange={(event) => setQuery(event.currentTarget.value)}
          />
        </div>
        {shown.length === 0 ? (
          <p className="text-body text-pretty text-muted-ink">{words.empty}</p>
        ) : null}
        <ul className="dash-between">
          {shown.map((project) => (
            <li
              key={project.name}
              className="flex items-center justify-between gap-6 py-3 first:pt-0 last:pb-0">
              <div className="min-w-0">
                <p className="text-body text-ink">{project.name}</p>
                <p className="text-small text-muted-ink">{project.detail}</p>
              </div>
              <DrawerClose
                render={<Button size="small" variant="outline" color="ink" />}
                aria-label={`${words.open} ${project.name}`}>
                {words.open}
              </DrawerClose>
            </li>
          ))}
        </ul>
        <DrawerFooter>
          <DrawerClose render={<Button variant="ghost" color="ink" />}>
            {words.close}
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
};

// A drawer that rests at half the window or at its full height, and snaps between the two as
// it is dragged. Each row opens it at one of the two points. The point it rests on is read out
// beside the list.
export const DrawerSnapPoints = function DrawerSnapPoints() {
  const [resting, setResting] = useState<SnapPoint | null>(null);

  return (
    <Section
      id="snap-points"
      title="Snap points"
      text="A drawer that rests at half the window, and stops at its full height when it is dragged up."
      head={
        <Readout label="Snap point" className="mt-7">
          {nameOf(resting)}
        </Readout>
      }>
      <ul className="dash-between">
        {drawerSnapPoints.map((point) => (
          <Row
            key={point.value}
            width="large"
            name={point.name}
            description={point.description}
            code={point.code}>
            <SnapDrawer
              start={point.value}
              trigger={point.trigger}
              onRest={setResting}
            />
          </Row>
        ))}
      </ul>
    </Section>
  );
};
