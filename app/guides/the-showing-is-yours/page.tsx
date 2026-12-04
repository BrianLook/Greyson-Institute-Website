import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { episodes, easternDate, labelDate, offsetDate } from "./episodes";
import Game from "./Game";
import s from "./showing.module.css";

export const dynamic = "force-dynamic";
const path = "/guides/the-showing-is-yours";
export const metadata: Metadata = {
  title: "The Showing Is Yours",
  description: "Step into an illustrated Florida real estate showing. Pick your next line and hear the buyer’s reply, on your own or in a sales huddle.",
  alternates: { canonical: path },
  openGraph: {title: "The Showing Is Yours | Greyson Institute", description: "What would you say next? Play a one-minute showing.", images: ["/showings/opening-0.webp"]}
};

export default async function Showing({searchParams}:{searchParams: Promise<{episode?: string}>}) {
  const today = easternDate(new Date());
  const available = episodes.filter(e => e.opens <= today);
  const {episode} = await searchParams;
  const current = episode ? available.find(e => e.slug === episode) : available[available.length - 1];
  if (!current) notFound();
  const next = episodes.find(e => e.opens > today);
  const wednesday = offsetDate(current.monday, 2);
  const friday = offsetDate(current.monday, 4);
  return <main className={s.main}>
    <Link className={s.back} href="/guides">← Greyson Guides</Link>
    <header className={s.header}><p className={s.eyebrow}>The Showing Is Yours</p>
      <h1>{current.title}</h1><p className={s.scene}>{current.scene}</p></header>
    <Game key={current.slug} episode={current}/>
    <section className={s.follow}><h2>This week’s huddle</h2>
      <p><strong>Broker’s question · {labelDate(wednesday)}</strong><br/>{today >= wednesday ? current.coach : "Come back Wednesday for the question to put to your team."}</p>
      <p><strong>Friday debrief · {labelDate(friday)}</strong><br/>{today >= friday ? current.debrief : "The instructor’s take opens Friday."}</p>
      {next && <p>Next showing opens <strong>{labelDate(next.opens)}</strong>.</p>}
      {available.length > 1 && <nav aria-label="Available episodes"><h3>Play another showing</h3>{available.filter(e => e.slug !== current.slug).map(e => <p key={e.slug}><Link href={path + "?episode=" + e.slug}>{e.title} →</Link></p>)}</nav>}
    </section>
  </main>;
}
