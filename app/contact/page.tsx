import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PhoneIcon, PinIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Kuya Wayne's for delivery, party orders, cargo shipping, tax help, travel, and general questions."
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero contact-hero">
        <h1>What can we help you with?</h1>
        <p>Ask about groceries, delivery, lechon or party orders, balikbayan boxes, tax help, or travel.</p>
      </section>
      <section className="contact-layout">
        <div className="contact-details">
          <p className="section-mark">Talk to the store</p>
          <h2>We&apos;re happy to help.</h2>
          <a href="tel:+13063523351"><PhoneIcon /> (306) 352-3351</a>
          <a href="mailto:kuyawaynestore@yahoo.com">kuyawaynestore@yahoo.com</a>
          <p><PinIcon /> 834 Albert Street<br />Regina, SK S4R 2P5</p>
          <div className="verification-box">
            <strong>Before you publish</strong>
            <p>Connect this form to an email provider or Supabase Edge Function, then verify all contact and hours details with the client.</p>
          </div>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
