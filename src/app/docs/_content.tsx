import { HERO_DOCS } from "./_content-heroes";
import { FX_DOCS } from "./_content-fx";
import { SECTION_DOCS } from "./_content-sections";
import { PROOF_DOCS } from "./_content-proof";
import { STORY_DOCS } from "./_content-story";

export interface PropDoc {
  name: string;
  type: string;
  default?: string;
  required?: boolean;
  description: string;
}

/** The optional motion version of a section, shown behind the docs Plain/Motion switch. */
export interface MotionDoc {
  /** Props only the motion version has. */
  extraProps?: PropDoc[];
  /** What moves, in one or two sentences. */
  summary: string;
}

export interface SectionDoc {
  props: PropDoc[];
  /** Accessibility notes worth knowing before you ship it. */
  a11y: string[];
  /** Narrow previews (cards) sit in a centered column. */
  narrow?: boolean;
  motion?: MotionDoc;
}

const ROOT_PROPS = (el: string): PropDoc => ({
  name: "...props",
  type: `React.ComponentProps<"${el}">`,
  description: `Any other ${el} attribute (id, aria-*, data-*, ref) goes to the root element.`,
});

const BASE_DOCS: Record<string, SectionDoc> = {
  navbar: {
    props: [
      { name: "brand", type: "string", required: true, description: "Name shown on the left, linked to brandHref." },
      { name: "brandHref", type: "string", default: `"/"`, description: "Where the brand links to." },
      { name: "links", type: "{ label: string; href: string }[]", required: true, description: "Main navigation links." },
      { name: "action", type: "{ label: string; href: string }", description: "Optional call to action on the right." },
      ROOT_PROPS("header"),
    ],
    a11y: [
      "Links sit in a <nav aria-label=\"Main\">.",
      "On phones the links fold into a details/summary menu that works without JavaScript; the toggle is labelled “Menu”.",
    ],
    motion: {
      summary: "Sticks to the top, slides away while you scroll down and comes back as soon as you scroll up or tab into it.",
    },
  },
  hero: {
    props: [
      { name: "title", type: "string", required: true, description: "The headline, rendered as the page's h1." },
      { name: "eyebrow", type: "string", description: "Small badge above the title." },
      { name: "description", type: "string", description: "Supporting line under the title." },
      { name: "primaryAction", type: "{ label: string; href: string }", description: "Filled button." },
      { name: "secondaryAction", type: "{ label: string; href: string }", description: "Outline button." },
      ROOT_PROPS("section"),
    ],
    a11y: ["The title is an h1, so use one Hero per page."],
    motion: {
      summary: "The title's words rise in one after another, then the description and buttons follow.",
    },
  },
  "logo-cloud": {
    props: [
      { name: "logos", type: "{ name: string; logo?: ReactNode }[]", required: true, description: "Companies to show. Without a logo the name is shown as text." },
      { name: "title", type: "string", default: `"Trusted by teams at"`, description: "Line above the logos." },
      ROOT_PROPS("section"),
    ],
    a11y: ["When a logo is given, the company name stays available to screen readers as visually hidden text."],
    motion: {
      summary: "Names fade in one after another as the strip scrolls into view.",
    },
  },
  "bento-grid": {
    props: [
      { name: "items", type: "BentoItem[]", required: true, description: "Tiles: { title, description, icon?, size? }." },
      { name: "items[].size", type: `"default" | "wide" | "tall" | "large"`, default: `"default"`, description: "Cells the tile spans from the md breakpoint up." },
      { name: "items[].icon", type: "LucideIcon | ReactElement", description: "Icon shown above the title: a component, or an element such as <Zap /> (use an element when a server page renders the motion version)." },
      { name: "title", type: "string", description: "Optional heading above the grid." },
      ROOT_PROPS("section"),
    ],
    a11y: ["Tiles are list items, so screen readers announce how many there are."],
    motion: {
      summary: "Tiles rise in one after another, then lift slightly on hover.",
    },
  },
  faq: {
    props: [
      { name: "items", type: "{ question: string; answer: string }[]", required: true, description: "Questions and answers, in order." },
      { name: "title", type: "string", default: `"Frequently asked questions"`, description: "Heading above the list." },
      ROOT_PROPS("section"),
    ],
    a11y: ["Built on native <details> and <summary>: keyboard and screen-reader support come from the browser, with no JavaScript."],
    motion: {
      summary: "Answers ease open instead of snapping; still native details, so it works without JavaScript.",
    },
  },
  "cta-banner": {
    props: [
      { name: "title", type: "string", required: true, description: "Heading of the band." },
      { name: "actionLabel", type: "string", required: true, description: "Button text." },
      { name: "actionHref", type: "string", required: true, description: "Button link." },
      { name: "description", type: "string", description: "One line under the heading." },
      ROOT_PROPS("section"),
    ],
    a11y: ["The action is a plain link, so it works without JavaScript."],
    motion: {
      summary: "A soft sheen sweeps across the band on hover or keyboard focus.",
    },
  },
  footer: {
    props: [
      { name: "brand", type: "string", required: true, description: "Name shown at the top left." },
      { name: "columns", type: "{ title: string; links: { label: string; href: string }[] }[]", required: true, description: "Link columns." },
      { name: "note", type: "string", description: "Small print under the columns, such as a copyright line." },
      ROOT_PROPS("footer"),
    ],
    a11y: ["Columns sit in a <nav aria-label=\"Footer\">, separate from the main navigation."],
  },
  "pricing-card": {
    narrow: true,
    props: [
      { name: "name", type: "string", required: true, description: "Plan name." },
      { name: "price", type: "number", required: true, description: "Price amount." },
      { name: "features", type: "{ text: string; included: boolean }[]", required: true, description: "Feature list; excluded items are marked for screen readers." },
      { name: "description", type: "string", description: "Line under the plan name." },
      { name: "currency", type: "string", default: `"$"`, description: "Symbol before the price." },
      { name: "period", type: "string", default: `"month"`, description: "Billing period after the price." },
      { name: "ctaText", type: "string", default: `"Get Started"`, description: "Button text." },
      { name: "popular", type: "boolean", default: "false", description: "Highlights the card with a “Most Popular” badge." },
      { name: "onSelect", type: "() => void", description: "Called when the button is clicked. Needs a client component parent." },
      ROOT_PROPS("div"),
    ],
    a11y: ["The price is read as “$19 per month”.", "Each feature says whether it is included or not, not only with an icon."],
    motion: {
      summary: "Lifts on hover with a spring.",
    },
  },
  "testimonial-card": {
    narrow: true,
    props: [
      { name: "testimonial", type: "string", required: true, description: "The quote." },
      { name: "author", type: "string", required: true, description: "Who said it." },
      { name: "role", type: "string", description: "Author's role." },
      { name: "company", type: "string", description: "Author's company." },
      { name: "avatar", type: "string", description: "Image URL." },
      { name: "rating", type: "number", description: "Stars out of 5." },
      { name: "variant", type: `"default" | "bordered" | "elevated"`, default: `"default"`, description: "Card style." },
      ROOT_PROPS("div"),
    ],
    a11y: ["The rating is announced as “Rated N out of 5”."],
    motion: {
      summary: "Lifts on hover with a spring.",
    },
  },
  "feature-card": {
    narrow: true,
    props: [
      { name: "title", type: "string", required: true, description: "Feature name." },
      { name: "description", type: "string", required: true, description: "One or two sentences." },
      { name: "icon", type: "LucideIcon", required: true, description: "Icon component." },
      { name: "iconColor", type: "string", default: `"text-primary"`, description: "Tailwind classes for the icon color." },
      { name: "iconBg", type: "string", default: `"bg-primary/10"`, description: "Tailwind classes for the icon tile." },
      { name: "badge", type: "string", description: "Optional badge text." },
      { name: "badgeVariant", type: `"default" | "secondary" | "destructive" | "outline"`, default: `"secondary"`, description: "Badge style." },
      { name: "ctaText", type: "string", description: "Button text; no button when omitted." },
      { name: "onCtaClick", type: "() => void", description: "Called when the button is clicked. Needs a client component parent." },
      { name: "orientation", type: `"vertical" | "horizontal"`, default: `"vertical"`, description: "Icon above or beside the text." },
      { name: "hoverEffect", type: "boolean", default: "true", description: "Lift the card on hover." },
      ROOT_PROPS("div"),
    ],
    a11y: ["The icon is decorative and hidden from screen readers."],
    motion: {
      summary: "Lifts on hover with a spring.",
    },
  },
  "statistics-card": {
    narrow: true,
    props: [
      { name: "title", type: "string", required: true, description: "Metric name." },
      { name: "value", type: "string | number", required: true, description: "The number to show." },
      { name: "change", type: "number", description: "Percentage change; positive, negative or zero sets the trend." },
      { name: "changePeriod", type: "string", default: `"from last month"`, description: "What the change compares against." },
      { name: "description", type: "string", description: "Extra line under the value." },
      { name: "icon", type: "LucideIcon", description: "Icon next to the title." },
      { name: "iconColor", type: "string", default: `"text-primary"`, description: "Tailwind classes for the icon color." },
      { name: "prefix", type: "string", default: `""`, description: "Text before the value, such as $." },
      { name: "suffix", type: "string", default: `""`, description: "Text after the value, such as %." },
      ROOT_PROPS("div"),
    ],
    a11y: ["The trend arrow has a visually hidden label, so the direction is not conveyed by color alone."],
    motion: {
      summary: "Counts up to its number once it scrolls into view, then lifts on hover.",
    },
  },
  "blog-card": {
    narrow: true,
    props: [
      { name: "title", type: "string", required: true, description: "Post title." },
      { name: "excerpt", type: "string", required: true, description: "Short summary." },
      { name: "author", type: "string", required: true, description: "Author name." },
      { name: "date", type: "string", required: true, description: "Publish date." },
      { name: "readTime", type: "string", description: "Such as “5 min read”." },
      { name: "image", type: "string", description: "Cover image URL." },
      { name: "authorAvatar", type: "string", description: "Author image URL." },
      { name: "href", type: "string", description: "Where the card links to." },
      { name: "category", type: "string", description: "Category badge text." },
      { name: "categoryColor", type: "string", default: `"bg-gray-100 text-gray-800"`, description: "Tailwind classes for the badge." },
      { name: "likes", type: "number", description: "Like count." },
      { name: "variant", type: `"default" | "horizontal" | "minimal"`, default: `"default"`, description: "Layout." },
      { name: "onClick", type: "() => void", description: "Click handler. Needs a client component parent." },
      ROOT_PROPS("article"),
    ],
    a11y: ["Renders as an <article> with the date in a <time> element.", "Like counts read as “N likes”."],
    motion: {
      summary: "Lifts on hover with a spring.",
    },
  },
  "interactive-card": {
    narrow: true,
    props: [
      { name: "title", type: "string", required: true, description: "Card title." },
      { name: "description", type: "string", required: true, description: "Line under the title." },
      { name: "children", type: "ReactNode", description: "Custom content in the card body." },
      { name: "badge", type: "string", description: "Optional badge text." },
      { name: "badgeVariant", type: `"default" | "secondary" | "destructive" | "outline"`, default: `"default"`, description: "Badge style." },
      { name: "actionText", type: "string", description: "Button text; no button when omitted." },
      { name: "onAction", type: "() => void", description: "Called when the button is clicked. Needs a client component parent." },
      { name: "hoverEffect", type: "boolean", default: "true", description: "Lift the card on hover." },
      ROOT_PROPS("div"),
    ],
    a11y: ["The action button is described by the card title, so “Open” is announced with its context."],
    motion: {
      summary: "Lifts on hover with a spring.",
    },
  },
};

// Hero variants live in _content-heroes.tsx to keep this file readable.

export const DOCS: Record<string, SectionDoc> = { ...BASE_DOCS, ...HERO_DOCS, ...SECTION_DOCS, ...PROOF_DOCS, ...FX_DOCS, ...STORY_DOCS };
