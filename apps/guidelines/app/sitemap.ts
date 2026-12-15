import type { MetadataRoute } from "next";

import { pageOrder } from "../components/page-order";
import { websiteAddress } from "../components/website-address";

// The page list for search engines: every page of both halves, and every part.
// It needs the address the host serves the website at, so where the host sets none, such as a
// preview, it is empty.
const pagesList = function pagesList(): MetadataRoute.Sitemap {
  if (websiteAddress === undefined) return [];
  return pageOrder.map((page) => ({ url: `${websiteAddress}${page.path}` }));
};

export default pagesList;
