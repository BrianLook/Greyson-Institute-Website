import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Real Estate Education by State",
  description:
    "Start with Greyson Institute's established Florida real estate education guides. Explore our plans to add carefully verified education paths for more states.",
};

const upcomingStates = [
  {
    name: "Texas",
    text: "State-specific education and enrollment options are being reviewed.",
  },
  {
    name: "Georgia",
    text: "State-specific education and enrollment options are being reviewed.",
  },
  {
    name: "California",
    text: "State-specific education and enrollment options are being reviewed.",
  },
];

export default function StatesPage() {
  return (
    <section className="page-hero" style={{ paddingBottom: "100px" }}>
      <div className="container" style={{ maxWidth: "1080px", minWidth: 0 }}>
        <p className="eyebrow">REAL ESTATE EDUCATION BY STATE</p>
        <h1 style={{ maxWidth: "950px", overflowWrap: "anywhere" }}>
          Your real estate education path starts with your state.
        </h1>
        <p className="page-lead" style={{ maxWidth: "830px" }}>
          Licensing and continuing education requirements vary from state to
          state. Greyson Institute is starting with in-depth Florida guidance
          and carefully reviewing expansion into other states.
        </p>

        <article
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "24px",
            alignItems: "center",
            background: "#1f2d30",
            color: "#f5f0e7",
            padding: "clamp(26px, 5vw, 48px)",
            marginTop: "32px",
            marginBottom: "54px",
          }}
        >
          <div>
            <p className="eyebrow eyebrow--light">CURRENTLY AVAILABLE</p>
            <h2 style={{ color: "#f5f0e7", marginBottom: "12px" }}>
              Florida
            </h2>
            <p style={{ color: "rgba(245, 240, 231, 0.86)", margin: 0 }}>
              Explore first-time licensing, post-license education,
              continuing education, broker education, exam preparation,
              and license reactivation guidance.
            </p>
          </div>
          <div style={{ display: "grid", gap: "12px" }}>
            <Link
              href="/courses#choose-your-course"
              style={{
                minHeight: "52px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#f5f0e7",
                color: "#111717",
                padding: "14px 18px",
                fontWeight: 700,
                textAlign: "center",
              }}
            >
              Explore Florida Course Options →
            </Link>
            <Link
              href="/find-my-path"
              style={{
                minHeight: "48px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "12px 16px",
                border: "1px solid rgba(245, 240, 231, 0.7)",
                fontWeight: 650,
                textAlign: "center",
              }}
            >
              Find My Florida Education Path →
            </Link>
          </div>
        </article>

        <p className="eyebrow">NATIONAL EXPANSION</p>
        <h2 style={{ maxWidth: "820px" }}>
          More states are under review.
        </h2>
        <p style={{ maxWidth: "830px", color: "#4d4b46" }}>
          We're preparing state-specific guides and verifying course
          availability, applicable approvals, and partner enrollment links
          before making additional states available through Greyson.
          These states are previews, not active enrollment offerings.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))",
            gap: "14px",
            marginTop: "26px",
            marginBottom: "54px",
          }}
        >
          {upcomingStates.map((state) => (
            <article
              key={state.name}
              style={{
                padding: "24px",
                background: "#faf7f1",
                border: "1px solid rgba(17, 23, 23, 0.18)",
              }}
            >
              <p className="eyebrow" style={{ marginBottom: "12px" }}>
                UNDER REVIEW
              </p>
              <h3 style={{ marginBottom: "10px" }}>{state.name}</h3>
              <p style={{ color: "#5e5d58", fontSize: "0.93rem", margin: 0 }}>
                {state.text}
              </p>
            </article>
          ))}
        </div>

        <div
          style={{
            background: "#eee6d9",
            border: "1px solid rgba(17,23,23,.13)",
            padding: "clamp(24px, 4vw, 40px)",
          }}
        >
          <h2 style={{ fontSize: "clamp(1.85rem, 3vw, 2.6rem)" }}>
            Need education in another state?
          </h2>
          <p style={{ color: "#4d4b46", maxWidth: "750px" }}>
            Tell us your state and the type of education you're looking for.
            We can review your question, but we won't recommend an
            unverified course or imply that a state's program is already
            available through Greyson.
          </p>
          <Link className="button" href="/contact">
            Contact Greyson Institute →
          </Link>
        </div>
        <p
          style={{
            color: "#6e6b65",
            fontSize: "0.85rem",
            lineHeight: 1.75,
            marginTop: "24px",
          }}
        >
          Greyson provides general education guidance and referrals, not
          state licensing determinations. Confirm requirements with the
          appropriate state licensing authority before enrolling. Courses
          offered through our partner links are provided and billed by
          The CE Shop. Greyson may earn a commission from eligible purchases.
        </p>
      </div>
    </section>
  );
}
