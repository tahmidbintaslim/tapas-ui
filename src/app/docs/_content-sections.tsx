import type { PropDoc, SectionDoc } from "./_content";

const ROOT: PropDoc = {
  name: "...props",
  type: `React.ComponentProps<"section">`,
  description: "Any other section attribute (id, aria-*, data-*, ref) goes to the root element.",
};

export const SECTION_DOCS: Record<string, SectionDoc> = {
  "pricing-table": {
    props: [
      { name: "plans", type: "PricingPlan[]", required: true, description: "{ name, description?, monthly, yearly, features, cta: { label, href, yearlyHref? }, popular? }. yearlyHref is used while Yearly is selected, such as a yearly checkout link." },
      { name: "title", type: "string", default: `"Pricing"`, description: "Heading (h2)." },
      { name: "description", type: "string", description: "Line under the heading." },
      { name: "currency", type: "string", default: `"$"`, description: "Symbol before prices." },
      { name: "monthlyLabel / yearlyLabel", type: "string", default: `"Monthly" / "Yearly"`, description: "Switch labels." },
      { name: "yearlyNote", type: "string", description: "Note beside the switch, such as “2 months free”." },
      ROOT,
    ],
    a11y: ["The period switch is a labelled radio group and works without JavaScript.", "Prices read as “$19 per month”."],
    motion: {
      summary: "Switching the period rolls each price to its new value.",
    },
  },
  "comparison-table": {
    props: [
      { name: "caption", type: "string", required: true, description: "Names the table for screen readers." },
      { name: "plans", type: "string[]", required: true, description: "Column headers." },
      { name: "rows", type: "{ feature: string; values: (boolean | string)[] }[]", required: true, description: "One value per plan." },
      { name: "title", type: "string", description: "Optional heading (h2)." },
      { name: "featureLabel", type: "string", default: `"Feature"`, description: "Header over the feature column." },
      ROOT,
    ],
    a11y: ["Real table markup with a caption, column headers and row headers.", "Checks and dashes read as “Included” and “Not included”.", "On narrow screens the table scrolls inside a focusable region."],
    motion: {
      summary: "Rows fade in top to bottom as the table scrolls into view, so it reads feature by feature.",
    },
  },
  "cta-split": {
    props: [
      { name: "title", type: "string", required: true, description: "Heading (h2)." },
      { name: "primaryAction", type: "{ label; href }", required: true, description: "Filled button." },
      { name: "secondaryAction", type: "{ label; href }", description: "Outline button." },
      { name: "media", type: "ReactNode", required: true, description: "Image or component beside the copy." },
      { name: "description", type: "string", description: "Line under the heading." },
      ROOT,
    ],
    a11y: ["Give the media its own text alternative."],
    motion: {
      summary: "The media floats up and straightens as the band scrolls into view.",
    },
  },
  newsletter: {
    props: [
      { name: "title", type: "string", required: true, description: "Heading (h2)." },
      { name: "action", type: "string", required: true, description: "Where the form posts." },
      { name: "method", type: `"post" | "get"`, default: `"post"`, description: "Form method." },
      { name: "inputLabel", type: "string", default: `"Email address"`, description: "Field label (visually hidden)." },
      { name: "buttonLabel", type: "string", default: `"Subscribe"`, description: "Button text." },
      { name: "note", type: "string", description: "Small print." },
      ROOT,
    ],
    a11y: ["A labelled email field with autocomplete; the form works without JavaScript."],
    motion: {
      summary: "With onSubmit, the form morphs into a success message; a live region announces the result.",
      extraProps: [
        { name: "onSubmit", type: "(email: string) => Promise<void>", description: "Handle the signup yourself; shows sending, success and error states." },
        { name: "successMessage", type: "string", default: `"Thanks, you're subscribed."`, description: "Shown after onSubmit resolves." },
      ],
    },
  },
  "testimonials-wall": {
    props: [
      { name: "items", type: "{ quote; author; role?; avatar? }[]", required: true, description: "Quotes, in reading order." },
      { name: "title", type: "string", description: "Heading (h2)." },
      { name: "description", type: "string", description: "Line under the heading." },
      ROOT,
    ],
    a11y: ["Each quote is a figure with a blockquote and a figcaption naming the author."],
    motion: {
      summary: "Three columns drift slowly upward at different speeds; hover, keyboard focus or the pause button stop them.",
    },
  },
  "testimonial-highlight": {
    props: [
      { name: "quote", type: "string", required: true, description: "The quote, without quotation marks." },
      { name: "author", type: "string", required: true, description: "Who said it." },
      { name: "role", type: "string", description: "Author's role." },
      { name: "company", type: "string", description: "Author's company." },
      { name: "avatar", type: "string", description: "Image URL; initials otherwise." },
      ROOT,
    ],
    a11y: ["A figure with blockquote and figcaption, so the source is tied to the quote."],
    motion: {
      summary: "The quote's words brighten one after another as it scrolls into view. Screen readers hear it as one sentence.",
    },
  },
  "stats-band": {
    props: [
      { name: "stats", type: "{ value; label; prefix?; suffix?; decimals? }[]", required: true, description: "2 to 4 read best. Use real numbers." },
      { name: "title", type: "string", description: "Heading (h2)." },
      { name: "description", type: "string", description: "Line under the heading." },
      ROOT,
    ],
    a11y: ["A description list: each label is the term and the number its value.", "Numbers format with a fixed locale, so server and browser match."],
    motion: {
      summary: "Each number counts up once when the band scrolls into view. The final number is in the page before JavaScript and for screen readers.",
    },
  },
  "social-proof": {
    props: [
      { name: "text", type: "string", required: true, description: "One line. Keep it true." },
      { name: "people", type: "{ name: string; avatar?: string }[]", required: true, description: "Avatar stack; initials when there is no image." },
      { name: "rating", type: "number", description: "Average out of 5; stars plus the number in words." },
      { name: "...props", type: `React.ComponentProps<"div">`, description: "Any other div attribute goes to the root element." },
    ],
    a11y: ["Avatars are decorative; the rating is announced as “Rated 4.8 out of 5”."],
    motion: {
      summary: "Avatars pop in one after another when the row comes into view.",
    },
  },
  "feature-grid": {
    props: [
      { name: "items", type: "{ title; description; icon?: LucideIcon | ReactElement }[]", required: true, description: "Features in reading order. Pass icons as elements (<Zap />) when a server page renders the motion version." },
      { name: "columns", type: "2 | 3 | 4", default: "3", description: "Columns from the lg breakpoint." },
      { name: "title / description", type: "string", description: "Heading (h2) and line under it." },
      ROOT,
    ],
    a11y: ["A list of features, each with its own h3."],
    motion: {
      summary: "Features rise in one after another as the grid scrolls into view.",
    },
  },
  "feature-rows": {
    props: [
      { name: "rows", type: "{ title; description; media; label? }[]", required: true, description: "Rows alternate media sides from the lg breakpoint." },
      { name: "title / description", type: "string", description: "Optional heading (h2) above the rows." },
      ROOT,
    ],
    a11y: ["Copy always comes before media in reading order, whatever side the media shows on."],
    motion: {
      summary: "Each row's media slides in from its own side as it scrolls into view.",
    },
  },
  steps: {
    props: [
      { name: "steps", type: "{ title; description }[]", required: true, description: "In order; 3 or 4 read best." },
      { name: "title / description", type: "string", description: "Heading (h2) and line under it." },
      ROOT,
    ],
    a11y: ["An ordered list; each step is announced as “Step N”."],
    motion: {
      summary: "The line connecting the steps draws across as you scroll them into view.",
    },
  },
  "integrations-grid": {
    props: [
      { name: "items", type: "{ name; description?; logo?; href? }[]", required: true, description: "Tiles; ones with href are links." },
      { name: "title / description", type: "string", description: "Heading (h2) and line under it." },
      ROOT,
    ],
    a11y: ["Logos are decorative; each tile is named by its text.", "Only tiles with an href are links."],
    motion: {
      summary: "Tiles lift and glow in your primary color on hover and keyboard focus.",
    },
  },
  team: {
    props: [
      { name: "people", type: "{ name; role; avatar?; bio?; links? }[]", required: true, description: "Initials replace a missing avatar." },
      { name: "title / description", type: "string", description: "Heading (h2) and line under it." },
      ROOT,
    ],
    a11y: ["Each person's name is an h3.", "Links are named “Ana Diaz on GitHub”, not just “GitHub”."],
    motion: {
      summary: "People rise in one after another as the grid scrolls into view.",
    },
  },
  changelog: {
    props: [
      { name: "entries", type: "{ date; title; version?; items: string[] }[]", required: true, description: "ISO dates; newest first." },
      { name: "title", type: "string", default: `"Changelog"`, description: "Heading (h2)." },
      ROOT,
    ],
    a11y: ["Dates use <time datetime> and format in UTC, so server and browser agree.", "Each release is an article in an ordered list."],
    motion: {
      summary: "Each release rises in as it scrolls into view and its dot pops onto the rail.",
    },
  },
  "blog-grid": {
    props: [
      { name: "posts", type: "BlogCard props[]", required: true, description: "title, excerpt, author, date, href, image?, readTime?, category?" },
      { name: "viewAll", type: "{ label; href }", description: "Link to the full blog." },
      { name: "title / description", type: "string", description: "Heading (h2) and line under it." },
      ROOT,
    ],
    a11y: ["Each post is an article from BlogCard."],
    motion: {
      summary: "Cards rise in one after another as the grid scrolls into view.",
    },
  },
  "faq-two-column": {
    props: [
      { name: "items", type: "{ question; answer }[]", required: true, description: "Questions in order." },
      { name: "contact", type: "{ label; href }", description: "Link for anything not answered." },
      { name: "title", type: "string", default: `"Frequently asked questions"`, description: "Heading (h2)." },
      { name: "description", type: "string", description: "Line under the heading." },
      ROOT,
    ],
    a11y: ["Native details/summary: keyboard and screen-reader support with no JavaScript."],
    motion: {
      summary: "Answers slide open instead of snapping. Still native details/summary underneath.",
    },
  },
  contact: {
    props: [
      { name: "action", type: "string", required: true, description: "Where the form posts (name, email, message)." },
      { name: "details", type: "{ label; value; href? }[]", description: "Contact details beside the form." },
      { name: "submitLabel", type: "string", default: `"Send message"`, description: "Button text." },
      { name: "title / description", type: "string", description: "Heading (h2) and line under it." },
      ROOT,
    ],
    a11y: ["Every field has a visible label and the right input type and autocomplete."],
  },
  "not-found": {
    props: [
      { name: "code", type: "string", default: `"404"`, description: "The big number (decorative)." },
      { name: "title", type: "string", default: `"Page not found"`, description: "The page's h1." },
      { name: "description", type: "string", description: "One line on what happened." },
      { name: "home", type: "{ label; href }", default: `{ label: "Back to home", href: "/" }`, description: "Main way out." },
      { name: "links", type: "{ label; href }[]", description: "Other helpful pages." },
      ROOT,
    ],
    a11y: ["The big number is hidden from screen readers; the h1 says what happened."],
    motion: {
      summary: "The big number tilts toward the mouse pointer.",
    },
  },
  "coming-soon": {
    props: [
      { name: "title", type: "string", required: true, description: "The page's h1." },
      { name: "action", type: "string", required: true, description: "Where the notify form posts." },
      { name: "launchDate", type: "string", description: "ISO date, shown in a <time>. Leave it out rather than invent one." },
      { name: "badge", type: "string", default: `"Coming soon"`, description: "Badge text." },
      { name: "buttonLabel", type: "string", default: `"Notify me"`, description: "Button text." },
      { name: "description", type: "string", description: "Line under the title." },
      ROOT,
    ],
    a11y: ["A labelled email field; the form works without JavaScript.", "No countdown timer, so nothing changes on screen every second."],
    motion: {
      summary: "Badge, title, copy and the notify form rise in one after another, ending on the form.",
    },
  },
  "announcement-bar": {
    props: [
      { name: "message", type: "string", required: true, description: "One short line." },
      { name: "link", type: "{ label; href }", description: "Optional link after the message." },
      { name: "dismissible", type: "boolean", default: "false", description: "Adds a close button; dismissal lasts for the page view." },
      { name: "...props", type: `React.ComponentProps<"div">`, description: "Any other div attribute goes to the root element." },
    ],
    a11y: ["The close button is labelled “Dismiss announcement”."],
    motion: {
      summary: "The link's arrow nudges twice after the page loads, then stays still.",
    },
  },
  "navbar-floating": {
    props: [
      { name: "brand", type: "string", required: true, description: "Name at the left, linked to brandHref." },
      { name: "brandHref", type: "string", default: `"/"`, description: "Where the brand links." },
      { name: "links", type: "{ label; href }[]", required: true, description: "Main navigation." },
      { name: "action", type: "{ label; href }", description: "Button at the right." },
      { name: "...props", type: `React.ComponentProps<"header">`, description: "Any other header attribute goes to the root element." },
    ],
    a11y: ["Links sit in a nav labelled “Main”; on phones they fold into a details/summary menu labelled “Menu”."],
    motion: {
      summary: "Once you scroll, the pill tightens slightly and lifts with a deeper shadow.",
    },
  },
  "footer-simple": {
    props: [
      { name: "brand", type: "string", required: true, description: "Name at the left." },
      { name: "links", type: "{ label; href }[]", required: true, description: "A few links in a nav labelled “Footer”." },
      { name: "note", type: "string", description: "Small print." },
      { name: "...props", type: `React.ComponentProps<"footer">`, description: "Any other footer attribute goes to the root element." },
    ],
    a11y: ["A footer landmark with its own labelled nav."],
  },
};
