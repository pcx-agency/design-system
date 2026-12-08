// The one story every example of the form parts tells: a person starts a project and looks
// after it. Every label, placeholder, description and choice on those pages is taken from here, so
// the examples belong together and no page makes up a story of its own. They are sample
// words, not the words of PCX. A number in them is even, or 5.

export const projectStory = {
  // An input for a name.
  name: {
    label: "Project name",
    placeholder: "Name of the project",
    value: "Studio website",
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
  // An input for an email address. The address is the shared one of the studio. It belongs to
  // no person, and it is the only address an example shows.
  contact: {
    label: "Contact email",
    placeholder: "name@studio.example",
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
    description: "How many people of the studio work on the project.",
  },
  // A multi-line input.
  brief: {
    label: "Project brief",
    placeholder: "What is the project about?",
    description: "A few lines on what the client needs are enough.",
  },
  // A select, with its choices in two groups.
  type: {
    label: "Project type",
    placeholder: "Choose a type",
    groups: [
      {
        name: "On the web",
        choices: [
          { value: "website", label: "Website" },
          { value: "web-application", label: "Web application" },
          { value: "online-store", label: "Online store" },
        ],
      },
      {
        name: "On a phone",
        choices: [
          { value: "iphone-application", label: "iPhone application" },
          { value: "android-application", label: "Android application" },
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
        description: "Everyone you invite can open the project.",
      },
      { value: "link", label: "Anyone with the link", description: "" },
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
    projects: [
      "Studio website",
      "Coffee shop store",
      "Clinic booking",
      "Travel journal",
      "Recipe library",
      "City guide",
    ],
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

// The first few projects of the list, for an example that needs a short one.
export const firstProjects = projectStory.search.projects.slice(0, 3);
