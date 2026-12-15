// The address the host serves the website at, such as https://guidelines.example, with no slash
// at the end. The host sets it in WEBSITE_ADDRESS when the website is built. Where it sets none,
// such as a preview, the page list stays empty and the robots read nothing.
const given = process.env.WEBSITE_ADDRESS?.trim().replace(/\/+$/, "");

export const websiteAddress =
  given === undefined || given === "" ? undefined : given;
