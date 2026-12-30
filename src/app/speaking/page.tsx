import { ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

import { ThreeWays } from "@/components/three-ways";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

const description =
  "Book Rebecca Keen to teach The Remarkable Presentation at your company, campus, or event, as a talk, a workshop, or a week-long program.";

export const metadata: Metadata = {
  title: "Book Rebecca to Speak",
  description,
  alternates: { canonical: `${siteConfig.url}/speaking` },
  openGraph: {
    title: "Book Rebecca Keen: The Remarkable Presentation",
    description,
    url: `${siteConfig.url}/speaking`,
    type: "website",
  },
};

const formats = [
  {
    title: "A talk",
    text: "For conferences, campus events, and team meetings. One bright idea, told well, with something people can use the same day.",
  },
  {
    title: "A workshop",
    text: "For teams and cohorts. People bring a real presentation, work on it in the room, and leave with a better one.",
  },
  {
    title: "The full week",
    text: "The complete program. Each day builds on the last, from finding the idea to delivering it with confidence.",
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

const outcomes = [
  "Say what they mean in one clear sentence",
  "Turn data into a story people remember",
  "Build slides that support them instead of replacing them",
  "Use their voice, their body, and a little humor",
  "Handle nerves and hard questions",
  "End strong, so the room knows what to do next",
];

const steps = [
  ["Tell me about your group", "Who they are, when you need it, and what is not working today."],
  ["We talk", "We choose the format and shape it around your people."],
  ["You get a quote", "Pricing depends on the format, group size, and travel, so reach out and I will put it together."],
];

const inquiryBody = [
  "Hi Rebecca,",
  "",
  "I'd like to talk about booking you to teach The Remarkable Presentation.",
  "",
  "Organization or event:",
  "Date or timeframe:",
  "In person or virtual:",
  "Group size and who they are:",
  "Format (talk, workshop, or full week):",
  "What we'd like people to do differently afterward:",
  "",
].join("\r\n");

const inquiryHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
  "Booking inquiry: The Remarkable Presentation",
)}&body=${encodeURIComponent(inquiryBody)}`;

export default function SpeakingPage() {
  const bookButton = (
    <Button
      asChild
      size="lg"
      className="h-12 rounded-md bg-accent px-7 text-base font-semibold text-accent-foreground hover:bg-accent/90"
    >
      <a href={inquiryHref}>
        Ask about dates
        <ArrowRight className="size-4" aria-hidden="true" />
      </a>
    </Button>
  );

  return (
    <>
      <section className="bg-hero text-hero-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:px-8 md:py-24 lg:grid-cols-[1.4fr_0.6fr]">
          <div>
            <p className="text-xs font-semibold tracking-[0.24em] text-accent uppercase">
              The Remarkable Presentation
            </p>
            <h1 className="mt-6 font-heading text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
              Teach your people to say it so the room remembers.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-hero-foreground/72 md:text-xl">
              Your people have great ideas. Rebecca Keen teaches them to find the
              one that matters, tell it as a story, and stop hiding behind their
              slides. More than 800 people have been through the program,
              including more than 600 interns, new graduates, and early-career
              professionals.
            </p>
            <div className="mt-10">{bookButton}</div>
            <p className="mt-4 text-sm text-hero-foreground/60">
              Or email {siteConfig.email}
            </p>
          </div>
          <div className="relative mx-auto size-56 overflow-hidden rounded-full border-2 border-accent/40 lg:size-64">
            <Image
              src={siteConfig.author.image}
              alt={`Portrait of ${siteConfig.author.name}`}
              fill
              sizes="256px"
              className="object-cover object-[center_20%]"
              priority
            />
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

      <section className="border-y border-border/70 bg-secondary/35">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:px-8 md:py-24 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="section-title">What your people will learn to do</h2>
            <ul className="mt-8 space-y-4">
              {outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-3 text-base leading-relaxed text-foreground md:text-lg"
                >
                  <Check
                    className="mt-1 size-5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  {outcome}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="section-title">How booking works</h2>
            <ol className="mt-8 space-y-6">
              {steps.map(([title, text], index) => (
                <li key={title} className="flex gap-5">
                  <span className="w-6 shrink-0 font-heading text-2xl text-accent">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-heading text-xl text-foreground">
                      {title}
                    </h3>
                    <p className="mt-1 text-base leading-relaxed text-muted-foreground">
                      {text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8">{bookButton}</div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-24">
        <h2 className="section-title mb-10">Keep it going afterward</h2>
        <ThreeWays exclude="speaking" />
      </section>
    </>
  );
}
