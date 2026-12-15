// The one story every example tells: a team of three runs its projects in one tool and looks
// after them. Every label, placeholder, description and choice, every project with its state, its
// lead and its day, the pages of the Studio website and the steps of its history are taken from
// here, so the examples belong together and no page makes up a story of its own. They are sample
// words, not the words of PCX. A number in them is even, or 5.

// The people of the sample project, for an example that shows a person. The owner of the brand
// approves the name of a person before a page shows it, so no example makes up a person of its
// own: every page takes its people from here, through project-people.ts. The roles are those of
// the sample tool, not the work of a person at PCX. No example shows the email address of a
// person.
export const projectPeople = [
  { name: "Shawqi Hatem", role: "Owner" },
  { name: "Lama Matar", role: "Editor" },
  { name: "Maha Matar", role: "Editor" },
] as const;

// The names alone, in the order of the list, for a line that names a person.
export const ownerName = projectPeople[0].name;
export const editorName = projectPeople[1].name;
export const nextEditorName = projectPeople[2].name;

// The states of the story. A project the team runs is in progress or in review, and a project it
// handed over is done. A page of the Studio website is in review or still a draft.
export const projectStates = {
  progress: "In progress",
  review: "In review",
  draft: "Draft",
  done: "Done",
} as const;

// The projects the team runs, the one due first at the top: the name of each, its type as the
// value of a choice of the select of types, the day it is due, its state, the person who leads
// it, and one sentence on what it is. The first is the project of the story. Every list of
// projects takes these from here, so a project keeps one name, one day, one state, one lead and
// one sentence on every page.
export const storyProjects = {
  studio: {
    name: "Studio website",
    type: "website",
    due: "June 12",
    state: projectStates.progress,
    lead: ownerName,
    about: "A new website for the team, with its work and its people.",
  },
  coffee: {
    name: "Coffee shop store",
    type: "online-store",
    due: "July 4",
    state: projectStates.review,
    lead: editorName,
    about: "An online store that sells the beans of a small coffee shop.",
  },
  clinic: {
    name: "Clinic booking",
    type: "web-application",
    due: "August 20",
    state: projectStates.progress,
    lead: nextEditorName,
    about: "A web application where patients book a visit to the clinic.",
  },
  travel: {
    name: "Travel journal",
    type: "web-application",
    due: "September 8",
    state: projectStates.progress,
    lead: editorName,
    about: "A web application that keeps the notes and the photos of a trip.",
  },
  recipe: {
    name: "Recipe library",
    type: "website",
    due: "October 2",
    state: projectStates.review,
    lead: ownerName,
    about: "A library of family recipes that anyone can search and save.",
  },
  city: {
    name: "City guide",
    type: "website",
    due: "November 6",
    state: projectStates.progress,
    lead: nextEditorName,
    about: "A website that leads a visitor to the best places of a city.",
  },
} as const;

// The projects the team has handed over, the last one first: the name, the type, the day each
// was done and the person who led it. The first two are the ones a short list shows. The whole
// archive is what the list of the Pagination pages through.
export const pastProjects = {
  garden: {
    name: "Garden planner",
    type: "web-application",
    done: "April 20",
    lead: editorName,
  },
  bike: {
    name: "Bike repair shop",
    type: "website",
    done: "March 8",
    lead: ownerName,
  },
  music: {
    name: "Music school",
    type: "website",
    done: "February 26",
    lead: nextEditorName,
  },
  gallery: {
    name: "Art gallery",
    type: "website",
    done: "February 10",
    lead: editorName,
  },
  bakery: {
    name: "Bakery orders",
    type: "online-store",
    done: "January 28",
    lead: ownerName,
  },
  yoga: {
    name: "Yoga studio",
    type: "landing-page",
    done: "January 14",
    lead: nextEditorName,
  },
  hotel: {
    name: "Hotel booking",
    type: "web-application",
    done: "December 18",
    lead: editorName,
  },
  books: {
    name: "Book club",
    type: "client-portal",
    done: "December 2",
    lead: ownerName,
  },
  dental: {
    name: "Dental clinic",
    type: "website",
    done: "November 20",
    lead: nextEditorName,
  },
  farm: {
    name: "Farm market",
    type: "online-store",
    done: "November 4",
    lead: editorName,
  },
  language: {
    name: "Language school",
    type: "web-application",
    done: "October 22",
    lead: ownerName,
  },
  pets: {
    name: "Pet groomer",
    type: "website",
    done: "October 8",
    lead: nextEditorName,
  },
  film: {
    name: "Film festival",
    type: "website",
    done: "September 24",
    lead: editorName,
  },
  climbing: {
    name: "Climbing gym",
    type: "landing-page",
    done: "September 10",
    lead: ownerName,
  },
} as const;

// The pages of the Studio website, in the order of its page list, each with its path and its
// state. The website has these four and no more, and the page a form adds to it is
// `projectStory.page`. The first two wait for the client to review them.
export const studioPages = {
  home: { name: "Home", path: "/", state: projectStates.review },
  about: { name: "About", path: "/about", state: projectStates.review },
  work: { name: "Work", path: "/work", state: projectStates.draft },
  contact: { name: "Contact", path: "/contact", state: projectStates.draft },
} as const;

// The pages of the Studio website in the given state.
export const pagesIn = function pagesIn(
  state: (typeof projectStates)[keyof typeof projectStates],
) {
  return Object.values(studioPages).filter((page) => page.state === state);
};

// The steps of the history of the Studio website, the newest first: what was done, by whom, on
// which day, and the month it falls in. Its launch is the day it is due.
export const studioHistory = [
  {
    change: "Preview shared with the client",
    person: editorName,
    date: "April 24",
    month: "April",
  },
  {
    change: "Launch planned",
    person: ownerName,
    date: "April 20",
    month: "April",
  },
  {
    change: "Words proofread",
    person: ownerName,
    date: "April 16",
    month: "April",
  },
  {
    change: "Phone layouts checked",
    person: nextEditorName,
    date: "April 14",
    month: "April",
  },
  {
    change: "Forms tested",
    person: editorName,
    date: "April 10",
    month: "April",
  },
  {
    change: "Content added",
    person: nextEditorName,
    date: "April 8",
    month: "April",
  },
  {
    change: "Pages built",
    person: editorName,
    date: "April 2",
    month: "April",
  },
  {
    change: "Type chosen",
    person: editorName,
    date: "March 20",
    month: "March",
  },
  {
    change: "Colors chosen",
    person: nextEditorName,
    date: "March 18",
    month: "March",
  },
  {
    change: "Visual design started",
    person: nextEditorName,
    date: "March 16",
    month: "March",
  },
  {
    change: "Layouts reviewed",
    person: ownerName,
    date: "March 12",
    month: "March",
  },
  {
    change: "Page list shared",
    person: nextEditorName,
    date: "March 10",
    month: "March",
  },
  {
    change: "Research finished",
    person: editorName,
    date: "March 6",
    month: "March",
  },
  {
    change: "Brief approved",
    person: ownerName,
    date: "March 2",
    month: "March",
  },
] as const;

// The counts a sentence names, in words: the projects the team runs, the projects it handed
// over, and the pages of the Studio website. A test holds each word to its count.
export const storyCounts = {
  projects: { value: Object.keys(storyProjects).length, words: "six" },
  pastProjects: { value: Object.keys(pastProjects).length, words: "fourteen" },
  pages: { value: Object.keys(studioPages).length, words: "four" },
} as const;

// The projects the team runs whose state is the given one.
export const projectsIn = function projectsIn(
  state: (typeof projectStates)[keyof typeof projectStates],
) {
  return Object.values(storyProjects).filter(
    (project) => project.state === state,
  );
};

const { studio, coffee } = storyProjects;

export const projectStory = {
  // An input for a name. The name is the one of the project of the story, which no other
  // project of the team has. A name another project has already is the one of the second.
  name: {
    label: "Project name",
    placeholder: "Name of the project",
    value: studio.name,
    taken: coffee.name,
    description: "The name your team sees on each page.",
  },
  // An input for an address, and the words a group puts around it.
  address: {
    label: "Website address",
    before: "https://",
    after: ".example",
    value: "studio",
    description:
      "The address people type to reach the website once it goes live.",
  },
  // An input for an email address. The address is the shared one of the team. It belongs to
  // no person, and it is the only address an example shows, so a placeholder names no address.
  contact: {
    label: "Contact email",
    placeholder: "An email address",
    value: "hello@studio.example",
    description:
      "Every update on the project goes to this address, once a week.",
  },
  // An input for a number: the three people of the sample project. A line of words writes the
  // count out, alone or with the people it counts.
  team: {
    label: "Team size",
    value: 3,
    words: "three",
    people: "Three people",
    description: "How many people of the team work on the project.",
  },
  // A multi-line input.
  brief: {
    label: "Project brief",
    placeholder: "What is the project about?",
    description: "A few lines on what the client needs are enough.",
  },
  // The steps of a project, from the plan to the day it goes live, as the choices of a select.
  stage: {
    label: "Stage",
    description: "Where the work stands this week, from the plan to launch.",
    value: "design",
    choices: [
      { value: "plan", label: "Plan" },
      { value: "design", label: "Design" },
      { value: "build", label: "Build" },
      { value: "review", label: "Review" },
      { value: "live", label: "Live" },
    ],
  },
  // A select, with its choices in two groups.
  type: {
    label: "Project type",
    placeholder: "Choose a type",
    groups: [
      {
        name: "Websites",
        choices: [
          { value: "website", label: "Website" },
          { value: "online-store", label: "Online store" },
          { value: "landing-page", label: "Landing page" },
        ],
      },
      {
        name: "Applications",
        choices: [
          { value: "web-application", label: "Web application" },
          { value: "client-portal", label: "Client portal" },
        ],
      },
    ],
  },
  // A radio group.
  access: {
    label: "Who can see the project",
    description: "You can change it at any time.",
    choices: [
      {
        value: "me",
        label: "Only me",
        description: "Nobody but you can find the project.",
      },
      {
        value: "team",
        label: "My team",
        description: `${editorName} and ${nextEditorName} open it too.`,
      },
      {
        value: "link",
        label: "Anyone with the link",
        description: "A client opens the website without an account.",
      },
    ],
  },
  // A group of check boxes.
  updates: {
    label: "Email me when",
    all: "All updates",
    choices: [
      { value: "review", label: "A page is ready to review", description: "" },
      { value: "comment", label: "Someone leaves a comment", description: "" },
      {
        value: "live",
        label: "The project goes live",
        description: "Sent once only, on the day the website opens.",
      },
    ],
  },
  // Switches: settings that take hold at once.
  settings: [
    { value: "summary", label: "Email me a weekly summary" },
    { value: "shared", label: "Show the project to my team" },
  ],
  // A slider with one value, in weeks.
  length: {
    label: "Project length",
    unit: "weeks",
    least: 2,
    most: 24,
    step: 2,
    value: 8,
  },
  // A slider with a range, in dollars.
  budget: {
    label: "Project budget",
    lowest: "Lowest budget",
    highest: "Highest budget",
    least: 2000,
    most: 20_000,
    step: 500,
    value: [4000, 12_000],
  },
  // A search field above a list.
  search: {
    label: "Search projects",
    placeholder: "Name of a project",
    projects: Object.values(storyProjects).map((project) => project.name),
  },
  // A form in a layer over the page, which adds a page to the website of the project.
  page: {
    title: "Add a page",
    description: "It joins the website as a draft.",
    label: "Page name",
    placeholder: "Name of the page",
    value: "Pricing",
    cancel: "Cancel",
    save: "Add page",
  },
  // The two actions of a form that changes the project.
  change: { cancel: "Cancel", save: "Save changes" },
  // A link with a button that copies it.
  invite: { label: "Invite link", value: "studio.example/invite/join" },
  // The button that sends a form.
  send: "Save project",
} as const;

// The name of a type of project, such as "Online store", from the value of its choice.
export const typeName = function typeName(
  value: (typeof storyProjects)[keyof typeof storyProjects]["type"],
): string {
  return (
    projectStory.type.groups
      .flatMap((group) => [...group.choices])
      .find((choice) => choice.value === value)?.label ?? ""
  );
};

// The review of the Coffee shop store in the review tool: its owner sells the beans of a small
// coffee shop online, and the team of PCX goes through the store page by page. The examples
// of the Empty, Skeleton and Spinner pages take their findings, their search and their check of
// speed from here.
export const storyReview = {
  // The pages of the store, in the order of its menu, and whether the team has checked each.
  pages: [
    { key: "home", name: "Home", path: "/", isChecked: true },
    { key: "shop", name: "Shop", path: "/shop", isChecked: true },
    { key: "product", name: "Product page", path: "/beans", isChecked: true },
    { key: "cart", name: "Cart", path: "/cart", isChecked: true },
    { key: "checkout", name: "Checkout", path: "/checkout", isChecked: false },
    { key: "contact", name: "Contact", path: "/contact", isChecked: false },
  ],
  // What the team found, the finding that loses the most orders first, with the page of each,
  // how serious it is, and the orders it costs the store in a week, as the team estimates it.
  findings: [
    {
      key: "keyboard",
      title: "The checkout button hides under the phone keyboard",
      page: "Checkout",
      severity: "critical",
      cost: 40,
    },
    {
      key: "slow",
      title: "Product pages take six seconds to load on a phone",
      page: "Product page",
      severity: "critical",
      cost: 30,
    },
    {
      key: "photos",
      title: "Product photos have no words for a screen reader",
      page: "Product page",
      severity: "major",
      cost: 14,
    },
    {
      key: "titles",
      title: "Two pages share one title in the results of a search",
      page: "Home",
      severity: "major",
      cost: 10,
    },
    {
      key: "email",
      title: "The contact form takes any text as an email address",
      page: "Contact",
      severity: "major",
      cost: 6,
    },
    {
      key: "menu",
      title: "The menu of the store fails in an older browser",
      page: "Home",
      severity: "minor",
      cost: 4,
    },
    {
      key: "cart",
      title: "The cart forgets the items in it after one day",
      page: "Cart",
      severity: "minor",
      cost: 2,
    },
    {
      key: "images",
      title: "Photos of the beans load at full size on a phone",
      page: "Shop",
      severity: "minor",
      cost: 2,
    },
  ],
  // A search through the findings.
  search: {
    label: "Search findings",
    value: "refund",
    empty: "Nothing matches the search",
    text: "Try fewer words, or the name of a page of the store, such as Checkout.",
    clear: "Clear the search",
  },
  // A check of speed that the tool runs, page by page, with the seconds each page took to load
  // on a phone. A page is good up to 2.5 seconds and slow up to 4, the limits search engines
  // use for the largest part of a page.
  speed: {
    title: "Speed check",
    line: "Each page on a phone: good up to 2.5 seconds, slow up to 4.",
    run: "Run the check",
    running: "Checking the pages",
    none: "Not checked",
    results: [
      { key: "home", seconds: 1.6 },
      { key: "shop", seconds: 3.2 },
      { key: "product", seconds: 6 },
      { key: "checkout", seconds: 2.4 },
    ],
  },
} as const;
