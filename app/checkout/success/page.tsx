import Link from "next/link";
import { CheckIcon } from "@/components/Icons";

export default function CheckoutSuccessPage() {
  return (
    <section className="success-page">
      <CheckIcon size={52} />
      <h1>Order received.</h1>
      <p>Thank you. Add a Stripe webhook and order confirmation workflow before using this page in production.</p>
      <Link href="/" className="button button-red">Back to home</Link>
    </section>
  );
}
