"use client";

import { useEffect, useRef } from "react";
import { analyticsSender } from "@/lib/site-analytics";
import { mountLessonPlayer } from "./lesson-player";
const scenes = ["mailbox", "seller-text", "hoa", "hoa-challenge"];
export default function Practice() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!root.current) return;
    const requested = new URLSearchParams(window.location.search).get("scene");
    const index = scenes.indexOf(requested ?? "hoa");
    return mountLessonPlayer(
      root.current,
      index < 0 ? 2 : index,
      (event, scene) => {
        analyticsSender()?.("event", event, {
          scene: scenes[scene],
        });
      },
    );
  }, []);
  return (
    <div id="exam-practice" ref={root}>
      <section className="lesson-card" aria-label="Practice scene">
        <div className="lesson-bar">
          <span className="brand">Agent Notebook</span>
          <label className="pick">
            Play a scene{" "}
            <select defaultValue="The HOA dues">
              <option>The mailbox</option>
              <option>The seller’s text</option>
              <option>The HOA dues</option>
              <option>The $649 HOA challenge</option>
            </select>
          </label>
        </div>
        <div className="scene" role="img"></div>
        <div className="pad">
          <h2>Wait, didn’t the seller already pay?</h2>
          <p className="dialogue"></p>
          <p className="ask"></p>
          <div className="opts"></div>
          <p className="feedback" aria-live="polite"></p>
          <div className="foot">
            <span className="score" aria-live="polite"></span>
            <button className="action cursor-interaction" hidden></button>
          </div>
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
