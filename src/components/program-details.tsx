import { ArrowRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { inquiryHref, outcomes, steps, topics } from "@/lib/program";

export function AskAboutDates() {
  return (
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
}

/** The five-day program: topics, learning outcomes, and how booking works. */
export function ProgramDetails() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pb-16 md:px-8 md:pb-24">
        <h2 className="section-title">What I teach over 5 days</h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          Ten topics, about 90 minutes a day. It ends with everyone putting it
          all together in the Remarkable Presentation Challenge.
        </p>
        <ol className="mt-10 grid gap-x-12 md:grid-flow-col md:grid-cols-2 md:grid-rows-5">
          {topics.map((topic, index) => (
            <li
              key={topic}
              className="flex items-baseline gap-5 border-t border-border py-4"
            >
              <span className="w-7 shrink-0 font-heading text-xl text-accent">
                {index + 1}
              </span>
              <span className="text-base leading-relaxed text-foreground md:text-lg">
                {topic}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-border/70 bg-secondary/35">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:px-8 md:py-24 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="section-title">Learning outcomes</h2>
            <p className="mt-4 text-base text-muted-foreground md:text-lg">
              By the end, your people will be able to:
            </p>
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
            <div className="mt-8"><AskAboutDates /></div>
          </div>
        </div>
      </section>

      <section className="border-b border-border/70">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:px-8 md:py-24 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="section-label">The question I get asked most</p>
            <h2 className="section-title mt-4">
              &ldquo;What if the other teams expect slides to look the way they
              always have?&rdquo;
            </h2>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            <p>
              I hear it in every region I teach. People have done it their way
              for years. Every detail goes on the slide, and that&apos;s what
              they think good looks like.
            </p>
            <p>
              Changing that is change management, and it doesn&apos;t happen
              overnight. So I teach baby steps. Pull some of the content out.
              Use the slide for the key points that lead back to your main idea.
              Let the audience listen to you.
            </p>
            <p className="font-medium text-foreground">
              I show people what good looks like. Even a couple of small changes
              that put the focus on the speaker make a huge difference.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
