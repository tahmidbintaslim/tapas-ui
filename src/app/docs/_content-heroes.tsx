import type { PropDoc, SectionDoc } from "./_content";

const BASE_PROPS: PropDoc[] = [
  { name: "title", type: "string", required: true, description: "The headline, rendered as the page's h1." },
  { name: "eyebrow", type: "string", description: "Small badge above the title." },
  { name: "description", type: "string", description: "Supporting line under the title." },
  { name: "primaryAction", type: "{ label: string; href: string }", description: "Filled button." },
  { name: "secondaryAction", type: "{ label: string; href: string }", description: "Outline button." },
];
const ROOT: PropDoc = {
  name: "...props",
  type: `React.ComponentProps<"section">`,
  description: "Any other section attribute (id, aria-*, data-*, ref) goes to the root element.",
};

export const HERO_DOCS: Record<string, SectionDoc> = {
  "hero-split": {
    props: [
      ...BASE_PROPS,
      { name: "media", type: "ReactNode", required: true, description: "Image, video or component beside the copy." },
      { name: "mediaPosition", type: `"left" | "right"`, default: `"right"`, description: "Media side from the lg breakpoint. Phones always show the copy first." },
      ROOT,
    ],
    a11y: ["Give the media its own text alternative (alt text or an aria-label)."],
    motion: {
      summary: "The copy rises in, the media floats up and tilts a few degrees toward a mouse pointer. There is no tilt on touch screens.",
    },
  },
  "hero-command": {
    props: [
      ...BASE_PROPS.filter((p) => p.name !== "secondaryAction"),
      { name: "command", type: "string", required: true, description: "The command to show and copy." },
      { name: "copyLabel", type: "string", default: `"Copy command"`, description: "Accessible name of the copy button." },
      ROOT,
    ],
    a11y: ["The copy button announces “Copied” through a polite live region."],
    motion: {
      summary: "The command types itself, one character at a time, with a blinking caret. Screen readers and the copy button always get the full command.",
    },
  },
  "hero-spotlight": {
    props: [...BASE_PROPS, ROOT],
    a11y: ["The grid and glow layers are decorative and hidden from screen readers.", "Text sits on the page background, so contrast is the same as your body text."],
    motion: {
      summary: "The glow follows the pointer across the grid and drifts back to center when it leaves.",
    },
  },
  "hero-shader": {
    props: [...BASE_PROPS, ROOT],
    a11y: ["The gradient and canvas are decorative and hidden from screen readers.", "Text sits on a light tint of your primary color, so check contrast if your primary is very light."],
    motion: {
      summary:
        "The gradient flows, painted with plain WebGL (no 3D library). It only draws while on screen, stops for reduced motion, has a Pause background button, and falls back to the CSS gradient where WebGL isn't available.",
    },
  },
  "hero-showcase": {
    props: [
      ...BASE_PROPS,
      { name: "children", type: "ReactNode", required: true, description: "The live component shown in the frame." },
      ROOT,
    ],
    a11y: ["Whatever you put in the frame keeps its own semantics; the frame adds none."],
    motion: {
      summary: "The frame rises and scales into place after the headline, and lifts slightly on hover.",
    },
  },
  "hero-waitlist": {
    props: [
      ...BASE_PROPS.filter((p) => !p.name.endsWith("Action")),
      { name: "action", type: "string", required: true, description: "Where the form posts (your API route or a form service)." },
      { name: "method", type: `"post" | "get"`, default: `"post"`, description: "Form method." },
      { name: "inputLabel", type: "string", default: `"Email address"`, description: "Label for the email field (visually hidden)." },
      { name: "buttonLabel", type: "string", default: `"Join the waitlist"`, description: "Submit button text." },
      { name: "note", type: "string", description: "Small print under the form." },
      { name: "honeypotName", type: "string", description: "Name of a hidden field only bots fill in. Your endpoint should drop submissions where it is not empty." },
      ROOT,
    ],
    a11y: ["The email field has a real label and uses type=\"email\" with autocomplete, so browsers validate and fill it."],
    motion: {
      summary: "The field glows on focus. With onSubmit, the button turns into “Sending…” and then the form morphs into a success message.",
      extraProps: [
        { name: "onSubmit", type: "(email: string) => Promise<void>", description: "Handle the signup yourself; shows sending, success and error states. Without it the form posts to action." },
      ],
    },
  },
  "hero-marquee": {
    props: [
      ...BASE_PROPS,
      { name: "items", type: "{ name: string; logo?: ReactNode }[]", required: true, description: "Logos or names. Names stay readable to screen readers when a logo is shown." },
      { name: "speed", type: "number", default: "30", description: "Seconds per full loop (motion version)." },
      ROOT,
    ],
    a11y: ["Items are a list, so screen readers announce how many there are."],
    motion: {
      summary: "The row scrolls endlessly. It pauses on hover, on keyboard focus and with the visible pause button.",
    },
  },
  "hero-video": {
    props: [
      ...BASE_PROPS,
      { name: "poster", type: "string", required: true, description: "Image shown before playback." },
      { name: "posterAlt", type: "string", required: true, description: "What the video shows; labels the video and play button." },
      { name: "videoSrc", type: "string", required: true, description: "Video file URL." },
      { name: "captionsSrc", type: "string", description: "WebVTT captions, added as a default English track." },
      ROOT,
    ],
    a11y: ["The video never autoplays and keeps native controls.", "Add captions with captionsSrc."],
    motion: {
      summary: "A poster with a play button; pressing it grows the poster into the player and starts the video.",
    },
  },
  "hero-theme-cycle": {
    props: [
      ...BASE_PROPS,
      { name: "accentWord", type: "string", required: true, description: "Word in the title to color; ignored if the title doesn't contain it." },
      { name: "themes", type: "{ name; primary; primaryForeground }[]", default: "5 shadcn colors", description: "Themes the motion version cycles through." },
      { name: "interval", type: "number", default: "2500", description: "Milliseconds between themes (motion version)." },
      ROOT,
    ],
    a11y: ["The accent is color plus position, never color alone: the word is still part of the heading text."],
    motion: {
      summary: "The whole hero re-colors through a set of themes. It stops on hover, on focus and with the visible pause button.",
    },
  },
  "hero-plates": {
    props: [
      ...BASE_PROPS,
      { name: "plates", type: "{ label: string; content?: ReactNode }[]", required: true, description: "The parts of the page, top to bottom. 3 to 6 read best." },
      ROOT,
    ],
    a11y: ["Plates are a list in reading order."],
    motion: {
      summary: "As the section scrolls into view, the plates slide in from alternating sides and settle into a page.",
    },
  },
};
