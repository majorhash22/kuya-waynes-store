import type { Metadata } from "next";
import { CheckoutForm } from "@/components/CheckoutForm";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false, follow: false }
};

export default function CheckoutPage() {
  return (
    <section className="checkout-layout">
      <div className="checkout-intro">
        <p className="section-mark">Secure checkout</p>
        <h1>How would you like your groceries?</h1>
        <p>Choose pickup or Regina delivery. Stripe checkout activates when the environment keys are configured.</p>
        <div className="verification-box">
          <strong>Setup mode</strong>
          <p>Products and prices are reference data. Confirm inventory, pricing, delivery fee, tax handling, and refund policy before accepting live orders.</p>
        </div>
      </div>
      <CheckoutForm />
    </section>
  );
}
