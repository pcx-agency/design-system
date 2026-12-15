import {
  AppWindow,
  Archive,
  ArrowRight,
  BadgeCheck,
  Bell,
  Bold,
  Coffee,
  CopyPlus,
  CreditCard,
  FolderOpen,
  GitMerge,
  House,
  Inbox,
  Italic,
  LogOut,
  Mail,
  Menu,
  MessageSquare,
  Palette,
  Pause,
  PenLine,
  Pencil,
  Plus,
  Redo2,
  Shapes,
  ShoppingCart,
  Star,
  Stethoscope,
  Store,
  Tag,
  Trash2,
  Underline,
  Undo2,
  UserRound,
  UsersRound,
} from "lucide-react";
import type { LucideProps } from "lucide-react";

// The icons the examples borrow from Lucide, for the things the small set of the design system
// doesn't hold. The set's marks are Lucide icons too, which the package takes in its own file of
// icons, and this is the one file of the website that imports Lucide: where the set has a mark
// (search, close, check, the chevron, globe, bag, calendar, share, settings, invite, copy and
// terminal), an example takes that mark from the package and never borrows one.
//
// A borrowed icon takes the props of the set's own marks: a line of 1.5 on a grid of 16, which
// on Lucide's grid of 24 is 1.5 times 24 over 16. It carries the class `lucide`, as they do, so
// the stylesheet of the components fixes its line at the three sizes as it fixes theirs: 1.5
// pixels at 16 and at 20, and 2 pixels at 24. The size and the color come from the part that
// holds the icon, as for a mark of the set.
const strokeInSet = 1.5;
const sizeInSet = 16;
const lucideSize = 24;

// Every icon here only decorates: the part that holds it says what it means.
const propsBorrowed = {
  "strokeWidth": (strokeInSet * lucideSize) / sizeInSet,
  "aria-hidden": true,
} as const;

// The line and the size are the set's, so an example passes neither.
export type ExampleIconProps = Omit<
  LucideProps,
  "ref" | "size" | "strokeWidth" | "absoluteStrokeWidth" | "nonScalingStroke"
>;

// A window with its bar, for a web application.
export const ExampleIconAppWindow = function ExampleIconAppWindow(
  props: ExampleIconProps,
) {
  return <AppWindow {...propsBorrowed} {...props} />;
};

// A box with its lid, for the action that archives a thing.
export const ExampleIconArchive = function ExampleIconArchive(
  props: ExampleIconProps,
) {
  return <Archive {...propsBorrowed} {...props} />;
};

// An arrow that points to the end, for a link that goes on, and between a value and the one
// that follows it.
export const ExampleIconArrowRight = function ExampleIconArrowRight(
  props: ExampleIconProps,
) {
  return <ArrowRight {...propsBorrowed} {...props} />;
};

// A bell, for the notifications.
export const ExampleIconBell = function ExampleIconBell(
  props: ExampleIconProps,
) {
  return <Bell {...propsBorrowed} {...props} />;
};

// The letter B, for bold words.
export const ExampleIconBold = function ExampleIconBold(
  props: ExampleIconProps,
) {
  return <Bold {...propsBorrowed} {...props} />;
};

// A cup, for a coffee shop.
export const ExampleIconCoffee = function ExampleIconCoffee(
  props: ExampleIconProps,
) {
  return <Coffee {...propsBorrowed} {...props} />;
};

// Two sheets with a plus on the front one, for the action that makes a second of a thing.
export const ExampleIconCopyPlus = function ExampleIconCopyPlus(
  props: ExampleIconProps,
) {
  return <CopyPlus {...propsBorrowed} {...props} />;
};

// An open folder, for the action that opens a project.
export const ExampleIconFolderOpen = function ExampleIconFolderOpen(
  props: ExampleIconProps,
) {
  return <FolderOpen {...propsBorrowed} {...props} />;
};

// A house, for the overview.
export const ExampleIconHouse = function ExampleIconHouse(
  props: ExampleIconProps,
) {
  return <House {...propsBorrowed} {...props} />;
};

// A tray, for the inbox.
export const ExampleIconInbox = function ExampleIconInbox(
  props: ExampleIconProps,
) {
  return <Inbox {...propsBorrowed} {...props} />;
};

// The letter I, leaning, for words in italics.
export const ExampleIconItalic = function ExampleIconItalic(
  props: ExampleIconProps,
) {
  return <Italic {...propsBorrowed} {...props} />;
};

// An arrow that leaves a door, for the action that signs a person out.
export const ExampleIconLogOut = function ExampleIconLogOut(
  props: ExampleIconProps,
) {
  return <LogOut {...propsBorrowed} {...props} />;
};

// An envelope, for the email updates.
export const ExampleIconMail = function ExampleIconMail(
  props: ExampleIconProps,
) {
  return <Mail {...propsBorrowed} {...props} />;
};

// Three lines, for the button that opens the menu of the website.
export const ExampleIconMenu = function ExampleIconMenu(
  props: ExampleIconProps,
) {
  return <Menu {...propsBorrowed} {...props} />;
};

// A speech bubble, for the comments.
export const ExampleIconMessage = function ExampleIconMessage(
  props: ExampleIconProps,
) {
  return <MessageSquare {...propsBorrowed} {...props} />;
};

// A palette, for the theme.
export const ExampleIconPalette = function ExampleIconPalette(
  props: ExampleIconProps,
) {
  return <Palette {...propsBorrowed} {...props} />;
};

// Two bars side by side, for the action that pauses a thing that moves.
export const ExampleIconPause = function ExampleIconPause(
  props: ExampleIconProps,
) {
  return <Pause {...propsBorrowed} {...props} />;
};

// A pencil, for the action that edits a thing.
export const ExampleIconPencil = function ExampleIconPencil(
  props: ExampleIconProps,
) {
  return <Pencil {...propsBorrowed} {...props} />;
};

// A pen over a line, for a writer.
export const ExampleIconPenLine = function ExampleIconPenLine(
  props: ExampleIconProps,
) {
  return <PenLine {...propsBorrowed} {...props} />;
};

// A person, for a profile or an account.
export const ExampleIconPerson = function ExampleIconPerson(
  props: ExampleIconProps,
) {
  return <UserRound {...propsBorrowed} {...props} />;
};

// Two people, for a team.
export const ExampleIconPeople = function ExampleIconPeople(
  props: ExampleIconProps,
) {
  return <UsersRound {...propsBorrowed} {...props} />;
};

// A plus, for the action that adds a thing.
export const ExampleIconPlus = function ExampleIconPlus(
  props: ExampleIconProps,
) {
  return <Plus {...propsBorrowed} {...props} />;
};

// An arrow that turns forward, for the action that does again what was undone.
export const ExampleIconRedo = function ExampleIconRedo(
  props: ExampleIconProps,
) {
  return <Redo2 {...propsBorrowed} {...props} />;
};

// A circle, a square and a triangle, for the team.
export const ExampleIconShapes = function ExampleIconShapes(
  props: ExampleIconProps,
) {
  return <Shapes {...propsBorrowed} {...props} />;
};

// A star, for a thing a person keeps at hand.
export const ExampleIconStar = function ExampleIconStar(
  props: ExampleIconProps,
) {
  return <Star {...propsBorrowed} {...props} />;
};

// A stethoscope, for a clinic.
export const ExampleIconStethoscope = function ExampleIconStethoscope(
  props: ExampleIconProps,
) {
  return <Stethoscope {...propsBorrowed} {...props} />;
};

// A bin, for the action that deletes a thing.
export const ExampleIconTrash = function ExampleIconTrash(
  props: ExampleIconProps,
) {
  return <Trash2 {...propsBorrowed} {...props} />;
};

// The letter U over a line, for underlined words.
export const ExampleIconUnderline = function ExampleIconUnderline(
  props: ExampleIconProps,
) {
  return <Underline {...propsBorrowed} {...props} />;
};

// An arrow that turns back, for the action that undoes the last change.
export const ExampleIconUndo = function ExampleIconUndo(
  props: ExampleIconProps,
) {
  return <Undo2 {...propsBorrowed} {...props} />;
};

// The marks of who contributes: a badge with a check for the owner, who says yes, and two
// branches that meet for the team, which opens and merges every pull request.
export const ExampleIconOwner = function ExampleIconOwner(
  props: ExampleIconProps,
) {
  return <BadgeCheck {...propsBorrowed} {...props} />;
};

export const ExampleIconLead = function ExampleIconLead(
  props: ExampleIconProps,
) {
  return <GitMerge {...propsBorrowed} {...props} />;
};

// The marks of the pages of the store in the sample tool, each for what the page is for: a shop
// front for the shop, a tag for the page of a product, a cart for the cart and a card for the
// checkout. Home takes the house, and Contact the letter.
export const ExampleIconStore = function ExampleIconStore(
  props: ExampleIconProps,
) {
  return <Store {...propsBorrowed} {...props} />;
};

export const ExampleIconTag = function ExampleIconTag(props: ExampleIconProps) {
  return <Tag {...propsBorrowed} {...props} />;
};

export const ExampleIconCart = function ExampleIconCart(
  props: ExampleIconProps,
) {
  return <ShoppingCart {...propsBorrowed} {...props} />;
};

export const ExampleIconCreditCard = function ExampleIconCreditCard(
  props: ExampleIconProps,
) {
  return <CreditCard {...propsBorrowed} {...props} />;
};
