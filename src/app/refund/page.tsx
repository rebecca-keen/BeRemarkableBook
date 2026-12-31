import type { Metadata } from "next";

import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "All sales of Be Remarkable digital workbooks are final.",
  alternates: { canonical: `${siteConfig.url}/refund` },
};

export default function RefundPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 md:px-8 md:py-24">
      <p className="section-label">Legal</p>
      <h1 className="section-title mt-4">Refund Policy</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Last updated: December 31, 2026
      </p>

      <div className="mt-10 space-y-8 text-base leading-relaxed text-muted-foreground">
        <section className="space-y-3">
          <h2 className="font-heading text-xl text-foreground md:text-2xl">
            All workbook sales are final
          </h2>
          <p>
            Workbooks are digital, and you get the full workbook as soon as you
            pay. Because of that, I do not offer refunds or exchanges.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-xl text-foreground md:text-2xl">
            Look before you buy
          </h2>
          <p>
            Every workbook has a page that shows what is inside, and a free
            guide on the same skill. If you are still not sure which one is
            right for you, email me first at{" "}
            <a
              href={`mailto:${siteConfig.email}?subject=Workbook%20help`}
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              {siteConfig.email}
            </a>{" "}
            and I will help you choose.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-xl text-foreground md:text-2xl">
            If something goes wrong
          </h2>
          <p>
            If your workbook will not open or you were charged twice, email me
            with the address you used at checkout. I will get you a working
            copy or return the extra charge.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-xl text-foreground md:text-2xl">
            Earlier purchases
          </h2>
          <p>
            If you bought a workbook before December 31, 2026, the 14-day
            refund policy in place when you bought it still applies.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-xl text-foreground md:text-2xl">
            Your legal rights
          </h2>
          <p>
            Nothing here takes away any refund rights you have under the law
            where you live.
          </p>
        </section>
      </div>
    </div>
  );
}
