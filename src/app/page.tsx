import { ArrowRight } from "lucide-react";

import { LinkedinIcon } from "@/components/icons/linkedin-icon";
import { StructuredData } from "@/components/structured-data";
import { SubstackSubscribe } from "@/components/substack-subscribe";
import { ThreeWays } from "@/components/three-ways";
import { Button } from "@/components/ui/button";
import type { FaqItem } from "@/lib/structured-data";
import { siteConfig } from "@/lib/site-config";

const faqItems: FaqItem[] = [
  {
    question: "Who is Be Remarkable for?",
    answer:
      "I built it for students, interns, new grads, and anyone early in a career. But nobody ages out of this. I have taught the same skills to consultants, managers, and directors, and you are welcome here at any stage.",
  },
  {
    question: "I'm quiet. Can this work for me?",
    answer:
      "Yes. Being remarkable is not about being loud. It is about having one clear idea, a real story to back it up, and enough practice to say it calmly.",
  },
  {
    question: "Where should I start?",
    answer:
      "Read the first chapter, then the storytelling guide. If you have an interview coming up, the Storytelling Workbook gives you exercises to prepare your own stories.",
  },
  {
    question: "What if everyone else's slides are packed with details?",
    answer:
      "This is the question I get asked most, everywhere I teach. Start with a baby step. Keep the template everybody knows, take some of the content out, and let people listen to you instead of reading. Once they see what good looks like, it gets easier.",
  },
  {
    question: "Can you teach this at my university or company?",
    answer:
      "Yes. I teach The Remarkable Presentation as a 5-day program, about 90 minutes a day. I can also do a single workshop or a talk. Tell me about your group and I will put together a quote.",
  },
];

const skills = [
  {
    title: "Storytelling",
    text: "Turn what you have done into a story people repeat.",
    guide: "storytelling-that-gets-you-remembered",
    workbook: "storytelling-workbook",
  },
  {
    title: "Executive presence",
    text: "Stay calm and clear when everyone is looking at you.",
    guide: "calm-confidence-under-pressure",
    workbook: "executive-presence-workbook",
  },
  {
    title: "Leadership",
    text: "Lead before anyone gives you the title.",
    guide: "lead-before-you-have-the-title",
    workbook: "leadership-workbook",
  },
  {
    title: "Leading with AI",
    text: "Use the tools without losing your own voice.",
    guide: "lead-with-ai-not-behind-it",
    workbook: "leadership-through-ai-workbook",
  },
  {
    title: "Critical thinking",
    text: "Catch what everyone else misses.",
    guide: "critical-thinking-beyond-the-first-answer",
    workbook: "critical-thinking-workbook",
  },
  {
    title: "Your first 90 days",
    text: "Walk in new and earn trust fast.",
    guide: "emerging-leaders-first-ninety-days",
    workbook: "emerging-leaders-workbook",
  },
];

export default function Home() {
  return (
    <>
      <StructuredData faqItems={faqItems} />

      <section
        aria-labelledby="hero-heading"
        className="bg-hero text-hero-foreground"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-16 md:px-8 md:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <h1
              id="hero-heading"
              className="font-heading text-5xl leading-[1.02] tracking-tight md:text-6xl lg:text-7xl"
            >
              Say it so they{" "}
              <span className="text-accent">remember you.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-hero-foreground/80 md:text-xl">
              Your first interview. Your first presentation. Your first full-time
              job out of university or trade school. I teach the skills nobody
              taught you in class.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-hero-foreground/80 md:text-lg">
              Years into your career and still waiting for someone to show you?
              You&apos;re in the right place, too.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="h-12 rounded-md bg-accent px-7 text-base font-semibold text-accent-foreground hover:bg-accent/90"
              >
                <a href="/book/chapter-1">
                  Read the first chapter
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 rounded-md border-hero-foreground/25 bg-transparent px-7 text-base text-hero-foreground hover:bg-hero-foreground/8 hover:text-hero-foreground"
              >
                <a href="/speaking">Bring me to your school or team</a>
              </Button>
            </div>
          </div>

          <div
            role="group"
            aria-label="Two ways to answer the same interview question"
            className="grid gap-3 text-base leading-relaxed md:text-lg"
          >
            <p className="w-fit max-w-[88%] rounded-2xl rounded-bl-sm bg-hero-foreground/12 px-5 py-3.5">
              So, tell me about yourself.
            </p>
            <div className="mt-3 max-w-[88%] justify-self-end">
              <p className="rounded-2xl rounded-br-sm border border-hero-foreground/35 px-5 py-3.5">
                I&apos;m a hard worker and I like working with people.
              </p>
              <p className="mt-2 text-right text-sm text-hero-foreground/70">
                Forgotten by lunch
              </p>
            </div>
            <div className="max-w-[88%] justify-self-end">
              <p className="rounded-2xl rounded-br-sm bg-background px-5 py-3.5 text-foreground">
                Here&apos;s a problem I ran into. Here&apos;s what I did about
                it. And here&apos;s what changed.
              </p>
              <p className="mt-2 text-right text-sm text-hero-foreground/70">
                Remembered. Now fill in your own story.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-24">
        <h2 className="section-title">Read it. Practice it. Learn it live.</h2>
        <div className="mt-10">
          <ThreeWays />
        </div>
      </section>

      <section
        id="skills"
        className="border-y border-border/70 bg-secondary/35"
      >
        <div className="mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-24">
          <h2 className="section-title">Six skills worth building</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            AI can&apos;t do these for you. Pick the one you need this week.
          </p>
          <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
            {skills.map((skill) => (
              <li
                key={skill.title}
                className="border-t border-border py-6"
              >
                <h3 className="font-heading text-2xl text-foreground">
                  {skill.title}
                </h3>
                <p className="mt-1.5 text-base leading-relaxed text-muted-foreground">
                  {skill.text}
                </p>
                <p className="mt-3 flex gap-6 text-base">
                  <a
                    href={`/guides/${skill.guide}`}
                    className="font-medium text-foreground underline underline-offset-4 hover:text-accent"
                  >
                    Read the guide
                  </a>
                  <a
                    href={`/workbooks/${skill.workbook}`}
                    className="text-muted-foreground underline-offset-4 hover:text-accent hover:underline"
                  >
                    Workbook
                  </a>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="about"
        aria-labelledby="about-heading"
        className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:px-8 md:py-24 lg:grid-cols-[1.3fr_0.7fr] lg:gap-20"
      >
        <div>
          <p className="section-label">Who I am</p>
          <h2 id="about-heading" className="section-title mt-4">
            I&apos;ve taught both sides of the interview table.
          </h2>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            <p>
              I&apos;m Rebecca Keen. For more than 20 years I&apos;ve coached and
              trained people, from interns on day one to leaders in the C-suite.
            </p>
            <p>
              I kept seeing the same thing. People had something great to say,
              and it got lost, buried in a PowerPoint or in an answer that
              sounded like everyone else&apos;s. They weren&apos;t missing
              talent. Nobody had ever shown them how.
            </p>
            <p className="font-medium text-foreground">
              So that&apos;s what I do. I show you how. I&apos;d love to reach
              you before your first interview, but it&apos;s never too late to
              learn this.
            </p>
          </div>
          <p className="mt-6 text-base">
            <a
              href="/about"
              className="font-medium text-foreground underline underline-offset-4 hover:text-accent"
            >
              More about me
            </a>
          </p>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="mt-6 rounded-md"
          >
            <a
              href={siteConfig.author.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedinIcon />
              Connect with me on LinkedIn
            </a>
          </Button>
        </div>
        <dl className="space-y-8 self-center">
          <div>
            <dt className="font-heading text-5xl text-foreground md:text-6xl">
              600+
            </dt>
            <dd className="mt-2 text-base text-muted-foreground">
              people have been through my program. I&apos;ve taught it across
              North and South America, Europe, and India.
            </dd>
          </div>
          <div>
            <dt className="font-heading text-5xl text-accent md:text-6xl">
              400+
            </dt>
            <dd className="mt-2 text-base text-muted-foreground">
              of them were interns and university hires, across sales, customer
              success, delivery consulting, and engineering. The rest were
              further along, from consultants to directors.
            </dd>
          </div>
        </dl>
      </section>

      <section
        id="faq"
        className="border-t border-border/70 bg-secondary/35"
      >
        <div className="mx-auto max-w-3xl px-6 py-16 md:px-8 md:py-24">
          <h2 className="section-title">Good questions</h2>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {faqItems.map((item) => (
              <details key={item.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-heading text-xl text-foreground [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span
                    aria-hidden="true"
                    className="text-accent transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="waitlist" className="border-t border-border/70">
        <div className="mx-auto max-w-2xl px-6 py-16 text-center md:px-8 md:py-24">
          <h2 className="section-title">One useful idea at a time</h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            I write on Substack about standing out for the right reasons.
            Subscribers hear about the book first.
          </p>
          <div className="mx-auto mt-8 max-w-xl">
            <SubstackSubscribe />
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Questions? Email me at{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              {siteConfig.email}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
