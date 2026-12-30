import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

type WayId = "book" | "workbooks" | "speaking";

const bookOnSale = siteConfig.book.buyUrl.length > 0;

const ways: {
  id: WayId;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  cta: string;
}[] = [
  {
    id: "book",
    eyebrow: "Read it",
    title: "The book",
    description:
      "The whole method, from finding your anchor to ending strong. Learn how to be the person they are still talking about after you leave.",
    href: "/book",
    cta: bookOnSale ? "Buy the book" : "See the book",
  },
  {
    id: "workbooks",
    eyebrow: "Practice it",
    title: "The workbooks",
    description:
      "Self-assessments, exercises, and action plans that bring the best thinking on each skill into one place. $39 each, or all six for $99.",
    href: "/workbooks",
    cta: "Shop the workbooks",
  },
  {
    id: "speaking",
    eyebrow: "Bring it to your team",
    title: "Learn it live with me",
    description:
      "Book me to teach The Remarkable Presentation at your university, company, or event, over 5 days, about 90 minutes a day. Workshops and talks, too.",
    href: "/speaking",
    cta: "Book me",
  },
];

export function ThreeWays({ exclude }: { exclude?: WayId }) {
  const shown = ways.filter((way) => way.id !== exclude);

  return (
    <div>
    <div
      className={`grid gap-6 ${
        shown.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"
      }`}
    >
      {shown.map((way) => (
        <div
          key={way.id}
          className="flex flex-col rounded-lg border border-border/80 bg-card p-7"
        >
          <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
            {way.eyebrow}
          </p>
          <h3 className="mt-4 font-heading text-xl text-foreground md:text-2xl">
            {way.title}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground md:text-base">
            {way.description}
          </p>
          <div className="mt-6">
            <Button asChild className="rounded-md">
              <a href={way.href}>
                {way.cta}
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
      ))}
    </div>
    {siteConfig.app.url ? (
      <p className="mt-6 text-base leading-relaxed text-muted-foreground">
        Five minutes to spare?{" "}
        <a
          href={siteConfig.app.url}
          className="font-medium text-foreground underline underline-offset-4 hover:text-accent"
        >
          Practice free in the Be Remarkable app
        </a>{" "}
        and save your best stories as you go.
      </p>
    ) : null}
    </div>
  );
}
