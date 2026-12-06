// @ts-check

import configuration from "@pcx.agency/prettier-config/tailwind";

/** @type {import("prettier").Config} */
const configurationForRepository = {
  ...configuration,
  // The stylesheet of the website. It tells the Tailwind plugin the utilities and the colors
  // of the design system, so it sorts their classes in the order Tailwind CSS writes them.
  tailwindStylesheet: "./apps/guidelines/app/globals.css",
};

export default configurationForRepository;
