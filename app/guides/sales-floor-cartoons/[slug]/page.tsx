import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ceShopPartner } from "@/lib/ce-shop-partner";
import Challenge from "./Challenge";
import posts from "../posts.json";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

async function getPost(params: Props["params"]) {
  const { slug } = await params;
  return posts.find((post) => post.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost(params);
  return {
    title: post.title,
    description: post.paragraphs[0],
    openGraph: { type: "article", title: post.title, images: [{ url: post.image, alt: post.alt }] },
  };
}

export default async function Cartoon({ params }: Props) {
  const post = await getPost(params);
  return (
    <article style={{ maxWidth: 820, margin: "auto", padding: "clamp(20px, 5vw, 48px)" }}>
      <Link href="/guides">Florida real estate guides</Link>
      <p className="eyebrow" style={{ marginTop: "2rem" }}>{post.challenge ? "Greyson’s Friday Real Estate Challenge" : "Sales floor cartoons"}</p>
      <h1>{post.title}</h1>
      <time dateTime={post.date}>{new Date(post.date).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" })}</time>
      {post.challenge ? (
        <Challenge key={post.slug} post={post} challenge={post.challenge} />
      ) : (
        <>
          <Image src={post.image} alt={post.alt} width={1200} height={1200} sizes="(max-width: 820px) 90vw, 724px" style={{ width: "100%", height: "auto", marginTop: "1rem" }} />
          {post.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </>
      )}
      {post.showEnrollmentLink && (
        <p>
          <a href={ceShopPartner.coBrandedBaseUrl} rel="sponsored">Browse courses at Greyson.TheCEShop.com</a>.
          {" "}Greyson Institute may earn a commission on enrollments through this link.
        </p>
      )}
    </article>
  );
}
