import type { Metadata } from "next";

import { LinkedinIcon } from "@/components/icons/linkedin-icon";
import { JsonLd } from "@/components/json-ld";
import { ThreeWays } from "@/components/three-ways";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { getProfileSchema } from "@/lib/structured-data";

const description =
  "Rebecca Keen is a storytelling and presentation coach, speaker, and author of the forthcoming book Be Remarkable, with more than 20 years of teaching.";

export const metadata: Metadata = {
  title: { absolute: "Rebecca Keen | Storytelling & Presentation Coach" },
  description,
  alternates: { canonical: `${siteConfig.url}/about` },
  openGraph: {
    images: [...siteConfig.ogImages],
    title: "Rebecca Keen: Storytelling & Presentation Coach",
    description,
    url: `${siteConfig.url}/about`,
    type: "profile",
  },
};

const facts = [
  ["20+ years", "coaching and training people"],
  ["600+ people", "through my program, including more than 400 interns and university hires"],
  ["4 regions", "North America, South America, Europe, and India"],
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={getProfileSchema()} />

      <section className="bg-hero text-hero-foreground">
        <div className="mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-24">
          <p className="text-xs font-semibold tracking-[0.24em] text-accent uppercase">
            Storytelling and presentation coach, speaker, and author
          </p>
          <h1 className="mt-6 font-heading text-5xl leading-[1.05] tracking-tight md:text-7xl">
            Rebecca Keen
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-hero-foreground/80 md:text-xl">
            I teach people to find the one idea that matters, tell it as a
            story, and say it so they&apos;re remembered.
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

      <section className="mx-auto max-w-3xl px-6 py-16 md:px-8 md:py-24">
        <h2 className="section-title">Why I do this</h2>
        <div className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
          <p>
            I&apos;ve watched a lot of people present, from interns giving their
            first update to leaders in the C-suite. So many of them had
            something great to say, and it got buried in a PowerPoint. They
            weren&apos;t missing talent. Nobody had ever shown them another way.
          </p>
          <p>
            I was studying executive presence, communication, and how to turn
            data into a story when I started working with John Pestka, who had
            built a program called Remarkable Presenting. It all came together.
            John laid the groundwork. I tested it, taught it, changed what
            didn&apos;t work, and made it my own.
          </p>
          <p>
            Today I teach it as{" "}
            <a
              href="/speaking"
              className="font-medium text-foreground underline underline-offset-4 hover:text-accent"
            >
              The Remarkable Presentation
            </a>
            , a 5-day storytelling and presentation skills program for
            universities, interns, new hires, and teams. It&apos;s also the
            reason I&apos;m writing{" "}
            <a
              href="/book"
              className="font-medium text-foreground underline underline-offset-4 hover:text-accent"
            >
              my book, Be Remarkable
            </a>
            .
          </p>
          <p>
            Most people never get this kind of training until they&apos;re
            already leaders. But the first interview, the first presentation,
            and the first impression all happen years before that.{" "}
            <span className="font-medium text-foreground">
              You deserve to know now what most people learn late.
            </span>
          </p>
        </div>
        <Button asChild variant="outline" size="lg" className="mt-8 rounded-md">
          <a
            href={siteConfig.author.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedinIcon />
            Connect with me on LinkedIn
          </a>
        </Button>
      </section>

      <section className="border-t border-border/70 bg-secondary/35">
        <div className="mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-24">
          <h2 className="section-title mb-10">Work with me</h2>
          <ThreeWays />
        </div>
      </section>
    </>
  );
}
