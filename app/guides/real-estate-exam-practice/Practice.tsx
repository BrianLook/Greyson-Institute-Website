"use client";

import { useEffect, useRef } from "react";
import { analyticsSender } from "@/lib/site-analytics";
import { mountLessonPlayer } from "./lesson-player";
import openHouseGames from "./open-house-games.json";

const scenes = ["mailbox", "seller-text", "hoa", "hoa-challenge", "june-taxes", "closing-day", ...openHouseGames.map(game => game.slug)];
export default function Practice() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!root.current) return;
    const requested = new URLSearchParams(window.location.search).get("scene");
    const index = scenes.indexOf(requested ?? "hoa");
    const player = root.current;
    const header = document.querySelector(".site-header");
    const heading = player.previousElementSibling;
    let banner: Element | null = null;
    function fitPlayer() {
      const top = player.getBoundingClientRect().top + window.scrollY;
      const bottom = Math.min(
        window.visualViewport?.height ?? window.innerHeight,
        banner?.getBoundingClientRect().top ?? window.innerHeight,
      );
      player.style.setProperty(
        "--player-room",
        Math.floor(bottom - top - 8) + "px",
      );
    }
    const sizes = new ResizeObserver(fitPlayer);
    if (header) sizes.observe(header);
    if (heading) sizes.observe(heading);
    function syncBanner() {
      const current = document.querySelector(
        'aside[aria-labelledby="analytics-consent-heading"]',
      );
      if (banner !== current) {
        if (banner) sizes.unobserve(banner);
        banner = current;
        if (banner) sizes.observe(banner);
      }
      fitPlayer();
    }
    const siblings = new MutationObserver(syncBanner);
    siblings.observe(document.body, { childList: true });
    window.visualViewport?.addEventListener("resize", fitPlayer);
    window.addEventListener("resize", fitPlayer);
    syncBanner();
    const unmount = mountLessonPlayer(
      root.current,
      index < 0 ? 2 : index,
      (event, scene) => {
        analyticsSender()?.("event", event, {
          scene: scenes[scene],
        });
      },
    );
    return () => {
      sizes.disconnect();
      siblings.disconnect();
      window.visualViewport?.removeEventListener("resize", fitPlayer);
      window.removeEventListener("resize", fitPlayer);
      unmount();
    };
  }, []);
  return (
    <div id="exam-practice" ref={root}>
      <section className="lesson-card" aria-label="Practice scene">
        <div className="lesson-bar">
          <span className="brand">Agent Notebook</span>
          <button className="tour-start" type="button" hidden>Play the 10-game open house →</button>
          <label className="pick">
            Play a scene{" "}
            <select defaultValue="The HOA dues" disabled>
              <optgroup label="Agent Notebook">
                <option>The mailbox</option>
                <option>The seller’s text</option>
                <option>The HOA dues</option>
                <option>The $649 HOA challenge</option>
                <option>The June property tax question</option>
                <option>Who gets closing day?</option>
              </optgroup>
              <optgroup label="10-game open house">
                {openHouseGames.map(game => (
                  <option key={game.slug} value={game.slug}>{game.title}</option>
                ))}
              </optgroup>
            </select>
          </label>
        </div>
        <div
          className="lesson-body"
          role="region"
          aria-label="Current question"
          tabIndex={0}
        >
          <div className="scene" role="img"></div>
          <div className="pad">
            <h2>Wait, didn’t the seller already pay?</h2>
            <p className="dialogue"></p>
            <p className="ask"></p>
            <div className="opts"></div>
            <p className="feedback" aria-live="polite"></p>
          </div>
        </div>
        <div className="foot">
          <button className="previous" type="button" hidden>
            ← Back
          </button>
          <span className="score" aria-live="polite"></span>
          <button className="action cursor-interaction" hidden></button>
        </div>
      </section>
      <dialog className="calculator" aria-label="Practice calculator">
        <div className="calc-head">
          <strong>Calculator</strong>
          <button className="close-calc" type="button">
            Close
          </button>
        </div>
        <div className="calc-result">
          <output className="calc-display" aria-live="polite">
            0
          </output>
          <button
            type="button"
            className="equals cursor-interaction"
            aria-label="Equals"
          >
            =
          </button>
        </div>
        <div className="calc-tools">
          <span className="calc-guide"></span>
          <button type="button" className="load-rate" hidden>
            Use daily rate
          </button>
          <button type="button" className="clear-calc">
            Clear
          </button>
        </div>
        <div className="calc-keys"></div>
      </dialog>
    </div>
  );
}
