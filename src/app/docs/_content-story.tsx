import type { PropDoc, SectionDoc } from "./_content";

const ROOT = (el: string): PropDoc => ({
  name: "...props",
  type: `React.ComponentProps<"${el}">`,
  description: `Any other ${el} attribute (id, aria-*, data-*, ref) goes to the root element.`,
});

export const STORY_DOCS: Record<string, SectionDoc> = {
  "sticky-showcase": {
    props: [
      { name: "steps", type: "{ title; description; media; label? }[]", required: true, description: "In order. media is any node: an image, a video or a component." },
      { name: "title / description", type: "string", description: "Optional heading (h2) above the steps." },
      ROOT("section"),
    ],
    a11y: [
      "Each step is announced as “Step N of M” with an h3; its media follows it in reading order at every width.",
      "Give each media its own text alternative (alt text or an aria-label).",
    ],
    motion: {
      summary:
        "From the lg breakpoint the media pins to the middle of the screen while the steps scroll past; the step crossing the middle becomes active and the media slides and cross-fades to it. Phones keep each media under its step. Pinning uses position: sticky, so no ancestor may set overflow: hidden (use overflow: clip).",
    },
  },
  "terminal-demo": {
    props: [
      { name: "lines", type: `{ kind: "command" | "output"; text: string }[]`, required: true, description: "The transcript, in order." },
      { name: "label", type: "string", default: `"Terminal"`, description: "Window title; also the terminal's accessible name." },
      { name: "prompt", type: "string", default: `"$"`, description: "Shown before each command. Not read aloud and not included when copying." },
      ROOT("div"),
    ],
    a11y: [
      "The transcript is real text in a pre element: selectable, copyable and read in order.",
      "The prompt and window dots are decorative and hidden from screen readers.",
    ],
    motion: {
      summary:
        "Commands are typed and output prints line by line once the window scrolls into view. Pause and replay buttons sit in the title bar. The whole transcript is in the page from the start, so screen readers and copy get all of it and the window never changes height.",
    },
  },
  "device-frame": {
    props: [
      { name: "device", type: `"browser" | "phone"`, default: `"browser"`, description: "Which frame to draw." },
      { name: "url", type: "string", description: "Text in the browser's address bar. Ignored for the phone." },
      { name: "children", type: "ReactNode", required: true, description: "What the device shows: an image, a video or a live component." },
      ROOT("div"),
    ],
    a11y: ["The frame is decoration; give the content its own text alternative.", "Content inside stays interactive: links and buttons in a live component still work."],
    motion: {
      summary:
        "The frame tilts in 3D toward a mouse pointer, a soft highlight follows the pointer and the glow behind shifts the other way; on leave it springs back flat with a little overshoot. There is no tilt on touch screens or for keyboard users, who lose nothing.",
    },
  },
  "compare-slider": {
    props: [
      { name: "before", type: "ReactNode", required: true, description: "Left panel." },
      { name: "after", type: "ReactNode", required: true, description: "Right panel. Give both the same size." },
      { name: "beforeLabel", type: "string", default: `"Before"`, description: "Chip on the before panel; also used in the accessible names." },
      { name: "afterLabel", type: "string", default: `"After"`, description: "Chip on the after panel." },
      ROOT("div"),
    ],
    a11y: [
      "Plain shows both panels side by side as labelled figures, so nothing depends on JavaScript or dragging.",
      "In the motion version the divider is a native range input: arrow keys, Page Up/Down, Home and End move it, and its value is announced as a share of each panel.",
    ],
    motion: {
      summary:
        "The panels overlap and a divider reveals one or the other. Drag anywhere or use the keyboard. A flick carries on a little and settles with a spring, and the divider nudges once when it scrolls into view. Dragging takes the pointer, so keep links out of the panels.",
      extraProps: [{ name: "defaultPosition", type: "number", default: "50", description: "Where the divider starts, 0 to 100 from the left." }],
    },
  },
  "flow-beams": {
    props: [
      { name: "nodes", type: "{ icon: ReactNode; label: string; description? }[]", required: true, description: "3 to 5 read best. Pass icons as rendered elements (<Zap />), not components." },
      { name: "title / description", type: "string", description: "Optional heading (h2) and line under it." },
      ROOT("section"),
    ],
    a11y: ["An ordered list; each node is announced as “Step N” with an h3.", "Icons, connectors and beams are decorative and hidden from screen readers."],
    motion: {
      summary:
        "A beam of light travels from node to node along the connectors and each node glows as it arrives, in a loop. The loop stops when the diagram is off screen and has a pause button.",
    },
  },
};
