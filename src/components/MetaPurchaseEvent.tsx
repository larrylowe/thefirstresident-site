"use client";

/**
 * Sends one Meta Pixel "Purchase" event for a verified Stripe purchase.
 *
 * The /success page renders this only after the server has retrieved the
 * Checkout Session from Stripe and confirmed it is a paid, live-mode payment
 * made in the last 48 hours (see src/lib/metaPurchase.ts). Everything passed
 * in comes from that server-side check: no name, email, address or payment
 * details reach this component.
 *
 * Once per purchase per browser: the event ID is stored in localStorage after
 * sending, so reloads and repeat visits in the same browser send nothing. Meta
 * also uses the same event ID to discard duplicates it receives.
 *
 * On non-production deployments (dryRun) nothing is sent to Meta: the payload
 * is written to the console and window.__briarGlenPurchase for testing.
 */

import { useEffect } from "react";
import { adTrackingOptedOut } from "@/lib/adPrivacy";

type Props = {
  value: number;
  currency: string;
  eventId: string;
  dryRun: boolean;
};

type Fbq = (...args: unknown[]) => void;

const STORAGE_PREFIX = "bg_purchase_";
const WAIT_MS = 10_000;

export function MetaPurchaseEvent({ value, currency, eventId, dryRun }: Props) {
  useEffect(() => {
    // Dry runs use their own key so a later real test send is not blocked.
    const key = (dryRun ? STORAGE_PREFIX + "dry_" : STORAGE_PREFIX) + eventId;
    const w = window as unknown as { fbq?: Fbq; __briarGlenPurchase?: unknown };

    if (adTrackingOptedOut()) {
      if (dryRun) console.info("[meta-purchase] skipped: visitor opted out");
      return;
    }

    try {
      if (window.localStorage.getItem(key)) {
        if (dryRun) console.info("[meta-purchase] skipped: already sent from this browser");
        return;
      }
    } catch {
      // Storage blocked: Meta's own event-ID deduplication is the only guard.
    }

    const params = { value, currency, content_type: "product", content_ids: ["briar-glen-ebook"] };
    const options = { eventID: eventId };

    const markSent = () => {
      try {
        window.localStorage.setItem(key, String(Date.now()));
      } catch {
        // ignore
      }
    };

    if (dryRun) {
      w.__briarGlenPurchase = { event: "Purchase", params, options };
      console.info("[meta-purchase] dry run (not sent to Meta)", params, options);
      markSent();
      return;
    }

    // The Pixel loads after hydration; wait briefly for it, then give up.
    let cancelled = false;
    const started = Date.now();
    const trySend = () => {
      if (cancelled) return;
      if (typeof w.fbq === "function") {
        try {
          w.fbq("track", "Purchase", params, options);
          markSent();
        } catch {
          // Analytics must never break the page.
        }
        return;
      }
      if (Date.now() - started < WAIT_MS) window.setTimeout(trySend, 250);
    };
    trySend();
    return () => {
      cancelled = true;
    };
  }, [value, currency, eventId, dryRun]);

  return null;
}
