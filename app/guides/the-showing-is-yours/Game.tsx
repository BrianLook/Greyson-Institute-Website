"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { analyticsSender } from "@/lib/site-analytics";
import type { Episode } from "./episodes";
import s from "./showing.module.css";

type Mode = "solo" | "huddle";
const historyKey = "greyson-showings-completed-v1";

function recordPlay(slug: string, mode: Mode) {
  const send = analyticsSender();
  if (!send) return;
  try {
    const history: Record<string, string> = JSON.parse(localStorage.getItem(historyKey) || "{}");
    if (history[slug]) return;
    const today = new Intl.DateTimeFormat("sv-SE", {timeZone:"America/New_York", year:"numeric", month:"2-digit", day:"2-digit"}).format(new Date());
    const returning = Object.values(history).some(day => day < today);
    localStorage.setItem(historyKey, JSON.stringify({...history, [slug]: today}));
    send("event", "showing_complete", {episode_slug: slug, play_mode: mode});
    if (returning) send("event", "showing_return", {episode_slug: slug, play_mode: mode});
  } catch {
    // Optional measurement must never interrupt play.
  }
}

export default function Game({episode}: {episode: Episode}) {
  const [mode, setMode] = useState<Mode>("solo");
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [showLink, setShowLink] = useState(false);
  const [copied, setCopied] = useState(false);
  const replyTitle = useRef<HTMLHeadingElement>(null);
  const firstChoice = useRef<HTMLButtonElement>(null);
  const choice = selected === null ? null : episode.choices[selected];
  const link = "https://greysoninstitute.com/guides/the-showing-is-yours?episode=" + episode.slug;
  useEffect(() => {
    if (revealed) replyTitle.current?.focus();
  }, [revealed]);

  function reset(nextMode: Mode) {
    setMode(nextMode);
    setSelected(null);
    setRevealed(false);
  }
  function reveal() {
    setRevealed(true);
    recordPlay(episode.slug, mode);
  }
  async function share() {
    setShowLink(true);
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }
  return <>
    <div className={s.controls} role="group" aria-label="Play mode">
      <button aria-pressed={mode === "solo"} onClick={() => reset("solo")}>Play solo</button>
      <button aria-pressed={mode === "huddle"} onClick={() => reset("huddle")}>Team huddle</button>
    </div>
    <div className={s.board}>
      <img className={s.art} src={'/showings/' + (revealed ? 'reply-' : 'opening-') + episode.art + '.webp'} alt={revealed ? episode.replyAlt : episode.openingAlt}/>
      <div className={s.panel}>
        {revealed && choice ? <>
          <p className={s.eyebrow}>The buyer replies</p>
          <h2 className={s.quote} ref={replyTitle} tabIndex={-1}>“{choice.reply}”</h2>
          <p className={s.lesson}>{choice.lesson}</p>
          <p className={s.yourLine}>You said “{choice.line}”</p>
          <button className={s.primary} onClick={() => {reset(mode); requestAnimationFrame(() => firstChoice.current?.focus());}}>Try another line</button>
        </> : <>
          <h2>{mode === "solo" ? "What do you say next?" : "Which line would your team use?"}</h2>
          {mode === "huddle" && <p>Read the scene aloud. Take a show of hands, select the room’s pick, then reveal the buyer’s reply.</p>}
          <div className={s.choices}>{episode.choices.map((c,i) =>
            <button key={c.line} ref={i === 0 ? firstChoice : undefined} aria-pressed={mode === "huddle" ? selected === i : undefined} onClick={() => {setSelected(i); if(mode === "solo") reveal();}}>
              <span aria-hidden="true">{String.fromCharCode(65 + i)}</span>{c.line}
            </button>)}</div>
          {mode === "huddle" && <button className={s.primary} disabled={selected === null} onClick={reveal}>Reveal the buyer’s reply</button>}
        </>}
      </div>
    </div>
    <div className={s.share}><button onClick={share}>Share this episode</button>
      <Link href="/check-florida-real-estate-license-expiration">Free Florida license check →</Link>
    </div>
    {showLink && <label className={s.shareField}><span role="status">{copied ? "Episode link copied" : "Copy this episode link"}</span>
      <input readOnly value={link} onFocus={e => e.target.select()}/></label>}
  </>;
}
