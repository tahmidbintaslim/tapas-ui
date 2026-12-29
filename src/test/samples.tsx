// Made-up sample content shared by the Storybook stories.
import { DeviceFrame } from "@/components/custom/device-frame/device-frame";
import type { TerminalLine } from "@/components/custom/terminal-demo/terminal-demo";
import { Accessibility, CreditCard, Database, Mail, Moon, MousePointerClick, Palette, Rocket, Send, Server, ShieldCheck, Terminal, Zap } from "lucide-react";

/** Sample product shot for hero previews: a fake chart, labelled as sample. */
export function DemoScreen() {
  return (
    <div role="img" aria-label="Sample dashboard chart" className="rounded-xl border bg-card p-5 shadow-lg">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">Weekly active users</span>
        <span className="text-xs text-muted-foreground">Sample data</span>
      </div>
      <div className="mt-6 flex h-40 items-end gap-2">
        {[38, 52, 46, 70, 64, 88, 80, 100].map((h, i) => (
          <span key={i} className="flex-1 rounded-t-md bg-primary" style={{ height: `${h}%`, opacity: 0.35 + i * 0.08 }} />
        ))}
      </div>
    </div>
  );
}

export const samplePlans = [
  { name: "Hobby", description: "For side projects", monthly: 0, yearly: 0, features: ["1 project", "Community support"], cta: { label: "Start free", href: "#start" } },
  { name: "Pro", description: "For growing products", monthly: 19, yearly: 190, popular: true, features: ["10 projects", "Feature reports", "Email support"], cta: { label: "Start trial", href: "#trial" } },
  { name: "Team", description: "For companies", monthly: 49, yearly: 490, features: ["Unlimited projects", "SSO", "Priority support"], cta: { label: "Contact sales", href: "#sales" } },
];

export const sampleQuotes = [
  { quote: "We replaced a week of landing-page work with an afternoon.", author: "Maya R.", role: "Founder" },
  { quote: "The sections picked up our theme the moment we installed them.", author: "Leo K.", role: "Frontend lead" },
  { quote: "Readable code we could change. That's the whole point.", author: "Priya S.", role: "Indie hacker" },
  { quote: "Pricing and FAQ in ten minutes, accessible out of the box.", author: "Tom W.", role: "Designer" },
  { quote: "Plain versions for the server, motion where we wanted it.", author: "Ana P.", role: "Engineer" },
  { quote: "Our launch page finally looks like the product.", author: "Chris D.", role: "Founder" },
];

export const sampleFeatures = [
  { title: "One command", description: "Install any section with the shadcn CLI.", icon: <Terminal /> },
  { title: "Your theme", description: "Sections read your shadcn tokens.", icon: <Palette /> },
  { title: "Server-first", description: "Plain sections render as server components.", icon: <Server /> },
  { title: "Accessible", description: "Semantic HTML and keyboard support.", icon: <Accessibility /> },
  { title: "Light and dark", description: "Every section works in both themes.", icon: <Moon /> },
  { title: "Optional motion", description: "Add the motion version where it helps.", icon: <Zap /> },
];

export const sampleSteps = [
  { title: "Pick a section", description: "Browse previews in your colors." },
  { title: "Run one command", description: "The shadcn CLI copies the code into your project." },
  { title: "Make it yours", description: "Edit it like any other file, then ship." },
];

export const sampleIntegrations = ["Stripe", "Slack", "GitHub", "Linear", "Notion", "Vercel", "Supabase", "Resend"].map((name) => ({
  name,
  description: "Sample integration",
}));

export const samplePeople = [
  { name: "Ana Diaz", role: "Founder", bio: "Writes most of the sections." },
  { name: "Ben Okafor", role: "Design", bio: "Draws them first." },
  { name: "Cy Tanaka", role: "Engineering", bio: "Keeps them accessible." },
  { name: "Dee Morgan", role: "Community", bio: "Answers your issues." },
];

export const samplePosts = [
  { title: "Ship a landing page in an afternoon", excerpt: "Pick sections, install, write copy. Sample post.", author: "Ana Diaz", date: "2026-10-12", readTime: "5 min read", category: "Guide", image: "/demo/blog-cover.webp", href: "#post-1" },
  { title: "Plain or motion: when to animate", excerpt: "Motion should carry meaning. Sample post.", author: "Ben Okafor", date: "2026-10-20", readTime: "4 min read", category: "Design", href: "#post-2" },
  { title: "Accessible pricing tables", excerpt: "Prices that screen readers can read. Sample post.", author: "Cy Tanaka", date: "2026-10-28", readTime: "6 min read", category: "A11y", href: "#post-3" },
];

export const sampleChangelog = [
  { date: "2026-11-03", version: "0.3.0", title: "Pricing, proof and features", items: ["Pricing table with a monthly/yearly switch", "Testimonials wall and stats band", "Feature grid and steps"] },
  { date: "2026-11-02", version: "0.2.0", title: "Ten heroes", items: ["Every hero in plain and motion versions", "Live page builder on the site"] },
];

/** Sample screens for the previews: made-up UI, labelled as sample. */
function SampleForm() {
  return (
    <div role="img" aria-label="Sample signup form" className="space-y-3 p-6">
      <p className="text-sm font-medium">Join the waitlist (sample)</p>
      <div className="h-9 rounded-md border bg-background" />
      <div className="grid h-9 place-items-center rounded-md bg-primary text-sm font-medium text-primary-foreground">Join</div>
      <p className="text-xs text-muted-foreground">Sample screen, not a real form.</p>
    </div>
  );
}

function SampleList() {
  return (
    <div role="img" aria-label="Sample list of signups" className="space-y-2.5 p-6">
      <p className="text-sm font-medium">Signups (sample data)</p>
      {[72, 56, 64, 48].map((w, i) => (
        <div key={i} className="flex items-center gap-3 rounded-md border bg-background px-3 py-2">
          <span className="size-5 rounded-full bg-primary/20" />
          <span className="h-2 rounded-full bg-muted-foreground/30" style={{ width: `${w}%` }} />
        </div>
      ))}
    </div>
  );
}

export const sampleShowcase = [
  { label: "Collect", title: "A form that stores every email", description: "Visitors sign up from the hero. Sample copy for a made-up product.", media: <DeviceFrame url="example.com"><SampleForm /></DeviceFrame> },
  { label: "Review", title: "See who joined, in order", description: "Each signup lands in a list you can export. Sample copy.", media: <DeviceFrame url="example.com/signups"><SampleList /></DeviceFrame> },
  { label: "Measure", title: "Watch the launch week", description: "A chart of the week, without a tracking script. Sample copy.", media: <DeviceFrame url="example.com/stats"><div className="p-4"><DemoScreen /></div></DeviceFrame> },
];

export const sampleTerminal: TerminalLine[] = [
  { kind: "command", text: "npx shadcn@latest add https://example.com/r/hero.json" },
  { kind: "output", text: "✔ Checking registry." },
  { kind: "output", text: "✔ Created 1 file:" },
  { kind: "output", text: "  - components/custom/hero/hero.tsx" },
  { kind: "command", text: "pnpm dev" },
  { kind: "output", text: "▲ Ready on http://localhost:3000 (sample output)" },
];

export const sampleFlow = [
  { icon: <MousePointerClick />, label: "Visitor signs up", description: "From the form in your hero." },
  { icon: <Database />, label: "Email is stored", description: "In your own database." },
  { icon: <Send />, label: "Welcome goes out", description: "Through your mail provider." },
  { icon: <Rocket />, label: "You launch", description: "To a list that asked for it." },
];

export const sampleSpotlightCards = [
  { title: "Stores emails", description: "The waitlist form posts to your own route. Sample feature.", icon: <Mail /> },
  { title: "Takes a checkout link", description: "Point any plan's button at your payment page.", icon: <CreditCard /> },
  { title: "Blocks spam", description: "A honeypot field catches bots without a puzzle.", icon: <ShieldCheck /> },
  { title: "One command", description: "Install any section with the shadcn CLI.", icon: <Terminal /> },
  { title: "Your theme", description: "Every color comes from your shadcn tokens.", icon: <Palette /> },
  { title: "Optional motion", description: "Add the motion file where it helps, skip it where it doesn't.", icon: <Zap /> },
];
