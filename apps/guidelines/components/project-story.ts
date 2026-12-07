// The one story every example of the form parts tells: a person starts a project and looks
// after it. Every label, placeholder, hint and choice on those pages is taken from here, so
// the examples belong together and no page makes up a story of its own. They are sample
// words, not the words of PCX. A number in them is even, or 5.

export const projectStory = {
  // An input for a name.
  name: {
    label: "Project name",
    placeholder: "Name of the project",
    value: "Studio website",
    hint: "The name your team sees.",
  },
  // An input for an address, and the words a group puts around it.
  address: {
    label: "Website address",
    before: "https://",
    after: ".example",
    value: "studio",
    hint: "Where the website will live.",
  },
  // An input for an email address.
  contact: {
    label: "Contact email",
    placeholder: "name@studio.example",
    value: "dana@studio.example",
    hint: "Updates on the project go here.",
  },
  // An input for a number.
  team: { label: "Team size", value: 4, hint: "How many people work on it." },
  // A multi-line input.
  brief: {
    label: "Project brief",
    placeholder: "What is the project about?",
    hint: "A few lines are enough.",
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
    hint: "You can change it at any time.",
    choices: [
      { value: "me", label: "Only me", hint: "Nobody else finds it." },
      { value: "team", label: "My team", hint: "Everyone you invite." },
      { value: "link", label: "Anyone with the link", hint: "" },
    ],
  },
  // A group of check boxes.
  updates: {
    label: "Email me when",
    all: "All updates",
    choices: [
      { value: "review", label: "A page is ready to review", hint: "" },
      { value: "comment", label: "Someone leaves a comment", hint: "" },
      { value: "live", label: "The project goes live", hint: "Once only." },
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
  // A link with a button that copies it.
  invite: { label: "Invite link", value: "studio.example/invite/join" },
  // The button that sends a form.
  send: "Save project",
} as const;
