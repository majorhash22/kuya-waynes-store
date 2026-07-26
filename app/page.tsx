import Image from "next/image";
import Link from "next/link";
import { ArrivalsFeed } from "@/components/ArrivalsFeed";
import { AtlasImage } from "@/components/AtlasImage";
import { ArrowIcon, HeartIcon, PhoneIcon, PinIcon } from "@/components/Icons";
import { services } from "@/data/store";

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="hero-copy">
          <h1>A little taste of home, right here in Regina.<HeartIcon className="headline-heart" size={42} /></h1>
          <p className="hero-lead">Filipino groceries, fresh produce, bakery favourites, and community services, all under one roof.</p>
          <div className="hero-actions">
            <Link className="button button-red" href="/shop">Shop groceries <ArrowIcon /></Link>
            <a className="button button-outline" href="https://maps.google.com/?q=834+Albert+Street+Regina+SK" target="_blank" rel="noreferrer">
              <PinIcon /> Get directions
            </a>
          </div>
          <div className="hero-proof">
            <p><strong>96% recommend</strong><span>from 41 Facebook reviews</span></p>
            <p><strong>Since 2013</strong><span>serving Regina&apos;s community</span></p>
          </div>
        </div>
        <div className="hero-media">
          <Image src="/images/hero-market.png" alt="A colourful display of Filipino produce and bakery favourites" fill priority loading="eager" sizes="(max-width: 800px) 100vw, 58vw" />
          <div className="hours-card">
            <p className="utility-label">Plan your visit</p>
            <strong>834 Albert Street</strong>
            <span>Hours need client confirmation before launch.</span>
          </div>
        </div>
      </section>

      <section className="section arrivals-section" data-reveal>
        <div className="section-heading row-heading">
          <div>
            <p className="section-mark"><HeartIcon size={18} /> Fresh at Kuya Wayne&apos;s</p>
            <h2>What&apos;s new in store</h2>
          </div>
          <p>Short, useful updates for fresh arrivals, bakery drops, seasonal finds, and customer favourites.</p>
        </div>
        <ArrivalsFeed limit={4} />
      </section>

      <section className="produce-story">
        <div className="produce-image" data-reveal>
          <Image src="/images/hero-market.png" alt="Mangoes, rambutan, mangosteen and jackfruit at the store" fill sizes="(max-width: 800px) 100vw, 55vw" />
        </div>
        <div className="produce-copy" data-reveal>
          <p className="section-mark">The produce people come back for</p>
          <h2>Mangoes first. Then everything else.</h2>
          <p>Customers know Kuya Wayne&apos;s for fresh mangoes and hard-to-find produce like mangosteen, rambutan, and jackfruit. Add fresh seafood, specialty meat cuts, and bakery favourites, and the weekly grocery run feels a lot more like home.</p>
          <Link href="/shop" className="text-link">Explore the shop <ArrowIcon /></Link>
        </div>
      </section>

      <section className="services-home section">
        <div className="section-heading row-heading">
          <div>
            <p className="section-mark">One stop, many errands</p>
            <h2>More than groceries</h2>
          </div>
          <p>Send a box home, transfer money, get help with tax filing, or plan your next trip.</p>
        </div>
        <div className="service-list">
          {services.map((service, index) => (
            <article className="service-row" key={service.id} data-reveal>
              <span className="service-number">0{index + 1}</span>
              <AtlasImage type="service" position={service.atlasPosition} label={service.title} />
              <div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
              <Link href={service.href} className="circle-link" aria-label={service.cta}><ArrowIcon /></Link>
            </article>
          ))}
        </div>
        <Link href="/services" className="button button-navy">See all services <ArrowIcon /></Link>
      </section>

      <section className="home-contact-band">
        <div>
          <p className="section-mark">Come by and say hello</p>
          <h2>Your neighbourhood sari sari store.</h2>
        </div>
        <div className="contact-band-details">
          <p><PinIcon /> 834 Albert Street, Regina, SK S4R 2P5</p>
          <a href="tel:+13063523351"><PhoneIcon /> (306) 352-3351</a>
        </div>
        <a className="button button-gold" href="https://maps.google.com/?q=834+Albert+Street+Regina+SK" target="_blank" rel="noreferrer">Get directions</a>
      </section>
    </>
  );
}
