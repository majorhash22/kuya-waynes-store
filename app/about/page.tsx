import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowIcon, HeartIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "About",
  description: "The story of Kuya Wayne's Sari Sari Store, serving Regina since 2013."
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero about-hero">
        <h1>A store built around home.</h1>
        <p>Since 2013, Kuya Wayne&apos;s has helped Filipino families in Regina find familiar groceries and get everyday errands done in one welcoming place.</p>
      </section>
      <section className="about-story">
        <div className="about-image">
          <Image src="/images/hero-market.png" alt="Produce and Filipino groceries inside the store" fill loading="eager" sizes="(max-width: 800px) 100vw, 50vw" />
        </div>
        <div className="about-copy">
          <p className="section-mark">Here since 2013</p>
          <h2>More selection. More connection.</h2>
          <p>Kuya Wayne&apos;s grew around a simple idea: make the foods people miss easier to find, then keep listening to what the community needs next.</p>
          <p>That means mangoes, specialty produce, fresh seafood, less common meat cuts, pandesal, ube Spanish bread, Goldilocks favourites, snacks, pantry staples, and practical services under the same roof.</p>
        </div>
      </section>
      <section className="milestone-band">
        <HeartIcon size={38} />
        <blockquote>CBC News reported in May 2015 that Kuya Wayne&apos;s had grown into the largest Filipino grocery store in Western Canada within its first year.</blockquote>
        <p>A past milestone that still reflects the ambition behind the store.</p>
      </section>
      <section className="brand-story section">
        <div>
          <p className="section-mark">The sign people know</p>
          <h2>Red letters. A glowing heart. A warm welcome.</h2>
        </div>
        <p>The familiar Kuya Wayne&apos;s sign uses red 3D-style neon lettering and a heart. This digital identity carries that same mark forward with deep navy, signage red, and mango gold.</p>
        <Link className="text-link" href="/contact">Get in touch <ArrowIcon /></Link>
      </section>
    </>
  );
}
