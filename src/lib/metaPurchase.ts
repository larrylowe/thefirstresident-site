/**
 * Decides, on the server, whether /success may report a Meta Purchase event
 * for a Stripe Checkout Session, and with what value, currency and event ID.
 */

import { createHash } from "crypto";
import type Stripe from "stripe";

/** Only report purchases paid this recently, so an old link opened later never counts. */
const MAX_AGE_SECONDS = 48 * 60 * 60;

const ZERO_DECIMAL = new Set([
  "bif", "clp", "djf", "gnf", "jpy", "kmf", "krw", "mga", "pyg", "rwf", "ugx", "vnd", "vuv", "xaf", "xof", "xpf",
]);

export interface MetaPurchase {
  value: number;
  currency: string;
  eventId: string;
  /** True on non-production deployments: build the payload but never send it. */
  dryRun: boolean;
}

/**
 * Stable event ID derived from the Stripe session. A hash, not the session ID
 * itself, because the session ID unlocks downloads on /success. A future
 * Conversions API sender can compute the same value for deduplication.
 */
export function purchaseEventId(sessionId: string): string {
  return "bgp_" + createHash("sha256").update("briar-glen-purchase:" + sessionId).digest("hex").slice(0, 32);
}

export function metaPurchaseFor(
  session: Stripe.Checkout.Session,
  opts: { previewSend?: boolean; nowSeconds?: number } = {}
): MetaPurchase | null {
  const nowSeconds = opts.nowSeconds ?? Math.floor(Date.now() / 1000);
  if (session.mode !== "payment" || session.status !== "complete" || session.payment_status !== "paid") {
    return null;
  }
  if (session.amount_total == null || session.amount_total <= 0 || !session.currency) return null;
  if (nowSeconds - session.created > MAX_AGE_SECONDS) return null;

  const isProduction = process.env.VERCEL_ENV === "production";
  // Production reports live-mode payments only; Stripe test payments never reach Meta.
  if (isProduction && !session.livemode) return null;
  // Previews never send unless a tester explicitly asks (?meta_test=1) while
  // watching Meta's Test Events tool. Production ignores the flag.
  const dryRun = !isProduction && !opts.previewSend;

  const currency = session.currency.toLowerCase();
  const value = ZERO_DECIMAL.has(currency) ? session.amount_total : session.amount_total / 100;

  return { value, currency: currency.toUpperCase(), eventId: purchaseEventId(session.id), dryRun };
}
