"use client";

import {
  Fragment,
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type { ComponentProps, ReactNode } from "react";

import { classNames } from "../class-names.ts";

import { Button } from "./button.tsx";
import {
  actionsForCodeBlock,
  codeForCodeBlock,
  contentForCodeBlock,
  folderForCodeBlock,
  footerForCodeBlock,
  headerForCodeBlock,
  holderForCodeBlock,
  languageForCodeBlock,
  lineVariantsForCodeBlock,
  nameForCodeBlock,
  promptForCodeBlock,
  resultForCodeBlock,
  titleForCodeBlock,
  variantsForCodeBlock,
} from "./code-block-classes.ts";
import { Hint, HintContent, HintTrigger } from "./hint.tsx";
import {
  IconCheck,
  IconCopy,
  IconFile,
  IconSignError,
  IconSignSuccess,
  IconTerminal,
} from "./icons.tsx";

// A block of code, from ShadCN's code block, on the tokens of PCX. The code takes the code
// theme of PCX: each piece in the color of its role, from the brand colors and Slate, every one
// at AA on the ground in both themes. `highlightCode`, in `code-highlighter`, splits the
// code into those pieces, on the server or in the browser. ShadCN's `variant` is a `status`
// here, as on the Alert, and its small size is `small`.

// The status of the output of a command: none for code, or a run that failed or passed.
export type StatusForCodeBlock = "none" | "error" | "success";

const StatusContext = createContext<StatusForCodeBlock>("none");

export type PropsForCodeBlock = ComponentProps<"div"> & {
  // The output of a run that failed or passed. The header says it in a word with its mark,
  // and the lines that failed or passed take the wash of its ink.
  status?: StatusForCodeBlock;
  // A small block takes less room around its code, for one line beside an example.
  size?: "default" | "small";
};

export const CodeBlock = function CodeBlock({
  className,
  status = "none",
  size = "default",
  ...props
}: PropsForCodeBlock) {
  return (
    <StatusContext.Provider value={status}>
      <div
        data-slot="code-block"
        data-status={status}
        data-size={size}
        className={classNames(variantsForCodeBlock({ status }), className)}
        {...props}
      />
    </StatusContext.Provider>
  );
};

export type PropsForHeaderForCodeBlock = ComponentProps<"div">;

export const HeaderForCodeBlock = function HeaderForCodeBlock({
  className,
  ...props
}: PropsForHeaderForCodeBlock) {
  return (
    <div
      data-slot="code-block-header"
      className={classNames(headerForCodeBlock, className)}
      {...props}
    />
  );
};

export type PropsForTitleForCodeBlock = ComponentProps<"div"> & {
  // The path of the file, such as `source/components/button.tsx`: its folder stands quiet
  // before its name. With no file, the title is its children, such as "Terminal".
  file?: string;
  // The mark before the title: a file, or a terminal for the output of a command.
  kind?: "file" | "terminal";
};

// The title: a mark, then the folder and the name of the file, in the code family.
export const TitleForCodeBlock = function TitleForCodeBlock({
  className,
  file,
  kind = "file",
  children,
  ...props
}: PropsForTitleForCodeBlock) {
  const cut = file === undefined ? -1 : file.lastIndexOf("/");
  return (
    <div
      data-slot="code-block-title"
      className={classNames(titleForCodeBlock, className)}
      {...props}>
      {kind === "terminal" ? <IconTerminal /> : <IconFile />}
      <span className={holderForCodeBlock}>
        {file === undefined ? (
          <span className={nameForCodeBlock}>{children}</span>
        ) : (
          <Fragment>
            {cut >= 0 ? (
              <span className={folderForCodeBlock}>
                {file.slice(0, cut + 1)}
              </span>
            ) : null}
            <span className={nameForCodeBlock}>{file.slice(cut + 1)}</span>
          </Fragment>
        )}
      </span>
    </div>
  );
};

export type PropsForLanguageForCodeBlock = ComponentProps<"span">;

// The language of the code, quiet, at the end of the header, such as "tsx".
export const LanguageForCodeBlock = function LanguageForCodeBlock({
  className,
  ...props
}: PropsForLanguageForCodeBlock) {
  return (
    <span
      data-slot="code-block-language"
      className={classNames(languageForCodeBlock, className)}
      {...props}
    />
  );
};

const resultWords: Record<Exclude<StatusForCodeBlock, "none">, string> = {
  error: "Failed",
  success: "Passed",
};

export type PropsForResultForCodeBlock = Omit<
  ComponentProps<"span">,
  "children"
> & {
  // The word, in place of "Failed" or "Passed".
  children?: ReactNode;
};

// What the run came to, in the header: the mark of its status and a word. A block with no
// status draws nothing here.
export const ResultForCodeBlock = function ResultForCodeBlock({
  className,
  children,
  ...props
}: PropsForResultForCodeBlock) {
  const status = useContext(StatusContext);
  if (status === "none") {
    return null;
  }
  return (
    <span
      data-slot="code-block-result"
      className={classNames(resultForCodeBlock, className)}
      {...props}>
      {status === "error" ? <IconSignError /> : <IconSignSuccess />}
      {children ?? resultWords[status]}
    </span>
  );
};

export type PropsForActionsForCodeBlock = ComponentProps<"div">;

export const ActionsForCodeBlock = function ActionsForCodeBlock({
  className,
  ...props
}: PropsForActionsForCodeBlock) {
  return (
    <div
      data-slot="code-block-actions"
      className={classNames(actionsForCodeBlock, className)}
      {...props}
    />
  );
};

type Outcome = "idle" | "copied" | "failed";

const words: Record<Outcome, string> = {
  idle: "Copy",
  copied: "Copied",
  failed: "Not copied",
};

export type PropsForCopyButtonForCodeBlock = Omit<
  ComponentProps<typeof Button>,
  "children" | "color" | "size"
> & {
  // The code to copy.
  value: string;
  // What the code is, for the name of the button, such as "the import of the button".
  label?: string;
};

// The button that copies the code: an icon button with a hint, which turns to a check and the
// word "Copied" for a moment, then back. A screen reader hears the same. When the browser
// refuses the clipboard, it says so, and the code stays on the page to copy by hand. It takes
// the press of 44 pixels and the focus outline of every button.
export const CopyButtonForCodeBlock = function CopyButtonForCodeBlock({
  value,
  label = "the code",
  variant = "ghost",
  onClick,
  ...props
}: PropsForCopyButtonForCodeBlock) {
  const [outcome, setOutcome] = useState<Outcome>("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // The words that say the result stand beside the button, not in it: a button's children are
  // read as its name, so a status inside one may go unsaid.
  return (
    <Fragment>
      <Hint>
        <HintTrigger
          render={
            <Button
              data-slot="code-block-copy-button"
              data-outcome={outcome}
              color="ink"
              variant={variant}
              size={outcome === "idle" ? "icon-small" : "small"}
              aria-label={
                outcome === "idle"
                  ? `Copy ${label}`
                  : `${words[outcome]}: ${label}`
              }
              onClick={(event) => {
                onClick?.(event);
                navigator.clipboard
                  .writeText(value)
                  .then(() => "copied" as const)
                  .catch(() => "failed" as const)
                  .then((next) => {
                    setOutcome(next);
                    window.clearTimeout(timer.current);
                    timer.current = window.setTimeout(
                      () => setOutcome("idle"),
                      1200,
                    );
                  });
              }}
              {...props}
            />
          }>
          {outcome === "copied" ? (
            <IconCheck data-icon="inline-start" />
          ) : (
            <IconCopy
              data-icon={outcome === "idle" ? undefined : "inline-start"}
            />
          )}
          {outcome === "idle" ? null : <span>{words[outcome]}</span>}
        </HintTrigger>
        <HintContent>{`Copy ${label}`}</HintContent>
      </Hint>
      <span role="status" className="sr-only">
        {outcome === "idle" ? "" : `${label}: ${words[outcome].toLowerCase()}`}
      </span>
    </Fragment>
  );
};

export type PropsForContentForCodeBlock = ComponentProps<"pre"> & {
  // What the code is, for a screen reader, which names the region by it.
  label?: string;
  // Wrap a long line in place of scrolling sideways.
  isWrapping?: boolean;
  // Count the lines, from `startLine`.
  hasLineNumbers?: boolean;
  startLine?: number;
};

// The code. Given a string, it splits it into lines; given the lines of `highlightCode`, it
// lays each in a line of its own. It is a region named by its label. A block that scrolls
// sideways takes the focus on purpose: it is the way for a keyboard to scroll it, as the rule
// for a scrolling region asks, and the root draws the outline. A block that wraps never
// scrolls sideways, so it leaves the focus to the parts around it.
export const ContentForCodeBlock = function ContentForCodeBlock({
  className,
  children,
  style,
  label = "Code",
  isWrapping = false,
  hasLineNumbers = false,
  startLine = 1,
  ...props
}: PropsForContentForCodeBlock) {
  return (
    <pre
      data-slot="code-block-content"
      data-wrap={isWrapping || undefined}
      data-numbered={hasLineNumbers || undefined}
      dir="ltr"
      role="region"
      aria-label={label}
      tabIndex={isWrapping ? undefined : 0}
      style={{ counterReset: `line ${startLine - 1}`, ...style }}
      className={classNames(contentForCodeBlock, className)}
      {...props}>
      <code data-slot="code-block-code" className={codeForCodeBlock}>
        {typeof children === "string"
          ? children
              .replace(/\n$/, "")
              .split("\n")
              .map((line, index) => (
                <LineForCodeBlock key={index}>{line}</LineForCodeBlock>
              ))
          : children}
      </code>
    </pre>
  );
};

export type PropsForLineForCodeBlock = ComponentProps<"span"> & {
  // A line that was added, taken away or picked out, a command after the prompt of a terminal,
  // or a line of output that failed or passed.
  variant?:
    | "default"
    | "added"
    | "removed"
    | "highlighted"
    | "command"
    | "error"
    | "success";
};

export const LineForCodeBlock = function LineForCodeBlock({
  className,
  variant = "default",
  children,
  ...props
}: PropsForLineForCodeBlock) {
  // An empty line holds a line break, so copying a selection keeps it.
  const isEmpty =
    children === undefined ||
    children === null ||
    children === "" ||
    (Array.isArray(children) && children.length === 0);
  return (
    <span
      data-slot="code-block-line"
      data-variant={variant}
      className={classNames(lineVariantsForCodeBlock({ variant }), className)}
      {...props}>
      <span data-slot="code-block-line-content" className="min-w-0">
        {variant === "command" ? (
          <span
            data-slot="code-block-prompt"
            aria-hidden="true"
            className={promptForCodeBlock}>
            {"$ "}
          </span>
        ) : null}
        {variant === "error" ? <IconSignError /> : null}
        {variant === "success" ? <IconSignSuccess /> : null}
        {isEmpty ? "\n" : (children as ReactNode)}
      </span>
    </span>
  );
};

export type PropsForFooterForCodeBlock = ComponentProps<"div">;

export const FooterForCodeBlock = function FooterForCodeBlock({
  className,
  ...props
}: PropsForFooterForCodeBlock) {
  return (
    <div
      data-slot="code-block-footer"
      className={classNames(footerForCodeBlock, className)}
      {...props}
    />
  );
};
