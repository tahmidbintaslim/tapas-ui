import { readFileSync } from "node:fs";
import { join } from "node:path";
import { pageMeta } from "@/app/_site/meta";
import { CopyCommand } from "../../../_site/copy-command";
import { installCommand } from "../../../_site/links";
import { A, C, CodeBlock, DocsHeader, DocsPage, H2, P } from "../../_ui";

export const metadata = pageMeta(
  "Waitlist forms | Tapas UI",
  "Post Tapas UI waitlist forms to your own Next.js route: origin check, honeypot, validation and a Resend segment.",
  "/docs/guides/waitlist",
);

const TOC = [
  { id: "route", label: "The route" },
  { id: "form", label: "The form" },
  { id: "store", label: "Storing emails" },
  { id: "result", label: "Without a reload" },
];

/** The installed file itself, read at build time. */
const ROUTE = readFileSync(join(process.cwd(), "src", "registry", "waitlist-api", "route.ts"), "utf8").trimEnd();

const PAGE = `import { HeroWaitlist } from "@/components/custom/hero-waitlist/hero-waitlist";
import { WaitlistStatus } from "@/components/custom/waitlist-status/waitlist-status";

export default function Page() {
  return (
    <>
      <HeroWaitlist
        title="Be first in line"
        action="/api/waitlist"
        honeypotName="website"
        note="One email when we launch. No spam."
      />
      <WaitlistStatus />
    </>
  );
}`;

export default function WaitlistGuide() {
  return (
    <DocsPage toc={TOC}>
      <DocsHeader
        crumb="Guides"
        title="Waitlist forms"
        lead="The waitlist hero and the newsletter section are plain HTML forms. They post to any URL you give them, so the emails land in your own API route, and they work before JavaScript loads."
      />
      <section aria-labelledby="route" className="space-y-4">
        <H2 id="route">1. Install the route</H2>
        <CopyCommand command={installCommand("waitlist-api")} />
        <P>
          This adds <C>app/api/waitlist/route.ts</C> and a small status message. The route checks that the post came from
          your site, drops spam-trap hits, validates the address, stores it, and sends the visitor back to the page they
          were on.
        </P>
        <CodeBlock code={ROUTE} label="app/api/waitlist/route.ts" />
      </section>
      <section aria-labelledby="form" className="space-y-4">
        <H2 id="form">2. Point a form at it</H2>
        <CopyCommand command={installCommand("hero-waitlist")} />
        <P>
          Set <C>action</C> to the route and <C>honeypotName</C> to <C>website</C>, the field name the route treats as spam.
          The section renders that field off screen, hidden from screen readers and skipped by the keyboard. The newsletter
          section takes the same two props.
        </P>
        <CodeBlock label="app/page.tsx" code={PAGE} />
      </section>
      <section aria-labelledby="store" className="space-y-4">
        <H2 id="store">3. Store the emails</H2>
        <P>
          The route adds each address to a Resend segment. Set both values in <C>.env.local</C>, and in your host&apos;s
          environment variables when you deploy. To use another service or your own database, change the <C>store</C>{" "}
          function; the forms stay the same.
        </P>
        <CodeBlock label=".env.local" code={`RESEND_API_KEY=re_...\nRESEND_SEGMENT_ID=...`} />
        <P>
          Without them, the form tells you nothing was stored while you develop. In production it shows an error, so no
          visitor thinks they joined when they did not.
        </P>
      </section>
      <section aria-labelledby="result" className="space-y-4">
        <H2 id="result">4. Without a page reload</H2>
        <P>
          <C>WaitlistStatus</C> covers the plain forms. The motion versions can show the result in place instead: pass{" "}
          <C>onSubmit</C>, as in the <A href="/docs/sections/hero-waitlist">waitlist hero&apos;s motion example</A>. Ask the
          route for JSON with an <C>Accept: application/json</C> header, and it answers with a status code.
        </P>
      </section>
    </DocsPage>
  );
}
