"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export interface Job {
  title: string;
  body: string;
  sections: { slug: string; title: string }[];
}

/** Pick a job the page has to do; see the real sections that do it. */
export function Jobs({ jobs }: { jobs: Job[] }) {
  return (
    <Tabs defaultValue={jobs[0].title} orientation="vertical" className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-16">
      <TabsList className="flex h-auto w-full flex-col items-stretch justify-start gap-0 rounded-none bg-transparent p-0 text-foreground">
        {jobs.map((job) => (
          <TabsTrigger
            key={job.title}
            value={job.title}
            className="group block h-auto w-full flex-none justify-start rounded-none border-0 border-t border-border py-5 pr-2 pl-0 text-left whitespace-normal text-muted-foreground shadow-none transition-colors last:border-b hover:text-foreground data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none"
          >
            <span className="block text-2xl font-semibold tracking-tight sm:text-3xl">{job.title}</span>
            {/* Rows open from 0fr to 1fr, so the list keeps every description in the DOM. */}
            <span className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out group-data-[state=active]:grid-rows-[1fr] motion-reduce:transition-none">
              <span className="overflow-hidden text-base font-normal text-muted-foreground">
                <span className="block pt-2">{job.body}</span>
              </span>
            </span>
          </TabsTrigger>
        ))}
      </TabsList>
      {jobs.map((job) => (
        <TabsContent key={job.title} value={job.title} className="mt-0">
          <ul className="grid grid-cols-2 gap-4 sm:gap-5">
            {job.sections.map((s, i) => (
              <li
                key={s.slug}
                style={{ animationDelay: `${i * 0.07}s` }}
                className="first:col-span-2 motion-safe:animate-[job-in_0.45s_cubic-bezier(0.16,1,0.3,1)_both]"
              >
                <Link
                  href={`/docs/sections/${s.slug}`}
                  className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                >
                  <span className="light block overflow-hidden rounded-xl border bg-background">
                    <Image
                      src={`/previews/${s.slug}.jpg`}
                      alt=""
                      width={872}
                      height={367}
                      sizes={i === 0 ? "(min-width: 1024px) 720px, 100vw" : "(min-width: 1024px) 350px, 50vw"}
                      className="aspect-[872/367] w-full object-contain transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="mt-2 inline-flex min-h-8 items-center gap-1.5 font-medium">
                    {s.title}
                    <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </TabsContent>
      ))}
    </Tabs>
  );
}
