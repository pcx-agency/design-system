"use client";

// The rows of choices of the menu of a board, as one piece for the three pages that show them.

import {
  MenuCheck,
  MenuGroup,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
} from "@pcx.agency/design-system/components/menu";
import { useState } from "react";

import {
  densities,
  startChecks,
  startDensity,
  viewChecks,
} from "./board-choices-data";
import type { Checks, Density } from "./board-choices-data";

// The choices a person changes for real: their state, what changes it, and its read-out.
export const useChoicesForBoard = function useChoicesForBoard() {
  const [checks, setChecks] = useState<Checks>(startChecks);
  const [density, setDensity] = useState<Density>(startDensity);

  const readout = [
    ...viewChecks.map((name) => ({
      label: name,
      value: checks[name] ? "On" : "Off",
    })),
    { label: "Density", value: density },
  ];

  return {
    checks,
    density,
    readout,
    check: (name: string, isOn: boolean) => {
      setChecks((current) => ({ ...current, [name]: isOn }));
    },
    chooseDensity: (value: unknown) => {
      setDensity(densities.find((entry) => entry === value) ?? density);
    },
  };
};

type PropsForViewChecks = {
  // The state the rows show. A held picture leaves it out and shows the start.
  checks?: Checks;
  // What a press on a row does. A held picture leaves it out, so its rows stay as they are.
  onCheck?: (name: string, isOn: boolean) => void;
};

// The rows of checks under their label.
export const ViewChecks = function ViewChecks({
  checks = startChecks,
  onCheck,
}: PropsForViewChecks) {
  return (
    <MenuGroup>
      <MenuLabel>Show</MenuLabel>
      {viewChecks.map((name) => (
        <MenuCheck
          key={name}
          checked={checks[name] ?? false}
          onCheckedChange={
            onCheck === undefined ? undefined : (isOn) => onCheck(name, isOn)
          }>
          {name}
        </MenuCheck>
      ))}
    </MenuGroup>
  );
};

type PropsForDensityDots = {
  // The density the rows show. A held picture leaves it out and shows the start.
  density?: Density;
  // What a press on a row does. A held picture leaves it out, so its rows stay as they are.
  onDensity?: (value: unknown) => void;
};

// The rows of dots under their label.
export const DensityDots = function DensityDots({
  density = startDensity,
  onDensity,
}: PropsForDensityDots) {
  return (
    <MenuGroup>
      <MenuLabel>Density</MenuLabel>
      <MenuRadioGroup value={density} onValueChange={onDensity}>
        {densities.map((entry) => (
          <MenuRadioItem key={entry} value={entry}>
            {entry}
          </MenuRadioItem>
        ))}
      </MenuRadioGroup>
    </MenuGroup>
  );
};
