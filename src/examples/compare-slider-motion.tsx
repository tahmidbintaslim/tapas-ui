import { CompareSliderMotion } from "@/components/custom/compare-slider/compare-slider-motion";

const frame = "mx-auto max-w-3xl px-4 py-16";

function Wireframe() {
  return (
    <div
      role="img"
      aria-label="Sample page as a grey wireframe"
      className="flex h-72 flex-col items-center justify-center gap-4 bg-muted/40 px-8 pt-8"
    >
      <span className="h-3 w-24 rounded-full bg-muted-foreground/25" />
      <span className="h-7 w-4/5 max-w-sm rounded-md bg-muted-foreground/25" />
      <span className="h-3 w-2/3 rounded-full bg-muted-foreground/15" />
      <span className="h-10 w-32 rounded-md border-2 border-dashed border-muted-foreground/30" />
    </div>
  );
}

function Finished() {
  return (
    <div
      role="img"
      aria-label="The same sample page, styled"
      className="flex h-72 flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_50%_0%,color-mix(in_oklch,var(--primary)_22%,transparent),transparent_70%)] px-8 pt-8 text-center"
    >
      <span className="text-xs font-medium text-primary">Sample product</span>
      <span className="text-xl leading-tight font-bold tracking-tight text-balance sm:text-2xl">
        Know what your users love
      </span>
      <span className="text-sm text-muted-foreground">Sample copy for a made-up product.</span>
      <span className="mt-1 inline-flex h-10 w-32 items-center justify-center rounded-md bg-primary text-sm font-medium text-primary-foreground">
        Start free
      </span>
    </div>
  );
}

export default function Page() {
  return (
    <div className={frame}>
      <CompareSliderMotion
        beforeLabel="Wireframe"
        afterLabel="With your theme"
        before={<Wireframe />}
        after={<Finished />}
      />
    </div>
  );
}
