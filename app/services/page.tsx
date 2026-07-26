import type { Metadata } from "next";
import Link from "next/link";
import { AtlasImage } from "@/components/AtlasImage";
import { ArrowIcon } from "@/components/Icons";
import { services } from "@/data/store";

export const metadata: Metadata = {
  title: "Community Services",
  description: "Balikbayan box shipping, money transfer, bill payment, tax filing help, and travel services in Regina."
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero services-hero">
        <h1>More than groceries. <span>Your community stop.</span></h1>
        <p>Send a box home, transfer money, get help with tax filing, or plan your next trip.</p>
      </section>
      <section className="services-page-list">
        {services.map((service, index) => (
          <article className="service-feature" key={service.id} data-reveal>
            <AtlasImage type="service" position={service.atlasPosition} label={service.title} />
            <div className="service-feature-copy">
              <p className="utility-label">0{index + 1}</p>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
              {service.id === "cargo" ? <p className="service-detail">Partnered with Forex Cargo, including free pickup in Regina.</p> : null}
              {service.id === "money" ? <p className="service-detail">Quick Collect, bank account transfer, and mobile money transfer are among the services listed.</p> : null}
              <Link href={service.href} className="text-link">{service.cta} <ArrowIcon /></Link>
            </div>
          </article>
        ))}
      </section>
      <section className="service-visit-band">
        <h2>Not sure what to bring?</h2>
        <p>Call the store before your visit and the team can help you prepare.</p>
        <a className="button button-gold" href="tel:+13063523351">(306) 352-3351</a>
      </section>
    </>
  );
}
