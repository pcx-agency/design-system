import type { MetadataRoute } from "next";

import { websiteAddress } from "../components/website-address";

// What search engines may read. Where the host sets no address, such as a preview, they read
// nothing. With an address, they read every page and find the page list.
const robots = function robots(): MetadataRoute.Robots {
  if (websiteAddress === undefined) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${websiteAddress}/sitemap.xml`,
  };
};

export default robots;
