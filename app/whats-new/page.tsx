import type { Metadata } from "next";
import Link from "next/link";
import { ArrivalsFeed } from "@/components/ArrivalsFeed";
import { ArrowIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "What's New",
  description: "Fresh arrivals, bakery drops, seasonal finds, and new items at Kuya Wayne's."
};

export default function WhatsNewPage() {
  return (
    <>
      <section className="page-hero news-hero">
        <h1>Fresh finds, straight from the store.</h1>
        <p>A simple home for new arrivals, bakery drops, seasonal fruit, and the things customers ask about most.</p>
      </section>
      <section className="section">
        <ArrivalsFeed />
      </section>
      <section className="owner-cta">
        <div>
          <p className="section-mark">For the store team</p>
          <h2>Post an update without touching code.</h2>
        </div>
        <p>The included owner form works as a local preview. Connect it to the included Supabase table for authenticated publishing.</p>
        <Link className="button button-gold" href="/admin/new-arrivals">Open update form <ArrowIcon /></Link>
      </section>
    </>
  );
}
