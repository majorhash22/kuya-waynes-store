"use client";

import { FormEvent, useState } from "react";
import { useCart } from "./CartProvider";

export function CheckoutForm() {
  const cart = useCart();
  const [fulfilment, setFulfilment] = useState<"pickup" | "delivery">("pickup");
  const [message, setMessage] = useState("");
  const configuredDeliveryFee = Number(process.env.NEXT_PUBLIC_DELIVERY_FEE_CAD || "7.50");
  const deliveryFee = fulfilment === "delivery" ? configuredDeliveryFee : 0;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Starting secure checkout...");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        lines: cart.lines.map(({ id, name, price, quantity }) => ({ id, name, price, quantity })),
        fulfilment,
        email: form.get("email")
      })
    });
    const result = await response.json() as { url?: string; error?: string };
    if (result.url) {
      window.location.assign(result.url);
    } else {
      setMessage(result.error || "Checkout could not be started.");
    }
  }

  return (
    <form className="checkout-form" onSubmit={submit}>
      <div className="checkout-section">
        <p className="utility-label">1. Your details</p>
        <label>Email address<input type="email" name="email" required autoComplete="email" /></label>
      </div>
      <div className="checkout-section">
        <p className="utility-label">2. Fulfilment</p>
        <div className="choice-grid">
          <label className={fulfilment === "pickup" ? "selected" : ""}>
            <input type="radio" name="fulfilment" value="pickup" checked={fulfilment === "pickup"} onChange={() => setFulfilment("pickup")} />
            <strong>In-store pickup</strong>
            <span>834 Albert Street, Regina</span>
          </label>
          <label className={fulfilment === "delivery" ? "selected" : ""}>
            <input type="radio" name="fulfilment" value="delivery" checked={fulfilment === "delivery"} onChange={() => setFulfilment("delivery")} />
            <strong>Regina delivery</strong>
            <span>${configuredDeliveryFee.toFixed(2)} reference fee, confirm before launch</span>
          </label>
        </div>
      </div>
      <div className="checkout-total">
        <span>Total</span>
        <strong>${(cart.total + deliveryFee).toFixed(2)} CAD</strong>
      </div>
      <button className="button button-red button-full" disabled={cart.lines.length === 0} type="submit">
        Continue to secure payment
      </button>
      {message ? <p className="setup-message">{message}</p> : null}
    </form>
  );
}
