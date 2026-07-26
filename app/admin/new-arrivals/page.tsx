import type { Metadata } from "next";
import Link from "next/link";
import { OwnerArrivalForm } from "@/components/OwnerArrivalForm";

export const metadata: Metadata = {
  title: "New Arrival Editor",
  robots: { index: false, follow: false }
};

export default function NewArrivalAdminPage() {
  return (
    <section className="admin-layout">
      <div className="admin-intro">
        <p className="section-mark">Owner preview</p>
        <h1>Share what just arrived.</h1>
        <p>This local form mirrors the low-effort Facebook update style the store already uses. Entries are saved only in this browser until Supabase authentication is connected.</p>
        <Link href="/whats-new" className="text-link">View What&apos;s New</Link>
      </div>
      <OwnerArrivalForm />
    </section>
  );
}
