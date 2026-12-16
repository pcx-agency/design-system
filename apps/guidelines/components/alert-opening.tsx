import {
  Alert,
  AlertAction,
  AlertClose,
  AlertDescription,
  AlertTitle,
} from "@pcx.agency/design-system/components/alert";
import { Button } from "@pcx.agency/design-system/components/button";
import { alertMeasures as measures } from "@pcx.agency/design-system/measures/alert";
import { Fragment } from "react";

import { alertOnTwoButtons } from "./alert-data";
import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";

const { parts, statuses, tile, descriptionWidth } = measures;

const facts = [
  { term: "Parts", detail: inWords(parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "None" },
  { term: "Statuses", detail: inWords(statuses) },
  { term: "Tile", detail: `${tile.size}px` },
  { term: "Words", detail: `${descriptionWidth}px` },
];

const { words, action, second } = alertOnTwoButtons;

// The figure holds the whole alert large on its guides: the tile of the status, the title, the
// words, two actions and the close button. It is a picture, so its buttons take no focus and no
// press: the sections below hold the alerts that answer.
export const AlertOpening = function AlertOpening() {
  return (
    <Opening
      title="Alert"
      lead={
        <Fragment>
          A message that stands in the page,{" "}
          <Highlight>about the page</Highlight>. It is one shape in the color of
          its status, with its sign in a tile, the words, and a place for its
          actions.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="An error with two actions">
          <div className="w-full max-w-120" inert aria-hidden>
            <Alert status="error">
              <AlertTitle>{words.title}</AlertTitle>
              <AlertDescription>{words.text}</AlertDescription>
              <AlertAction>
                <Button variant="ghost" color="ink" size="small">
                  {second}
                </Button>
                <Button color="digital-pink" size="small">
                  {action}
                </Button>
              </AlertAction>
              <AlertClose />
            </Alert>
          </div>
        </PartFigure>
      }
    />
  );
};
