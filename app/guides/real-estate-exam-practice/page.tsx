import type { Metadata } from "next";
import Link from "next/link";
import Practice from "./Practice";
import "./practice.css";

export const metadata: Metadata = {
  title: "Real estate exam practice games",
  description:
    "Learn HOA proration, comparable sales, and counteroffers through illustrated, step-by-step practice games.",
  alternates: { canonical: "/guides/real-estate-exam-practice" },
  openGraph: {
    title: "Wait, didn’t the seller already pay? | Greyson Institute",
    description: "Try a real estate closing one calendar day at a time.",
    images: ["/exam-practice/hoa.webp"],
  },
};

export default function ExamPracticePage() {
  return (
    <section className="exam-guide">
      <div className="practice-heading">
        <Link href="/guides">← Guides</Link>
        <h1>Real estate exam practice</h1>
      </div>
      <Practice />
      <noscript>Turn on JavaScript to play the practice scenes.</noscript>
    </section>
  );
}
