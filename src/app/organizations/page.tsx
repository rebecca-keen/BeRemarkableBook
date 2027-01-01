import type { Metadata } from "next";

import { AskAboutDates, ProgramDetails } from "@/components/program-details";
import { JsonLd } from "@/components/json-ld";
import { ThreeWays } from "@/components/three-ways";
import { siteConfig } from "@/lib/site-config";
import { getProgramSchema } from "@/lib/structured-data";

const description =
  "Presentation skills and storytelling training for teams, interns, and new hires. A 5-day workshop, about 90 minutes a day, taught live by Rebecca Keen.";

export const metadata: Metadata = {
  title: "5-Day Presentation Skills Workshop for Teams",
  description,
  alternates: { canonical: `${siteConfig.url}/organizations` },
  openGraph: {
    images: [...siteConfig.ogImages],
    title: "The Remarkable Presentation for Teams",
    description,
    url: `${siteConfig.url}/organizations`,
    type: "website",
  },
};

const facts = [
  ["5 days", "taught live to your team"],
  ["About 90 minutes", "a day, so people can still get their work done"],
  ["10 topics", "ending with the Remarkable Presentation Challenge"],
];

const groups = [
  {
    title: "Interns and new hires",
    text: "They have good ideas and nobody has shown them how to present one. Start them off with the skill instead of waiting years for them to pick it up.",
  },
  {
    title: "Customer-facing teams",
    text: "Consultants, account teams, and customer success. They learn to walk in with a story to tell instead of a deck to get through.",
  },
  {
    title: "Managers and directors",
    text: "They present to executives and set the example. When they tell a clear story, their teams start to do it, too.",
  },
];

export default function OrganizationsPage() {
  return (
    <>
      <JsonLd data={getProgramSchema("/organizations")} />
      <section className="bg-hero text-hero-foreground">
        <div className="mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-24">
          <p className="text-xs font-semibold tracking-[0.24em] text-accent uppercase">
            Presentation skills training for teams
          </p>
          <h1 className="mt-6 max-w-4xl font-heading text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            Your team has the answer. Make sure the room hears it.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-hero-foreground/80 md:text-xl">
            Good ideas get buried in crowded slides every day. In five days, I
            teach your people to know their audience, tell a story that matters,
            and present it with confidence.
          </p>
          <div className="mt-10">
            <AskAboutDates />
          </div>
          <p className="mt-4 text-sm text-hero-foreground/70">
            Or email {siteConfig.email}
          </p>
          <dl className="mt-14 grid gap-8 border-t border-hero-foreground/20 pt-8 sm:grid-cols-3">
            {facts.map(([value, label]) => (
              <div key={value}>
                <dt className="font-heading text-3xl md:text-4xl">{value}</dt>
                <dd className="mt-2 text-base text-hero-foreground/75">
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-24">
        <h2 className="section-title">Who it helps</h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          More than 600 people have been through my program, including more than
          400 interns and university hires. They work in sales, customer
          success, delivery consulting, and engineering. I&apos;ve taught it across North and South America,
          Europe, and India.
        </p>
        <dl className="mt-10 grid gap-8 md:grid-cols-3">
          {groups.map((group) => (
            <div key={group.title} className="border-t-2 border-accent pt-5">
              <dt className="font-heading text-2xl text-foreground">
                {group.title}
              </dt>
              <dd className="mt-3 text-base leading-relaxed text-muted-foreground">
                {group.text}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <ProgramDetails />

      <section className="mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-24">
        <h2 className="section-title mb-10">Keep it going afterward</h2>
        <ThreeWays exclude="speaking" />
      </section>
    </>
  );
}
