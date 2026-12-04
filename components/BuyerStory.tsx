"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { analyticsSender } from "@/lib/site-analytics";
import s from "./BuyerStory.module.css";

const chapters = [
  {
    title: "Which desk fits?", line: "I love this house. My desk might disagree. Which one fits between these walls?",
    choices: ["Short desk", "Long desk"], right: 0,
    hint: "Look at the right end of each desk. Which one stops inside the wall?",
    how: "Both desks start at the same edge. The striped tip on the longer one sticks out past the wall.",
    reply: "The short one! Good thing you spotted that before I bribed my brother to move it.",
    note: "Line up the edges to see what fits.", next: "The seller just sent the measurements. Will you double-check them with me?"
  },
  {
    title: "Should I pick it up?", line: "Remember the short desk? The seller says it’s 66 inches wide. My wall is 68 inches. Should I pick it up?",
    choices: ["It’s too wide", "It fits"], right: 1,
    hint: "The desk stops at 66. The wall keeps going to 68. Which one is longer?",
    how: "Picture the desk starting at zero on the tape. Its edge lands on 66. Count two more inches to reach the end of the wall.",
    reply: "Two inches to spare. I’ll tell my brother his moving fee is still one pizza.",
    note: "Compare widths in the same unit. A 66-inch desk fits a 68-inch wall.", next: "There’s one more thing I’d love beside it…"
  },
  {
    title: "Remember the cabinet?", line: "I forgot about my 18-inch filing cabinet. Can it stand beside the 66-inch desk on that same wall?",
    choices: ["Find the cabinet another spot", "Put them side by side here"], right: 0,
    hint: "Yesterday’s desk left only two inches. Compare that gap with the 18-inch cabinet.",
    how: "Start at 66 inches. Add 10 to get 76, then add the last 8 to get 84. That’s the space both pieces need.",
    reply: "Sixteen inches short. Apparently my paperwork needs a bigger office than I do.",
    note: "Side by side means add the widths. The pair needs 84 inches.", next: "I found a smaller desk. The ad gives the width in feet this time."
  },
  {
    title: "Four feet of possibility", line: "This desk is four feet wide. Can I keep my 18-inch cabinet beside it on the 68-inch wall?",
    choices: ["The pair is too wide", "Both pieces fit"], right: 1,
    hint: "One foot is 12 inches. Four feet is 48 inches. Now place the 18-inch cabinet beside it.",
    how: "Four groups of 12 reach 48 inches. Add the cabinet: 48 + 18 = 66 inches. The wall gives you 68.",
    reply: "Two inches left. The desk gets the window, the cabinet gets the paperwork, and you get pizza.",
    note: "Convert feet to inches before adding furniture widths.", next: "Tomorrow we’re seeing another house. Same furniture. You’re in charge of the tape."
  },
  {
    title: "You’re the agent", line: "New house. This wall is 60 inches wide. Can I bring my four-foot desk AND my 18-inch cabinet and put them side by side?",
    choices: ["They’ll need another wall", "They fit here together"], right: 0,
    hint: "Remember the last house? The desk and cabinet together needed 66 inches. This wall ends at 60.",
    how: "Four feet is 48 inches. The cabinet adds 18. Compare the 66-inch pair with the 60-inch wall: six inches stick out.",
    reply: "Six inches short. You just saved me a drive, a furniture return, and another pizza.",
    note: "Check the buyer’s whole setup against the usable wall in each home.", next: ""
  }
];
const progressKey = "greyson-buyer-desk-progress-v1";
const activityKey = "greyson-buyer-desk-analytics-v1";
function progress() {
  try {
    const value = Number(localStorage.getItem(progressKey));
    return Number.isInteger(value) && value >= 0 && value <= chapters.length ? value : 0;
  } catch { return 0; }
}
function recordTap(chapter: number) {
  const send = analyticsSender();
  if (!send) return;
  try {
    const today = new Intl.DateTimeFormat("sv-SE",{timeZone:"America/New_York",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
    const last = localStorage.getItem(activityKey);
    if (last === today) return;
    localStorage.setItem(activityKey,today);
    send("event", last ? "buyer_story_return" : "buyer_story_start", {chapter_number: chapter+1});
  } catch { /* Play continues with optional analytics unavailable. */ }
}
function Furniture({wall,desk,cab=0,scale,blind=false}:{wall:number;desk:number;cab?:number;scale:number;blind?:boolean}) {
  const total=desk+cab;
  return <div className={s.drawing} aria-hidden="true" style={{width:(100*wall/scale)+"%"}}>
    <div className={s.wall}><span>{blind ? "Wall" : wall+"″ wall"}</span></div>
    <div className={s.furniture} style={{width:(100*total/wall)+"%"}}>
      <span className={s.desk} style={{flex:desk}}>{!blind && desk+"″ desk"}</span>
      {cab>0 && <span className={s.cab} style={{flex:cab}}>{cab}″</span>}
      {total>wall && <i className={s.stripe} style={{width:100*(total-wall)/total+"%"}}/>}
    </div>
  </div>;
}
export function BuyerStory() {
  const [completed,setCompleted]=useState(0);
  const [index,setIndex]=useState(0);
  const [ready,setReady]=useState(false);
  const [solved,setSolved]=useState(false);
  const [hint,setHint]=useState(false);
  const [help,setHelp]=useState(false);
  const [flipped,setFlipped]=useState(false);
  const [placed,setPlaced]=useState(false);
  const [notebook,setNotebook]=useState(false);
  const focusRef=useRef<HTMLHeadingElement>(null);
  useEffect(()=>{
    const last=progress();setCompleted(last);setIndex(Math.min(last,4));setSolved(last===5);setReady(true);
  },[]);
  const c=chapters[index];
  function go(n:number){
    setIndex(n);setSolved(false);setHint(false);setHelp(false);setFlipped(false);setPlaced(false);setNotebook(false);
    requestAnimationFrame(()=>focusRef.current?.focus({preventScroll:true}));
  }
  function choose(n:number){
    recordTap(index);
    if(n!==c.right){setHint(true);return;}
    const last=Math.max(progress(),completed,index+1);
    try { localStorage.setItem(progressKey,String(last)); } catch {}
    setCompleted(last);setSolved(true);setHint(false);setHelp(false);
    requestAnimationFrame(()=>focusRef.current?.focus({preventScroll:true}));
  }
  const wall=index===4?60:68;
  const desk=index<3?66:48;
  return <section id="you-be-my-agent" className={s.story} aria-label="You Be My Agent">
    <div className={s.wrap}>
      <div className={s.mast}><strong>You Be My Agent</strong><Link href="/check-florida-real-estate-license-expiration">Free Florida license check</Link></div>
      <div className={s.card}>
        <div className={s.photo}><Image src="/showings/window-office.webp" alt="A buyer with a tape measure and her agent in a sunny home office." width={850} height={567} sizes="(max-width:700px) 100vw, 460px" priority/></div>
        <div className={s.body}>
          <p className={s.kicker}>The Window Office · Chapter {index+1} of 5</p>
          <h2 tabIndex={-1} ref={focusRef}>{solved ? (index===4 ? "You figured out what fits." : "From your buyer") : c.title}</h2>
          <p className={s.line}>“{solved?c.reply:c.line}”</p>
          {!solved ? <>
            {index===3 && <button className={s.ruler} disabled={!ready} onClick={()=>{recordTap(index);setFlipped(!flipped);}}>{flipped?"12 + 12 + 12 + 12 = 48 inches":"Turn over the four one-foot rulers"}<span aria-hidden="true">{[1,2,3,4].map(n=><i key={n}>{flipped?"12 in":"1 ft"}</i>)}</span></button>}
            {index>0 && index<4 && <div className={s.plot}><Furniture wall={wall} desk={desk} cab={(index===2&&placed)||index===3?18:0} scale={88}/></div>}
            {index===2 && !placed && <button className={s.quiet} onClick={()=>{recordTap(index);setPlaced(true);}}>Slide the cabinet beside the desk</button>}
            {index===4 && help && <div className={s.plot}><Furniture wall={wall} desk={desk} cab={18} scale={78}/></div>}
            <div className={index===0?s.pickDesks:s.answers}>{c.choices.map((v,n)=><button key={v} disabled={!ready} onClick={()=>choose(n)} aria-label={index===0?v+(n===0?", ends before the wall edge":", extends past the wall edge"):v}>
              {index===0 && <Furniture wall={68} desk={n===0?66:85} scale={94} blind/>}{v}
            </button>)}</div>
            {hint && <p className={s.tip} role="status">{c.hint}</p>}
            <button className={s.quiet} aria-expanded={help} disabled={!ready} onClick={()=>{recordTap(index);setHelp(!help);}}>{help?"Hide the explanation":"Show me how"}</button>
            {help && <p className={s.tip}>{c.how}</p>}
          </> : <>
            <p>{c.note}</p>
            {c.next && <p className={s.next}>“{c.next}”</p>}
            {index<4 ? <button className={s.primary} onClick={()=>go(index+1)}>Read her next message</button> :
              <Link className={s.primary} href="/how-to-get-a-florida-real-estate-license">Explore becoming a Florida agent</Link>}
          </>}
          {completed>0 && <div className={s.notes}>
            <button className={s.quiet} onClick={()=>{recordTap(index);setNotebook(!notebook);}} aria-expanded={notebook}>Agent Notebook · {completed}/5</button>
            {notebook && <ol>{chapters.slice(0,completed).map((e,n)=><li key={e.title}>{e.note} <button className={s.quiet} onClick={()=>go(n)}>Replay chapter {n+1}</button></li>)}</ol>}
          </div>}
        </div>
      </div>
    </div>
  </section>;
}
