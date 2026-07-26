import type { Metadata } from "next";
import { PhoneIcon, PinIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Locations and Hours",
  description: "Find Kuya Wayne's in Regina and view the Weyburn location details pending confirmation."
};

const reginaMap = "https://www.google.com/maps?q=834%20Albert%20Street%20Regina%20SK&output=embed";
const weyburnMap = "https://www.google.com/maps?q=207%203rd%20Street%20South%20Weyburn%20SK&output=embed";

export default function LocationsPage() {
  return (
    <>
      <section className="page-hero location-hero">
        <h1>Find your way to Kuya Wayne&apos;s.</h1>
        <p>Visit the Regina store for groceries, fresh favourites, and community services.</p>
      </section>
      <section className="location-primary">
        <div className="location-copy">
          <p className="section-mark">Primary location</p>
          <h2>Regina</h2>
          <p className="address"><PinIcon /> 834 Albert Street<br />Regina, SK S4R 2P5</p>
          <a href="tel:+13063523351"><PhoneIcon /> (306) 352-3351</a>
          <div className="verification-box">
            <strong>Hours need confirmation</strong>
            <p>Sources most consistently report daily 9:00 AM to 9:00 PM, but Sunday listings vary. Confirm directly with the store before launch.</p>
          </div>
          <a className="button button-red" href="https://maps.google.com/?q=834+Albert+Street+Regina+SK" target="_blank" rel="noreferrer">Open directions</a>
        </div>
        <iframe className="map-frame" title="Map of Kuya Wayne's Regina location" src={reginaMap} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>
      <section className="location-secondary">
        <div>
          <p className="section-mark">Status to confirm</p>
          <h2>Weyburn</h2>
          <p className="address"><PinIcon /> 207 3rd Street South<br />Weyburn, SK</p>
          <a href="tel:+13068420873"><PhoneIcon /> 306-842-0873</a>
          <p className="muted">The Weyburn location is listed as active with its own Facebook page. Confirm its current operating status and hours before publishing.</p>
        </div>
        <iframe className="map-frame map-muted" title="Map of the listed Kuya Wayne's Weyburn location" src={weyburnMap} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>
    </>
  );
}
