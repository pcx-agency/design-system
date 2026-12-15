"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import { Label } from "@pcx.agency/design-system/components/label";
import {
  OneTimeCode,
  OneTimeCodeGroup,
  OneTimeCodeInput,
  OneTimeCodeSeparator,
} from "@pcx.agency/design-system/components/one-time-code";
import { Fragment, useId, useState } from "react";
import type { FormEvent } from "react";

import { confirmation } from "./one-time-code-data";
import { Readouts } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead, ScreenList, ScreenRow } from "./screen";
import { Section } from "./section";
import { StatusMessage } from "./status-message";

const { length, value, address } = confirmation;

// The two groups of three the code stands in, and the place of each character.
const places = [
  [0, 1, 2],
  [3, 4, 5],
] as const;

// What is wrong with the code after Confirm, if anything. A code that stops short and a code
// that is not the one sent say different words.
const mistakes = {
  short: "Enter all six digits of the code.",
  wrong: "The code is not the one we sent. Check it and try again.",
} as const;

// The screen of the sample tool that confirms the address of the studio. The code is typed or
// pasted, and what stands in it so far is read out. Confirm checks it, and says under the code
// what is wrong, in its own words: the form leaves out the browser's check, whose bubble would
// stop a short code before Confirm can say so. The part stands outside a Field here, with a
// `Label` that points at its first character, and marks the error with `aria-invalid`.
export const OneTimeCodeInUse = function OneTimeCodeInUse() {
  const identity = useId();
  const [code, setCode] = useState("");
  const [mistake, setMistake] = useState<keyof typeof mistakes | null>(null);
  const [result, setResult] = useState<string>(readoutWords.none);

  const confirm = function confirm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (code.length < length) {
      setMistake("short");
    } else if (code !== value) {
      setMistake("wrong");
    } else {
      setMistake(null);
      setResult(`${address} confirmed`);
    }
  };

  const resend = function resend() {
    setCode("");
    setMistake(null);
    setResult("A new code was sent");
  };

  const codeId = `${identity}-code`;
  const messageId = `${identity}-message`;

  return (
    <Section
      id="in-use"
      title="In use"
      text={`The screen that confirms the address of the studio. The code of this example is ${value}: type it, or paste it, and the read-out follows each digit.`}
      head={
        <Readouts
          className="mt-7"
          items={[
            {
              label: "Code so far",
              value: code === "" ? readoutWords.none : code,
              isSilent: true,
            },
            { label: "Last result", value: result },
          ]}
        />
      }>
      <form onSubmit={confirm} noValidate>
        <ScreenHead
          title="Confirm the address"
          text={`A code of six digits was sent to ${address}. Enter it to finish.`}>
          <Button type="submit" size="small">
            Confirm
          </Button>
        </ScreenHead>
        <ScreenList>
          <li className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-8 gap-y-3 py-5 max-narrow:grid-cols-1">
            <div className="grid gap-1">
              <Label for={codeId}>{confirmation.label}</Label>
              <p className="text-small text-muted-ink">
                It stays good for ten minutes after the message arrives.
              </p>
            </div>
            <div className="grid justify-items-end gap-2 max-narrow:justify-items-start">
              <OneTimeCode
                id={codeId}
                name="code"
                length={length}
                value={code}
                onValueChange={(next) => {
                  setCode(next);
                  setMistake(null);
                }}
                aria-invalid={mistake === null ? undefined : true}
                aria-describedby={mistake === null ? undefined : messageId}>
                {places.map((group, place) => (
                  <Fragment key={group[0]}>
                    {place > 0 ? <OneTimeCodeSeparator /> : null}
                    <OneTimeCodeGroup>
                      {group.map((index) => (
                        <OneTimeCodeInput key={index} index={index} />
                      ))}
                    </OneTimeCodeGroup>
                  </Fragment>
                ))}
              </OneTimeCode>
              {mistake === null ? null : (
                <StatusMessage id={messageId} status="error">
                  {mistakes[mistake]}
                </StatusMessage>
              )}
            </div>
          </li>
          <ScreenRow>
            <div className="grid gap-1">
              <p className="text-body text-ink">The message did not arrive</p>
              <p className="text-small text-muted-ink">
                A new code replaces the old one, so use only the latest message.
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              color="ink"
              size="small"
              onClick={resend}>
              Send a new code
            </Button>
          </ScreenRow>
        </ScreenList>
      </form>
    </Section>
  );
};
