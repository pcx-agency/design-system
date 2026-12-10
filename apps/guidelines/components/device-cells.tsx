import { devices } from "@pcx-agency/design-system/devices";
import type { DeviceName } from "@pcx-agency/design-system/devices";
import { Fragment } from "react";
import type { ReactNode } from "react";

import { ChipFact, chipValue } from "./chip-fact";
import { CopyButton } from "./copy-button";
import { inWords } from "./opening-facts";

// Lines between the cells: three columns, then two below the narrow width, then one on a phone.
const borders = [
  "",
  "border-l max-phone:border-t max-phone:border-l-0",
  "border-l max-narrow:border-t max-narrow:border-l-0",
  "border-t max-narrow:border-l max-phone:border-l-0",
  "border-t border-l max-narrow:border-l-0",
  "border-t border-l max-phone:border-l-0",
];

// A line of the sample, from edge to edge of its field.
const across = "absolute inset-x-0 h-(--line-hairline)";
const down = "absolute inset-y-0 w-(--line-hairline)";

type Sample = {
  // The device as the ground of its field, where it is one.
  ground?: string;
  // The device as lines and points in its field.
  marks?: ReactNode;
};

// Each device drawn in a field of its own, by its own utility. The rule is the exception: its
// utility runs across the whole window, so its field draws the same hairline in the same color.
const samples: Record<DeviceName, Sample> = {
  hatch: { ground: "hatch" },
  rule: {
    marks: (
      <Fragment>
        <i className={`${across} top-[30%] bg-line`} />
        <i className={`${across} top-[70%] bg-line`} />
        <i className={`${down} left-[22%] bg-line`} />
        <i className={`${down} left-[78%] bg-line`} />
      </Fragment>
    ),
  },
  dash: {
    marks: (
      <Fragment>
        <i className={`${across} top-1/4 dash-top`} />
        <i className={`${across} top-1/2 dash-top`} />
        <i className={`${across} top-3/4 dash-top`} />
        <i className={`${down} left-[64%] dash-left`} />
      </Fragment>
    ),
  },
  point: {
    marks: (
      <Fragment>
        <i className={`${across} top-[60%] dash-top`} />
        <i className={`${down} left-[36%] dash-left`} />
        <i className="absolute top-[60%] left-[36%] -m-1.5 point bg-ground text-frame-ink" />
        <i className="absolute top-[60%] left-[72%] -m-1.5 point-dot text-action" />
      </Fragment>
    ),
  },
  tick: {
    marks: (
      <Fragment>
        <i className={`${across} top-1/2 bg-strong-line`} />
        <i className="absolute inset-x-6 top-1/2 ticks" />
      </Fragment>
    ),
  },
  grid: { ground: "figure-grid" },
};

// The six devices as chips, each with its job, its rule and its class, under a strip that
// names them. The words of a device are the owner's, read from the package.
export const DeviceCells = function DeviceCells() {
  return (
    <section id="devices" className="rule" aria-labelledby="devices-title">
      <div className="flex h-14 items-center justify-between gap-4 px-frame-padding">
        <h2 id="devices-title" className="label text-action">
          Devices
        </h2>
        <p className="label max-phone:hidden">
          {inWords(devices.length)}, each with one rule
        </p>
      </div>
      <div className="rule grid grid-cols-3 max-narrow:grid-cols-2 max-phone:grid-cols-1">
        {devices.map((device, index) => (
          <article
            key={device.key}
            className={`flex flex-col border-line px-5 pt-5 pb-7 max-tablet:px-3.5 max-tablet:pt-3.5 max-tablet:pb-[22px] ${borders[index] ?? ""}`}>
            <div
              className={`relative h-50 overflow-hidden rounded-field inner-ring max-phone:h-40 ${samples[device.key].ground ?? ""}`}
              aria-hidden="true">
              {samples[device.key].marks}
            </div>
            <h3 className="mt-6 text-heading text-ink max-tablet:mt-[18px]">
              {device.name}
            </h3>
            <p className="mt-1.5 mb-3 text-body text-pretty text-muted-ink">
              {device.job}
            </p>
            <dl className="mt-auto dash-between">
              <ChipFact term="Rule">
                <dd className={chipValue}>{device.rule}</dd>
              </ChipFact>
              <ChipFact term="Class">
                <dd className={chipValue}>
                  <CopyButton code={device.utility} />
                </dd>
              </ChipFact>
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
};
