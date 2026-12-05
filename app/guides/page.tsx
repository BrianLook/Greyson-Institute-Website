import type { Metadata } from "next";
import cartoons from "./sales-floor-cartoons/posts.json";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Florida Real Estate Guides",
  description:
    "Explore Greyson Institute's Florida real estate licensing and education guides, from getting licensed and preparing for the state exam through post-license, continuing education, broker advancement, and instructor education.",
};

const baseUrl = "https://greysoninstitute.com";

const guides = [
  {
    number: "01",
    stage: "GETTING LICENSED",
    title: "How to Get a Florida Real Estate License",
    description:
      "Start here for the full Florida sales associate licensing process, including eligibility, pre-licensing education, fingerprints, the state exam, and license activation.",
    href: "/how-to-get-a-florida-real-estate-license",
  },
  {
    number: "02",
    stage: "FINGERPRINTING",
    title: "Where to Get Fingerprinted for a Florida Real Estate License",
    description:
      "Find FDLE-registered LiveScan fingerprinting providers, learn the correct real estate ORI FL920010Z, what to bring, and how DBPR receives your results.",
    href: "/florida-real-estate-fingerprinting",
  },
  {
    number: "03",
    stage: "PLANNING",
    title: "How Much Does a Florida Real Estate License Cost?",
    description:
      "Understand the application, fingerprinting, education, examination, and other costs you should plan for during the licensing process.",
    href: "/how-much-does-a-florida-real-estate-license-cost",
  },
  {
    number: "04",
    stage: "PLANNING",
    title: "How Long Does It Take to Get a Florida Real Estate License?",
    description:
      "See the major stages that affect your timeline, from the required course and DBPR process through exam scheduling and license activation.",
    href: "/how-long-does-it-take-to-get-a-florida-real-estate-license",
  },
  {
    number: "05",
    stage: "PRE-LICENSING",
    title: "Florida 63-Hour Real Estate Pre-Licensing Course",
    description:
      "Learn what Florida's required sales associate pre-licensing course covers, how the 63 hours are structured, and what comes after completion.",
    href: "/florida-63-hour-real-estate-pre-licensing-course",
  },
  {
    number: "06",
    stage: "STATE EXAM",
    title: "Florida Real Estate Exam: What to Expect and How to Prepare",
    description:
      "Review the current exam format, passing score, major content areas, test-day requirements, and practical ways to prepare.",
    href: "/florida-real-estate-exam",
  },
  {
    number: "07",
    stage: "AFTER THE EXAM",
    title: "What Happens After You Pass the Florida Real Estate Exam?",
    description:
      "Understand license issuance, inactive status, choosing a broker, activating your license, and the education requirement that follows.",
    href: "/what-happens-after-you-pass-the-florida-real-estate-exam",
  },
  {
    number: "08",
    stage: "FIRST RENEWAL",
    title: "Florida 45-Hour Post-License Requirements",
    description:
      "Learn who must complete Florida sales associate post-license education, when it is due, and what happens if the requirement is missed.",
    href: "/florida-45-hour-post-license-requirements",
  },
  {
    number: "09",
    stage: "ONGOING RENEWALS",
    title: "Florida 14-Hour Real Estate Continuing Education Requirements",
    description:
      "Understand Florida's ongoing continuing-education requirement, including Core Law, Ethics and Business Practices, and specialty education.",
    href: "/florida-14-hour-real-estate-continuing-education",
  },
  {
    number: "10",
    stage: "TIMESHARE & VACATION OWNERSHIP",
    title: "Florida Timeshare Sales Continuing Education",
    description:
      "For licensed timeshare and vacation ownership sales professionals: choose the right 14-hour continuing education, 45-hour first-renewal, or broker education path.",
    href: "/florida-timeshare-sales-continuing-education",
  },
  {
    number: "11",
    stage: "REACTIVATION",
    title: "Florida Real Estate License Reactivation: 14 Hours vs. 28 Hours",
    description:
      "Understand how Florida's involuntary-inactive timeline affects reactivation education, why first-renewal cases are different, and when DBPR verification matters.",
    href: "/florida-real-estate-license-reactivation",
  },
  {
    number: "12",
    stage: "INSTRUCTOR RENEWAL",
    title: "Florida Real Estate Instructor Continuing Education Requirements",
    description:
      "Learn the instructor permit renewal requirement, including Core Law, Teaching Techniques, first-renewal exemptions, and inactive instructor rules.",
    href: "/florida-real-estate-instructor-continuing-education",
  },
  {
    number: "13",
    stage: "BROKER FIRST RENEWAL",
    title: "Florida 60-Hour Broker Post-License Requirements",
    description:
      "Learn the 60-hour first-renewal requirement for brokers and broker associates, including exemptions and missed-deadline consequences.",
    href: "/florida-60-hour-broker-post-license-requirements",
  },
  {
    number: "14",
    stage: "CAREER ADVANCEMENT",
    title: "How to Become a Florida Real Estate Broker",
    description:
      "Understand the broker eligibility requirements, qualifying experience, 72-hour broker education, application, fingerprints, exam, and first-renewal path.",
    href: "/how-to-become-florida-real-estate-broker",
  },
  {
    number: "15",
    stage: "INSTRUCTOR PATH",
    title: "How to Become a Florida Real Estate Instructor",
    description:
      "See Florida's instructor-permit qualification routes, application steps, school registration process, and what comes after approval.",
    href: "/how-to-become-florida-real-estate-instructor",
  },
];

const pathSteps = [
  {
    label: "Get licensed",
    href: "/how-to-get-a-florida-real-estate-license",
  },
  {
    label: "Complete pre-licensing",
    href: "/florida-63-hour-real-estate-pre-licensing-course",
  },
  {
    label: "Arrange DBPR fingerprinting",
    href: "/florida-real-estate-fingerprinting",
  },
  {
    label: "Prepare for the state exam",
    href: "/florida-real-estate-exam",
  },
  {
    label: "Activate your license",
    href: "/what-happens-after-you-pass-the-florida-real-estate-exam",
  },
  {
    label: "Complete post-license education",
    href: "/florida-45-hour-post-license-requirements",
  },
  {
    label: "Maintain your license",
    href: "/florida-14-hour-real-estate-continuing-education",
  },
  {
    label: "Reactivate an inactive license",
    href: "/florida-real-estate-license-reactivation",
  },
  {
    label: "Advance to broker",
    href: "/how-to-become-florida-real-estate-broker",
  },
  {
    label: "Explore the instructor path",
    href: "/how-to-become-florida-real-estate-instructor",
  },
];

const guidesCollectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${baseUrl}/guides#webpage`,
  url: `${baseUrl}/guides`,
  name: "Florida Real Estate Guides",
  description:
    "Greyson Institute's Florida real estate licensing and education guide library.",
  isPartOf: {
    "@id": `${baseUrl}/#website`,
  },
  about: {
    "@id": `${baseUrl}/#organization`,
  },
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: guides.length,
    itemListElement: guides.map((guide, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "WebPage",
        "@id": `${baseUrl}${guide.href}`,
        url: `${baseUrl}${guide.href}`,
        name: guide.title,
      },
    })),
  },
};

export default function GuidesPage() {
  return (
    <section
      className="page-hero"
      style={{
        paddingBottom: "100px",
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(guidesCollectionSchema),
        }}
      />

      <style>
        {`
          .guides-path-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 12px;
          }

          .guide-step-card {
            transition:
              transform 0.2s ease,
              background-color 0.2s ease,
              border-color 0.2s ease,
              box-shadow 0.2s ease;
          }

          .guide-card {
            background: transparent;
            transition:
              transform 0.2s ease,
              background-color 0.2s ease,
              box-shadow 0.2s ease;
          }

          .guides-cta {
            min-height: 48px;
            padding: 0 20px;
            border: 1px solid #111717;
            background: transparent;
            color: #111717;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-size: 14px;
            font-weight: 600;
            letter-spacing: 0.04em;
            text-align: center;
            transition:
              transform 0.2s ease,
              background-color 0.2s ease,
              color 0.2s ease,
              box-shadow 0.2s ease;
          }

          @media (hover: hover) and (pointer: fine) {
            .guide-step-card:hover {
              transform: translateY(-4px);
              background: #26383b;
              border-color: #d6bd9c !important;
              box-shadow: 0 16px 36px rgba(0, 0, 0, 0.18);
              position: relative;
              z-index: 2;
            }

            .guide-card:hover {
              transform: translateY(-5px);
              background: #ffffff;
              box-shadow: 0 20px 50px rgba(17, 23, 23, 0.08);
              position: relative;
              z-index: 2;
            }

            .guides-cta:hover {
              background: #111717;
              color: #f5f0e7;
              transform: translateY(-3px);
              box-shadow: 0 12px 28px rgba(17, 23, 23, 0.12);
            }
          }

          @media (max-width: 900px) {
            .guides-path-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }
          }

          @media (max-width: 600px) {
            .guides-path-grid {
              grid-template-columns: 1fr;
            }
          }
        `}
      </style>

      <div
        className="container"
        style={{
          maxWidth: "1120px",
          minWidth: 0,
        }}
      >
        <Breadcrumbs
          items={[
            {
              label: "Home",
              href: "/",
            },
            {
              label: "Guides",
              href: "/guides",
              current: true,
            },
          ]}
        />

        <div
          style={{
            maxWidth: "860px",
            marginBottom: "72px",
          }}
        >
          <p className="eyebrow">GREYSON INSTITUTE LEARNING CENTER</p>

          <h1
            style={{
              overflowWrap: "anywhere",
            }}
          >
            Florida Real Estate Guides
          </h1>

          <p
            className="page-lead"
            style={{
              maxWidth: "800px",
            }}
          >
            Clear, practical guides for every stage of the Florida real estate
            education journey — from getting your first license through exam
            preparation, renewal, broker advancement, and instructor education.
          </p>
          <Link className="text-link" href="/guides/real-estate-exam-practice">Play the real estate exam practice games →</Link>
        </div>

        <div
          style={{
            background: "#1f2d30",
            color: "#f5f0e7",
            padding: "clamp(34px, 6vw, 60px)",
            marginBottom: "86px",
          }}
        >
          <p className="eyebrow eyebrow--light">START HERE</p>

          <h2
            className="light-heading"
            style={{
              maxWidth: "780px",
              marginBottom: "18px",
            }}
          >
            Follow the Florida licensing path from your first course to ongoing
            renewal.
          </h2>

          <p
            style={{
              color: "rgba(245, 240, 231, 0.82)",
              maxWidth: "820px",
              marginBottom: "34px",
            }}
          >
            If you are not sure which guide you need, use this sequence to move
            through the major education and licensing stages in order.
          </p>

          <div className="guides-path-grid">
            {pathSteps.map((step, index) => (
              <Link
                key={step.label}
                href={step.href}
                className="guide-step-card"
                style={{
                  border: "1px solid rgba(245, 240, 231, 0.24)",
                  padding: "22px",
                  color: "#f5f0e7",
                  minHeight: "130px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  textDecoration: "none",
                  minWidth: 0,
                }}
              >
                <span
                  style={{
                    color: "rgba(245, 240, 231, 0.58)",
                    fontSize: "0.68rem",
                    letterSpacing: "0.16em",
                  }}
                >
                  STEP {String(index + 1).padStart(2, "0")}
                </span>

                <strong
                  style={{
                    marginTop: "20px",
                    lineHeight: 1.4,
                  }}
                >
                  {step.label} →
                </strong>
              </Link>
            ))}
          </div>
        </div>

        <div
          style={{
            marginBottom: "88px",
          }}
        >
          <p className="eyebrow">ALL GUIDES</p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 430px), 1fr))",
              borderTop: "1px solid rgba(17, 23, 23, 0.16)",
              borderLeft: "1px solid rgba(17, 23, 23, 0.16)",
            }}
          >
            {guides.map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="guide-card"
                style={{
                  minHeight: "330px",
                  padding: "34px",
                  borderRight: "1px solid rgba(17, 23, 23, 0.16)",
                  borderBottom: "1px solid rgba(17, 23, 23, 0.16)",
                  display: "flex",
                  flexDirection: "column",
                  textDecoration: "none",
                  color: "#111717",
                  minWidth: 0,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "20px",
                    marginBottom: "32px",
                  }}
                >
                  <span
                    style={{
                      color: "#7d5f3a",
                      fontSize: "0.7rem",
                      letterSpacing: "0.16em",
                    }}
                  >
                    {guide.number}
                  </span>

                  <span
                    style={{
                      color: "#6e6b65",
                      fontSize: "0.68rem",
                      letterSpacing: "0.14em",
                      textAlign: "right",
                    }}
                  >
                    {guide.stage}
                  </span>
                </div>

                <h2
                  style={{
                    fontSize: "clamp(1.7rem, 3vw, 2.25rem)",
                    marginBottom: "16px",
                    overflowWrap: "anywhere",
                  }}
                >
                  {guide.title}
                </h2>

                <p
                  style={{
                    color: "#5f5c56",
                    lineHeight: 1.7,
                    marginBottom: 0,
                    maxWidth: "520px",
                  }}
                >
                  {guide.description}
                </p>

                <span
                  style={{
                    marginTop: "auto",
                    paddingTop: "30px",
                    fontSize: "0.82rem",
                    fontWeight: 600,
                  }}
                >
                  Read guide →
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
            gap: "22px",
            marginBottom: "82px",
          }}
        >
          <div
            style={{
              border: "1px solid rgba(17, 23, 23, 0.16)",
              padding: "clamp(28px, 5vw, 42px)",
            }}
          >
            <p className="eyebrow">NEW TO REAL ESTATE?</p>

            <h2
              style={{
                fontSize: "clamp(1.9rem, 3vw, 2.5rem)",
              }}
            >
              Begin with the licensing overview.
            </h2>

            <p
              style={{
                color: "#5f5c56",
              }}
            >
              If you are starting from the beginning, learn the complete
              Florida sales associate licensing process before choosing your
              next step.
            </p>

            <Link
              href="/how-to-get-a-florida-real-estate-license"
              style={{
                textDecoration: "underline",
                textUnderlineOffset: "4px",
                fontWeight: 600,
              }}
            >
              How to Get a Florida Real Estate License →
            </Link>
          </div>

          <div
            style={{
              border: "1px solid rgba(17, 23, 23, 0.16)",
              padding: "clamp(28px, 5vw, 42px)",
            }}
          >
            <p className="eyebrow">ALREADY LICENSED?</p>

            <h2
              style={{
                fontSize: "clamp(1.9rem, 3vw, 2.5rem)",
              }}
            >
              Find your renewal education.
            </h2>

            <p
              style={{
                color: "#5f5c56",
              }}
            >
              Newly licensed sales associates should understand the first
              renewal requirement, while established licensees can review
              ongoing continuing education.
            </p>

            <div
              style={{
                display: "grid",
                gap: "10px",
              }}
            >
              <Link
                href="/florida-45-hour-post-license-requirements"
                style={{
                  textDecoration: "underline",
                  textUnderlineOffset: "4px",
                  fontWeight: 600,
                }}
              >
                45-Hour Post-License Requirements →
              </Link>

              <Link
                href="/florida-14-hour-real-estate-continuing-education"
                style={{
                  textDecoration: "underline",
                  textUnderlineOffset: "4px",
                  fontWeight: 600,
                }}
              >
                14-Hour Continuing Education Requirements →
              </Link>
            </div>
          </div>
        </div>

        <section style={{ margin: "3rem 0" }}>
          <h2>The Showing Is Yours</h2>
          <p>Step into a Florida showing, choose what to say, and hear the buyer’s reply. Play solo or bring it to a sales huddle.</p>
          <Link href="/guides/the-showing-is-yours" style={{textDecoration: "underline"}}>Play this week’s showing →</Link>
        </section>

        <section style={{ margin: "3rem 0" }}>
          <h2>Sales floor cartoons</h2>
          <ul>
            {cartoons.map((post) => (
              <li key={post.slug}><Link href={`/guides/sales-floor-cartoons/${post.slug}`}>{post.title}</Link></li>
            ))}
          </ul>
        </section>

        <div
          style={{
            background: "#eee6d9",
            border: "1px solid rgba(17, 23, 23, 0.14)",
            padding: "clamp(34px, 6vw, 58px)",
            textAlign: "center",
          }}
        >
          <p className="eyebrow">GREYSON INSTITUTE</p>

          <h2
            style={{
              maxWidth: "740px",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            Education for every stage of your real estate journey.
          </h2>

          <p
            style={{
              color: "#4d4b46",
              maxWidth: "720px",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            Explore Greyson Institute&apos;s education paths for pre-licensing,
            exam preparation, post-license education, continuing education,
            broker education, and reactivation.
          </p>

          <div
            className="button-row"
            style={{
              justifyContent: "center",
            }}
          >
            <Link className="guides-cta" href="/courses">
              Explore Courses
            </Link>

            <Link className="guides-cta" href="/contact">
              Ask a Question
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
