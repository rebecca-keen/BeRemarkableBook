import type { Metadata } from "next";
import { ArrowLeft, Download } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

import { Button } from "@/components/ui/button";
import { countChapterWords, getBookChapterBySlug } from "@/lib/book";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Chapter 1: Worthy of Attention",
  description:
    "Read the first chapter of Be Remarkable by Rebecca Keen, free. Why good work does not speak for itself, and how to become someone people remember.",
  alternates: {
    canonical: `${siteConfig.url}/book/chapter-1`,
  },
};

export default function BookChapter1Page() {
  const chapter = getBookChapterBySlug("chapter-1");

  if (!chapter) {
    redirect("/workbooks");
  }

  const wordCount = countChapterWords(chapter);

  return (
    <div className="overflow-hidden">
      <section className="border-b border-border/70 bg-secondary/35">
        <div className="mx-auto max-w-xl px-6 py-16 md:px-8 md:py-24">
          <Link
            href="/workbooks"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Workbooks
          </Link>
          <p className="section-label mt-8">Be Remarkable · First chapter</p>
          <h1 className="section-title mt-4">
            Chapter {chapter.number}: {chapter.title}
          </h1>
          <p className="mt-3 text-base text-muted-foreground md:text-lg">
            {chapter.subtitle}
          </p>
          <p className="mt-5 text-sm text-muted-foreground">
            ~{wordCount.toLocaleString()} words · PDF download
          </p>
          <div className="mt-8 rounded-lg border border-border/80 bg-card p-7 shadow-sm">
            <p className="text-base leading-relaxed text-muted-foreground">
              The first chapter of Be Remarkable is yours to read.
              Download the PDF and keep a copy.
            </p>
            <Button asChild size="lg" className="mt-6 w-full rounded-md sm:w-auto">
              <Link href="/book/chapter-1/download">
                <Download className="size-4" aria-hidden="true" />
                Download Chapter 1 (PDF)
              </Link>
            </Button>
          </div>
          <div className="mt-6 rounded-lg border border-border/80 bg-background p-7">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Want the rest as it comes together, plus practical guides on
              developing these skills?{" "}
              <a
                href={siteConfig.author.substack}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground underline-offset-4 hover:underline"
              >
                Subscribe on Substack
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
