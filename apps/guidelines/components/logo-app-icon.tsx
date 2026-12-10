import { color } from "@pcx-agency/design-system/color";
import { IconClose } from "@pcx-agency/design-system/components/icons";
import { logoMeasures } from "@pcx-agency/design-system/logo";
import type { ReactNode } from "react";

import { bar } from "./logo";
import { LogoIcon, iconShares, iconSizes, scaleInTab } from "./logo-icon";
import { inBars } from "./logo-words";
import { inWords } from "./opening-facts";
import { Section } from "./section";

const { logo } = color;

type ShownProps = {
  // Where the icon stands.
  name: string;
  // What the drawing says of it.
  note: string;
  // More classes of the figure, such as its place in the grid.
  className?: string;
  children: ReactNode;
};

// One drawing of the icon, with its name and a note under it.
const Shown = function Shown({
  name,
  note,
  className = "",
  children,
}: ShownProps) {
  return (
    <figure className={`flex flex-col border-line ${className}`}>
      <div className="flex grow flex-col overflow-hidden" aria-hidden="true">
        {children}
      </div>
      <figcaption className="flex justify-between gap-4 border-t border-line px-frame-padding py-4 label">
        <span>{name}</span>
        <span>{note}</span>
      </figcaption>
    </figure>
  );
};

// A share of the side of the icon, as CSS writes it.
const share = function share(value: number) {
  return `${Math.round(value * 10000) / 100}%`;
};

// The room at one side of the mark: a hatched band, from the top of the icon to its foot.
const band = "absolute inset-y-0 hatch-frame border-frame-ink";

const room = inBars(logoMeasures.iconRoom * bar);

// How many times its size a home screen icon is drawn: a phone draws it a third of its file.
const homeScale = 3;

// The name under the icon on a home screen, in the words of the owner.
const homeName = "PCX Agency";

type LogoAppIconProps = {
  // The title of the page, as a browser writes it in a tab.
  title: string;
};

// The icon of the brand: its measures, and the two places a person meets it, a home screen
// and a browser tab. Each is drawn enlarged, so the icon is never placed small on this page.
export const LogoAppIcon = function LogoAppIcon({ title }: LogoAppIconProps) {
  return (
    <Section
      id="app-icon"
      title="App icon"
      text={`The icon is the whole mark, light, on a square of Deep Tech Purple. The mark keeps ${room.toLowerCase()} of room at each side, and the corners are corners of the design system.`}
      isFlush>
      <div className="grid grow grid-cols-2 max-narrow:grid-cols-1">
        <Shown name="The icon" note={room} className="max-narrow:border-b">
          <div className="flex grow items-center justify-center py-16">
            {/* The square of the icon, in line: the two bands of room, and the mark between
                them in the ink of the page. */}
            <div className="relative size-[180px] overflow-hidden rounded-field border border-frame-ink">
              <i
                className={`left-0 border-r border-dashed ${band}`}
                style={{ width: share(iconShares.room) }}
              />
              <i
                className={`right-0 border-l border-dashed ${band}`}
                style={{ width: share(iconShares.room) }}
              />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox={logo.viewBox}
                className="absolute block h-auto fill-ink"
                style={{
                  left: share(iconShares.room),
                  top: share(iconShares.top),
                  width: share(iconShares.mark),
                }}>
                <path d={logo.path} />
              </svg>
            </div>
          </div>
        </Shown>
        <Shown
          name="Home screen"
          note={`${inWords(homeScale)} times its size`}
          className="border-l max-narrow:border-l-0">
          <div className="flex grow flex-col items-center justify-center gap-5 py-16">
            <span className="block overflow-hidden rounded-field">
              <LogoIcon size={iconSizes.appIcon} />
            </span>
            <span className="text-title text-ink">{homeName}</span>
          </div>
        </Shown>
        <Shown
          name="Browser tab"
          note={`${inWords(scaleInTab)} times its size`}
          className="col-span-2 border-t max-narrow:col-span-1">
          {/* The strip of tabs takes the fill of a margin. The tab in front stands on the line
              under the strip, and hides it. */}
          <div className="flex items-end border-b border-strong-line bg-margin-fill px-frame-padding pt-14">
            <div className="-mb-px flex h-32 min-w-0 grow items-center gap-6 rounded-t-field border border-b-0 border-strong-line bg-ground px-8 [corner-shape:squircle] max-phone:gap-4 max-phone:px-5">
              <span className="block flex-none overflow-hidden rounded-control">
                <LogoIcon size={iconSizes.tab * scaleInTab} />
              </span>
              <span className="min-w-0 grow truncate text-title text-ink max-phone:text-heading">
                {title}
              </span>
              <IconClose className="size-8 flex-none text-muted-ink max-phone:hidden" />
            </div>
          </div>
          <div className="h-16 flex-none max-phone:h-12" />
        </Shown>
      </div>
    </Section>
  );
};
