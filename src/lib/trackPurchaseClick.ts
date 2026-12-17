/**
 * Records a click on a purchase option with the existing Meta Pixel.
 * A custom event, so outbound Amazon clicks are never counted as purchases.
 */
import { adTrackingOptedOut } from "@/lib/adPrivacy";

export type PurchaseEdition = "direct_ebook" | "amazon_paperback" | "amazon_kindle";

export function trackPurchaseClick(edition: PurchaseEdition, placement: string) {
  if (typeof window === "undefined" || adTrackingOptedOut()) return;
  const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq;
  try {
    fbq?.("trackCustom", "PurchaseOptionClick", { edition, placement });
  } catch {
    // Analytics must never block navigation.
  }
}
