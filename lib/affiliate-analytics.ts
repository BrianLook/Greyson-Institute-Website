import { analyticsSender } from "./site-analytics";

/**
 * Records outbound CE Shop interest in GA4 only when the visitor
 * explicitly allows optional analytics on Greyson Institute.
 *
 * Never include names, email addresses, license numbers, or other PII.
 */
type AffiliateClickSource =
  | "course_button"
  | "automated_banner"
  | "find_my_path";

export function trackCeShopClick(
  courseCategory: string,
  clickSource: AffiliateClickSource,
) {
  analyticsSender()?.("event", "ce_shop_click", {
    course_category: courseCategory,
    click_source: clickSource,
  });
}
