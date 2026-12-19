import type { Metadata } from "next";

import { halves } from "./pages";
import { parts } from "./parts";

// What a search engine and a shared link show of each page: its name, a description in the
// words of its lead, and its one address. The layout adds the name of the website to the name.
const descriptions: Record<string, string> = {
  "/brand-core":
    "PCX is a web engineering agency. It reviews, builds, and re-engineers websites, web applications, platforms, and digital products for business owners who sell products or services online.",
  "/logo":
    "The one mark of PCX, with its construction, the room it keeps and its rules.",
  "/color":
    "Four brand colors with fixed codes and Slate do every job, errors and warnings included, each with a scale of shades.",
  "/typography":
    "Gilroy in four weights and eleven styles, each one sized in even pixels.",
  "/layout":
    "Ten steps of space on a unit of four pixels, one frame for every page, and seven widths where a layout changes.",
  "/devices":
    "The lines, margins and points that make a page read as PCX, each with a sample and its rule.",
  "/iconography":
    "The design system takes the icons inside its parts from Lucide, and the large icons of a page and the few that move from Iconly Pro. This page fixes their size, their line, their color and their motion.",
  "/illustration":
    "Drawings that open a section: one subject on one platform, in one brand color, drawn on an isometric grid.",
  "/cinematic":
    "Pictures for portrait posts: real pages of this website, set in space, seen through a camera.",
  "/files":
    "The files of the brand to download, each made from the mark itself, and where the typeface and the icons come from.",
  "/components": `The design system holds ${String(parts.length)} parts. All but the Marker start from ShadCN, and every one takes its colors, its type and its corners from the tokens.`,
  "/accessibility":
    "What the package holds to, each claim backed by a test or a check. Text reaches AA in both themes.",
  "/contributing":
    "Only the team opens issues and pull requests. A part comes in one pull request at a time, through the same checks every time.",
  "/migration":
    "Each breaking release of the package comes with a note of its own.",
  "/claude-code":
    "The rules for Claude Code, an entry point for coding agents: what an agent does to build with the system, and what it leaves alone.",
};

export const metadataFor = function metadataFor(path: string): Metadata {
  const page = halves
    .flatMap((half): readonly { path: string; name: string }[] => half.pages)
    .find((entry) => entry.path === path);
  if (page !== undefined) {
    return {
      title: page.name,
      description: descriptions[page.path],
      alternates: { canonical: page.path },
    };
  }
  const part = parts.find((entry) => `/components/${entry.id}` === path);
  if (part !== undefined) {
    return {
      title: part.name,
      description: `${part.name}, a part of the PCX design system. ${part.note}`,
      alternates: { canonical: path },
    };
  }
  throw new Error(`No page of the guidelines stands at ${path}.`);
};
