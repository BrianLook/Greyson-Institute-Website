"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { analyticsSender } from "@/lib/site-analytics";
import type posts from "../posts.json";
import styles from "./Challenge.module.css";

type Post = (typeof posts)[number];

export default function Challenge({ post, challenge }: {
  post: Post;
  challenge: NonNullable<Post["challenge"]>;
}) {
  const [choice, setChoice] = useState<number | null>(null);
  const solved = choice === challenge.correct;

  function answer(index: number) {
    if (solved) return;
    const send = analyticsSender();
    if (choice === null) send?.("event", "friday_challenge_start", { challenge: post.slug });
    if (index === challenge.correct) {
      send?.("event", "friday_challenge_complete", {
        challenge: post.slug,
        first_try: choice === null ? 1 : 0,
      });
    }
    setChoice(index);
  }

  return (
    <div className={styles.round}>
      <Image src={post.image} alt={post.alt} width={1100} height={1100}
        sizes="(max-width: 760px) 90vw, 360px" priority />
      <div>
        {post.paragraphs.map(text => <p key={text}>{text}</p>)}
        <h2 className={styles.question} id="question">{challenge.question}</h2>
        <div role="group" aria-labelledby="question">
          {challenge.choices.map((label, index) => (
            <button type="button" key={label} onClick={() => answer(index)}
              disabled={solved} aria-pressed={choice === index}>
              {label}
            </button>
          ))}
        </div>
        <div role="status" aria-live="polite" aria-atomic="true">
          {solved ? (
            <div className={styles.win}><strong>YES!</strong>{challenge.explanation}</div>
          ) : choice !== null && (
            <p className={styles.hint}>{challenge.hints[choice]}</p>
          )}
        </div>
        {solved && (
          <>
            <p>{challenge.next}</p>
            <Link className="button" href={{ pathname: "/guides/real-estate-exam-practice", query: { scene: challenge.scene } }}>
              Play the next round →
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
