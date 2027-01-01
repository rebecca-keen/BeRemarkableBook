import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

import { JsonLd } from "@/components/json-ld";
import { ThreeWays } from "@/components/three-ways";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { getBookSchema } from "@/lib/structured-data";

const description =
  "Be Remarkable, the book by Rebecca Keen: find your anchor, tell a story people remember, and stop burying great ideas in PowerPoint. Read the first chapter.";

export const metadata: Metadata = {
  title: { absolute: "Be Remarkable: The Book by Rebecca Keen" },
  description,
  alternates: { canonical: `${siteConfig.url}/book` },
  openGraph: {
    images: [...siteConfig.ogImages],
    title: "Be Remarkable: The Book",
    description,
    url: `${siteConfig.url}/book`,
    type: "website",
  },
};

const chapters = [
  ["Anchor Your Story", "Find the one idea that holds your whole story in place."],
  ["Theming", "Give that idea a thread people can follow."],
  ["Storytelling", "Make them feel it, not just understand it."],
  ["Story Cataloging", "Always have the right story ready."],
  ["Simplicity", "Cut everything that gets in the way."],
  ["Slides That Help", "Make them support you, not replace you."],
  ["Express Yourself", "Use your voice, your face, and your body."],
  ["Humor", "Give people something to smile about."],
  ["End Strong", "Leave them with the thing you came to say."],
  ["Preparation", "Do the quiet work that makes it look easy."],
];

const readers = [
  "You are in college, and \"tell me about yourself\" makes your mind go blank.",
  "You want your first full-time job, and your resume looks a lot like everyone else's.",
  "You are an intern or a new hire who wants to be taken seriously before you have the title.",
  "You are further along and ready to unlearn a few presentation habits.",
];

const influences = [
  ["John Pestka", "Remarkable Presenting, the program that started it"],
  ["Nancy Duarte", "Resonate"],
  ["Carmine Gallo", "Talk Like TED and The Presentation Secrets of Steve Jobs"],
  ["Chip and Dan Heath", "Made to Stick"],
  ["Garr Reynolds", "Presentation Zen"],
  ["Seth Godin", "Purple Cow"],
  ["Dr. Michelle Mazur", "Communication Rebel"],
];

export default function BookPage() {
  const onSale = siteConfig.book.buyUrl.length > 0;

  const primaryButton = (
    <Button
      asChild
      size="lg"
      className="h-12 rounded-md bg-accent px-7 text-base font-semibold text-accent-foreground hover:bg-accent/90"
    >
      <a href={onSale ? siteConfig.book.buyUrl : "/#waitlist"}>
        {onSale ? "Buy the book" : "Tell me when it's out"}
        <ArrowRight className="size-4" aria-hidden="true" />
      </a>
    </Button>
  );

  return (
    <>
      <JsonLd data={getBookSchema()} />
      <section className="bg-hero text-hero-foreground">
        <div className="mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-24">
          <p className="text-xs font-semibold tracking-[0.24em] text-accent uppercase">
            {onSale ? "Available now" : "The book is on its way"}
          </p>
          <h1 className="mt-6 max-w-3xl font-heading text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            You have great things to say. Stop burying them in PowerPoint.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-hero-foreground/72 md:text-xl">
            Be Remarkable, my book on storytelling and presenting, shows you how to find your anchor, the one idea that
            holds your whole story in place, and be the person they are still
            talking about after you leave the room.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            {primaryButton}
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-12 rounded-md border-hero-foreground/20 bg-transparent px-7 text-base text-hero-foreground hover:bg-hero-foreground/8 hover:text-hero-foreground"
            >
              <a href="/book/chapter-1">Read the first chapter</a>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-24">
        <p className="section-label">Inside the book</p>
        <h2 className="section-title mt-4">Ten skills, one at a time</h2>
        <ol className="mt-10 grid gap-x-12 gap-y-6 sm:grid-cols-2">
          {chapters.map(([title, text], index) => (
            <li
              key={title}
              className="flex gap-5 border-t border-border/80 pt-5"
            >
              <span className="w-8 shrink-0 font-heading text-2xl text-accent">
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
      </section>

      <section className="border-y border-border/70 bg-secondary/35">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:px-8 md:py-24 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="section-label">Why I wrote it</p>
            <h2 className="section-title mt-4">
              Good ideas get lost every day.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              <p>
                I have watched people present at every level, from entry level to
                executives. So many of them had something worth hearing, and it
                got buried under too much PowerPoint.
              </p>
              <p>
                This book grew out of the workshop I have taught and reshaped
                for years, across North and South America, Europe, and India. More than 600 people have been through it, and more
                than 400 of them were interns and university hires.
              </p>
              <p className="font-medium text-foreground">Rebecca Keen</p>
            </div>
          </div>
          <div>
            <p className="section-label">It is for you if</p>
            <ul className="mt-6 space-y-5">
              {readers.map((reader) => (
                <li
                  key={reader}
                  className="border-l-2 border-accent pl-5 text-base leading-relaxed text-foreground md:text-lg"
                >
                  {reader}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pt-16 md:px-8 md:pt-24">
        <h2 className="section-title">The people I learned from</h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          I credit every idea that is not mine, and I will tell you which book to
          read next.
        </p>
        <dl className="mt-8 grid gap-x-12 sm:grid-cols-2">
          {influences.map(([name, work]) => (
            <div key={name} className="border-t border-border/80 py-4">
              <dt className="font-medium text-foreground">{name}</dt>
              <dd className="text-base text-muted-foreground">{work}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-sm text-muted-foreground">
          These authors are credited as influences. They have not endorsed this
          book.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-24">
        <p className="section-label">Go further</p>
        <h2 className="section-title mt-4 mb-10">
          Practice it, or learn it live
        </h2>
        <ThreeWays exclude="book" />
      </section>
    </>
  );
}
