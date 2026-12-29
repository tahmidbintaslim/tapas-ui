import type { PropDoc, SectionDoc } from "./_content";

const ROOT: PropDoc = {
  name: "...props",
  type: `React.ComponentProps<"section">`,
  description: "Any other section attribute (id, aria-*, data-*, ref) goes to the root element.",
};

export const PROOF_DOCS: Record<string, SectionDoc> = {
  "number-ticker": {
    props: [
      { name: "stats", type: "{ value; label; prefix?; suffix?; decimals? }[]", required: true, description: "2 to 4 read best. Use real numbers." },
      { name: "title / description", type: "string", description: "Heading (h2) and line under it." },
      ROOT,
    ],
    a11y: [
      "A description list: each label is the term and the number its value.",
      "Numbers format with a fixed locale, so server and browser match.",
    ],
    motion: {
      summary:
        "Each digit is a wheel that rolls to its value with a spring, one after another, when the row scrolls into view. A row already on screen when the page loads stays still.",
    },
  },
  "logo-velocity": {
    props: [
      { name: "logos", type: "{ name: string; logo?: ReactNode }[]", required: true, description: "The name shows as text when there is no logo. Only show logos you may use." },
      { name: "title", type: "string", description: "Small heading (h2) above the row." },
      { name: "speed", type: "number", default: "36", description: "Resting drift in pixels per second. Used by the motion version." },
      ROOT,
    ],
    a11y: ["A list; each logo's name is read even when the logo is an image or icon."],
    motion: {
      summary:
        "The row drifts slowly, speeds up and leans with the page scroll, turns around when you scroll back up, and eases to a drift again. It stops on hover, on keyboard focus and with the pause button.",
    },
  },
  "testimonial-stack": {
    props: [
      { name: "items", type: "{ quote; author; role?; avatar? }[]", required: true, description: "Real quotes only. Initials replace a missing avatar." },
      { name: "title / description", type: "string", description: "Heading (h2) and line under it." },
      ROOT,
    ],
    a11y: ["A list of figures: each quote is a blockquote with its author in the caption."],
    motion: {
      summary:
        "Quotes sit in a deck. Drag or swipe the top card away, or use the Previous and Next buttons or the arrow keys; the cards behind spring forward. Every quote stays in the list for screen readers.",
    },
  },
  "price-morph": {
    props: [
      { name: "plans", type: "{ name; description?; monthly; yearly; features; cta; featured? }[]", required: true, description: "`yearly` is the price per year. The saving is worked out from the two prices." },
      { name: "plans[].cta", type: "{ label; href; yearlyHref? }", required: true, description: "Any link, such as a checkout URL. `yearlyHref` is used while yearly is selected." },
      { name: "currency", type: "string", default: `"$"`, description: "Shown before each price." },
      { name: "monthlyLabel / yearlyLabel", type: "string", default: `"Monthly" / "Yearly"`, description: "Switch labels." },
      { name: "featuredLabel", type: "string", default: `"Most popular"`, description: "Badge on the featured plan." },
      { name: "title / description", type: "string", description: "Heading (h2) and line under it." },
      ROOT,
    ],
    a11y: [
      "The switch is a radio group named “Billing period”; arrow keys change it.",
      "Without JavaScript the switch still works: CSS reads the checked radio.",
      "Each plan is a list item named after the plan, with its own h3.",
    ],
    motion: {
      summary:
        "Switching the period morphs each price digit by digit, the save badge pops in on yearly, and a soft light crosses the featured plan once per switch.",
    },
  },
  "launch-countdown": {
    props: [
      { name: "title", type: "string", required: true, description: "Main heading." },
      { name: "launchDate", type: "string", required: true, description: "ISO date or date-time. A bare date means midnight UTC. Use your real date." },
      { name: "children", type: "ReactNode", description: "Your waitlist form, or anything else, under the date." },
      { name: "titleAs", type: `"h1" | "h2"`, default: `"h2"`, description: "Use h1 when this is the page's main heading." },
      { name: "description", type: "string", description: "Line under the heading." },
      { name: "badge", type: "string", default: `"Coming soon"`, description: "Small label above the heading." },
      ROOT,
    ],
    a11y: ["The date is text in a time element, shown in UTC with a fixed locale so server and browser match."],
    motion: {
      summary:
        "A live clock counts down, each changed digit dropping in. The clock starts after the page loads, has a pause button, and gives way to a launched line once the date has passed.",
      extraProps: [
        { name: "launchedBadge", type: "string", default: `"Live now"`, description: "Badge text once the date has passed." },
        { name: "launchedMessage", type: "string", default: `"We have launched. Come and have a look."`, description: "Line shown instead of the clock once the date has passed." },
      ],
    },
  },
};
