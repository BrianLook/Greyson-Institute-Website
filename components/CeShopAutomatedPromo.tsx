"use client";

import { useEffect, useState } from "react";
import { trackCeShopClick } from "@/lib/affiliate-analytics";

const offerStarts = Date.parse("2026-12-07T00:00:00-05:00");
const offerEnds = Date.parse("2026-12-09T00:00:00-05:00");

/**
 * The CE Shop's official auto-updating promotion images.
 * The partner asset instructions require keeping the original image URLs and
 * replacing only YOUR-URL with Greyson Institute's co-branded URL.
 */
export function CeShopAutomatedPromo() {
  const [showOffer, setShowOffer] = useState(false);

  useEffect(() => {
    let timer: number;
    function syncOffer() {
      window.clearTimeout(timer);
      const now = Date.now();
      setShowOffer(now >= offerStarts && now < offerEnds);
      const nextChange = now < offerStarts ? offerStarts : offerEnds;
      if (now < nextChange) {
        timer = window.setTimeout(syncOffer, Math.min(nextChange - now, 2147483647));
      }
    }

    syncOffer();
    document.addEventListener("visibilitychange", syncOffer);
    window.addEventListener("pageshow", syncOffer);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", syncOffer);
      window.removeEventListener("pageshow", syncOffer);
    };
  }, []);

  return (
    <section
      className="ce-shop-automated-promo"
      aria-label="Current course promotions from The CE Shop"
    >
      <div className="container ce-shop-automated-promo__inner">
        <div className="ce-shop-automated-promo__copy">
          <p className="eyebrow">CURRENT PARTNER OFFERS</p>
          <h2>Explore current course offers.</h2>
          <p className="ce-shop-automated-promo__description">
            See the latest savings on online real estate education through
            The CE Shop.
          </p>
          {showOffer && (
            <p>
              December 7–8, 2026: Save 40% on eligible real estate pre-licensing
              and continuing education with code <strong>GREEN</strong> at checkout.{" "}
              <a href="https://Greyson.TheCEShop.com"
                onClick={() => trackCeShopClick("general_catalog", "automated_banner")}>
                Browse eligible real estate courses
              </a>.
            </p>
          )}
          <p className="ce-shop-automated-promo__disclosure">
            Education provided by The CE Shop. Greyson Institute may earn a commission
            on qualifying enrollments made through these links. Offers
            and eligibility are subject to provider terms.
          </p>
        </div>

        <div
          className="ce-shop-automated-promo__media"
          onClickCapture={() => trackCeShopClick("general_catalog", "automated_banner")}
        >
          <div className="ce-shop-automated-promo__wide">
            <a href="https://greyson.theceshop.com/" target="_blank">
              <img
                alt="Online Continuing Education"
                src="https://image.theceshop.com/image/promo-association-home-wide.gif"
              />
            </a>
          </div>

          <div className="ce-shop-automated-promo__compact">
            <a href="https://greyson.theceshop.com/" target="_blank">
              <img
                alt="Online Continuing Education"
                src="https://image.theceshop.com/image/promo-association-home.gif"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
