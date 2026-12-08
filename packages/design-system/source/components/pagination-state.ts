// What a link of the pagination is, decided from what a caller gives it. It lives in a `.ts`
// file so a test runs it with real inputs, which a `.tsx` file can't do.
//
// A link with an `href`, or with an element to render, is a link: an `a`. A link with neither
// is a page that can't be followed, such as the page before the first: a `span`. A `span` has
// no role and takes no name, so the disabled one takes the role "link", with
// `aria-disabled="true"`. A screen reader then says its name and that it is unavailable, also
// below the phone width, where the word of Previous and Next is hidden and the name is all
// there is. A `span` with no `tabindex` stays out of the tab order.
export type StateForPaginationLink = {
  isDisabled: boolean;
  tag: "a" | "span";
  ariaCurrent: "page" | undefined;
  ariaDisabled: "true" | undefined;
  role: "link" | undefined;
};

export const stateForPaginationLink = function stateForPaginationLink({
  href,
  render,
  isActive,
}: {
  href?: string | undefined;
  render?: unknown;
  isActive: boolean;
}): StateForPaginationLink {
  const isDisabled = href === undefined && render === undefined;
  return {
    isDisabled,
    tag: isDisabled ? "span" : "a",
    ariaCurrent: isActive ? "page" : undefined,
    ariaDisabled: isDisabled ? "true" : undefined,
    role: isDisabled ? "link" : undefined,
  };
};
