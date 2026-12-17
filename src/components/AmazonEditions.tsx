"use client";

import { ArrowUpRight } from "lucide-react";
import { amazonEditions } from "@/data/amazon";
import { trackPurchaseClick } from "@/lib/trackPurchaseClick";

const linkProps = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Paperback and Kindle buttons for the main purchase section. */
export function AmazonEditionButtons({ placement }: { placement: string }) {
  const { paperback, kindle } = amazonEditions;
  return (
    <div className="mt-9 border-t border-antique/20 pt-7">
      <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-antique">Also on Amazon</p>
      <p className="mx-auto mt-3 max-w-md font-serif text-lg leading-snug text-aged md:mx-0">
        Prefer a printed copy, or a gift for a reader? The paperback and Kindle editions are available on Amazon.
      </p>
      <div className="mt-5 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center md:justify-start">
        <a
          href={paperback.url}
          {...linkProps}
          onClick={() => trackPurchaseClick(paperback.edition, placement)}
          className="inline-flex items-center justify-center gap-2 rounded-sm border border-antique/80 px-6 py-3.5 text-center text-xs font-medium uppercase tracking-[0.18em] text-parchment transition hover:bg-antique hover:text-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique"
        >
          {paperback.label}
          <ArrowUpRight size={14} aria-hidden="true" />
          <span className="sr-only">(opens Amazon in a new tab)</span>
        </a>
        <a
          href={kindle.url}
          {...linkProps}
          onClick={() => trackPurchaseClick(kindle.edition, placement)}
          className="inline-flex items-center justify-center gap-2 rounded-sm border border-antique/35 px-6 py-3.5 text-center text-xs font-medium uppercase tracking-[0.18em] text-aged transition hover:border-antique hover:text-parchment focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique"
        >
          {kindle.label}
          <ArrowUpRight size={14} aria-hidden="true" />
          <span className="sr-only">(opens Amazon in a new tab)</span>
        </a>
      </div>
      <p className="mt-4 text-xs text-aged/60">
        Paperback {paperback.price}, Kindle {kindle.price} on Amazon at the time of writing; Amazon sets its own prices, availability and delivery, which may change. The PDF and EPUB files and the Whitmore archive come with the eBook bought here.
      </p>
    </div>
  );
}

/** A restrained supporting line, for the hero. */
export function AmazonEditionsLine({ placement }: { placement: string }) {
  const { paperback, kindle } = amazonEditions;
  const cls = "underline decoration-antique/50 underline-offset-4 transition hover:text-antique";
  return (
    <p className="mt-4 text-sm text-aged/80">
      Also available on Amazon in{" "}
      <a href={paperback.url} {...linkProps} className={cls} onClick={() => trackPurchaseClick(paperback.edition, placement)}>
        paperback<span className="sr-only"> (opens Amazon in a new tab)</span>
      </a>{" "}
      and{" "}
      <a href={kindle.url} {...linkProps} className={cls} onClick={() => trackPurchaseClick(kindle.edition, placement)}>
        Kindle<span className="sr-only"> (opens Amazon in a new tab)</span>
      </a>{" "}
      editions.
    </p>
  );
}
