"use client";

import { useState } from "react";
import styles from "./CountyLicenseChallenge.module.css";

export type CountyCounts = Record<string, { brokers: number; associates: number }>;

export function CountyLicenseChallenge({ counts, asOf }: { counts: CountyCounts; asOf: string }) {
  const counties = Object.keys(counts).sort();
  const [county, setCounty] = useState(counts.Brevard ? "Brevard" : counties[0]);
  const [guess, setGuess] = useState("");
  const [revealed, setRevealed] = useState(false);
  const { brokers, associates } = counts[county];
  const total = brokers + associates;
  const distance = Math.abs(total - Number(guess));
  const format = (value: number) => value.toLocaleString("en-US");

  return (
    <section className={styles.card} id="county-challenge" aria-labelledby="county-challenge-heading">
      <p className="eyebrow">Florida county challenge</p>
      <h2 id="county-challenge-heading">How many active real estate licenses are in your county?</h2>
      <p>Pick a county and take a guess at your next team meeting.</p>
      <form className={styles.controls} onSubmit={(event) => { event.preventDefault(); setRevealed(true); }}>
        <label>County
          <select value={county} onChange={(event) => {
            setCounty(event.target.value);
            setGuess("");
            setRevealed(false);
          }}>
            {counties.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
        <label>Your guess (optional)
          <input type="number" min="0" step="1" inputMode="numeric" value={guess}
            onChange={(event) => { setGuess(event.target.value); setRevealed(false); }} />
        </label>
        <button type="submit">Reveal the count</button>
      </form>
      <div aria-live="polite" aria-atomic="true">
        {revealed && <div className={styles.result}>
          <strong>{format(total)}</strong> active license records in {county} County
          <p>{format(associates)} sales associate licenses · {format(brokers)} broker and broker associate licenses</p>
          {guess !== "" && <p>{distance === 0 ? "Right on the money!" : `Your guess was ${format(distance)} ${Number(guess) < total ? "below" : "above"} the count.`}</p>}
        </div>}
      </div>
      <p className={styles.source}>Snapshot dated {asOf}. Counts use the county listed on each current, active license in the checker’s latest <a href="https://www2.myfloridalicense.com/real-estate-commission/public-records/">Florida DBPR data</a>. A license holder may work in another county.</p>
    </section>
  );
}
