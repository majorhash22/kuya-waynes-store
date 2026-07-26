import type { Metadata } from "next";
import { ProductExplorer } from "@/components/ProductExplorer";

export const metadata: Metadata = {
  title: "Shop Filipino Groceries",
  description: "Browse reference listings across Kuya Wayne's real grocery category structure."
};

export default function ShopPage() {
  return (
    <>
      <section className="page-hero shop-hero">
        <h1>Bring home your favourites.</h1>
        <p>Browse Filipino and Asian pantry staples, fresh finds, frozen favourites, and bakery treats.</p>
      </section>
      <div className="launch-notice">
        <strong>Catalog review required</strong>
        <span>These sample prices come from the existing shop and are not confirmed as current. Complete a real inventory pass before launch.</span>
      </div>
      <section className="section catalog-section">
        <ProductExplorer />
      </section>
      <section className="delivery-band">
        <div>
          <p className="section-mark">Pickup or delivery</p>
          <h2>Make the grocery run work for you.</h2>
        </div>
        <p>Home delivery within Regina has been offered at a flat $7.50 fee. Confirm the current rate and delivery area before publishing checkout.</p>
      </section>
    </>
  );
}
