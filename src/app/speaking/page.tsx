import type { Metadata } from "next";

import { AskAboutDates, ProgramDetails } from "@/components/program-details";
import { JsonLd } from "@/components/json-ld";
import { ThreeWays } from "@/components/three-ways";
import { siteConfig } from "@/lib/site-config";
import { getProgramSchema } from "@/lib/structured-data";

const description =
  "Book Rebecca Keen to teach storytelling and presentation skills at your university, company, or event: a 5-day program, a workshop, or a talk.";

export const metadata: Metadata = {
  title: {
    absolute: "Storytelling & Presentation Skills Speaker | Rebecca Keen",
  },
  description,
  alternates: { canonical: `${siteConfig.url}/speaking` },
  openGraph: {
    images: [...siteConfig.ogImages],
    title: "Book Rebecca Keen: The Remarkable Presentation",
    description,
    url: `${siteConfig.url}/speaking`,
    type: "website",
  },
};

const formats = [
  {
    title: "The 5-day program",
    text: "Five days, about 90 minutes a day, at your workplace or university. Each day builds on the last, and people still have time for work or class.",
  },
  {
    title: "A talk",
    text: "For conferences, campus events, and team meetings. One clear idea, told well, with something people can use the same day.",
  },
  {
    title: "A workshop",
    text: "For teams and cohorts. People bring a real presentation, work on it in the room, and leave with a better one.",
  },
];

const audiences = [
  {
    title: "Universities",
    text: "Career centers, business schools, and first-year programs. Students leave with a clear answer to \"tell me about yourself\" and a story to back it up.",
  },
  {
    title: "Intern and new-grad programs",
    text: "Give new hires the communication skills most people learn years later, before their first big presentation.",
  },
  {
    title: "Teams and leaders",
    text: "Consultants, managers, directors, account teams, and project managers who present to customers and executives.",
  },
];

export default function SpeakingPage() {
  return (
    <>
      <JsonLd data={getProgramSchema("/speaking")} />
      <section className="bg-hero text-hero-foreground">
        <div className="mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-24">
          <div className="max-w-4xl">
            <p className="text-xs font-semibold tracking-[0.24em] text-accent uppercase">
              The Remarkable Presentation: storytelling and presentation skills
            </p>
            <h1 className="mt-6 font-heading text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
              Teach your people to say it so the room remembers.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-hero-foreground/72 md:text-xl">
              Your people have great ideas. I teach them to find the one that
              matters, tell it as a story, and stop hiding behind their slides.
              More than 600 people have been through my program,
              including more than 400 interns and university hires. I&apos;ve taught it across North and South
              America, Europe, and India.
            </p>
            <div className="mt-10"><AskAboutDates /></div>
            <p className="mt-4 text-sm text-hero-foreground/60">
              Or email {siteConfig.email}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pt-16 md:px-8 md:pt-24">
        <h2 className="section-title">Who I teach</h2>
        <dl className="mt-8 divide-y divide-border/80 border-y border-border/80">
          {audiences.map((audience) => (
            <div
              key={audience.title}
              className="grid gap-2 py-6 md:grid-cols-[0.8fr_1.2fr] md:gap-10"
            >
              <dt className="font-heading text-xl text-foreground md:text-2xl">
                {audience.title}
              </dt>
              <dd className="text-base leading-relaxed text-muted-foreground">
                {audience.text}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-24">
        <h2 className="section-title">Three ways to bring it to your group</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {formats.map((format) => (
            <div key={format.title} className="border-t-2 border-accent pt-5">
              <h3 className="font-heading text-2xl text-foreground">
                {format.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                {format.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <ProgramDetails />

      <section className="mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-24">
        <h2 className="section-title mb-10">Keep it going afterward</h2>
        <ThreeWays exclude="speaking" />
      </section>
    </>
  );
}
