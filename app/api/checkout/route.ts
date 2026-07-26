import { NextResponse } from "next/server";
import Stripe from "stripe";

type CheckoutLine = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

export async function POST(request: Request) {
  const secret = process.env.STRIPE_SECRET_KEY;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  if (!secret) {
    return NextResponse.json(
      { error: "Stripe is not configured yet. Add STRIPE_SECRET_KEY to activate checkout." },
      { status: 503 }
    );
  }

  const body = await request.json() as {
    lines?: CheckoutLine[];
    fulfilment?: "pickup" | "delivery";
    email?: string;
  };

  if (!body.lines?.length || !body.email) {
    return NextResponse.json({ error: "Cart and email are required." }, { status: 400 });
  }

  const stripe = new Stripe(secret);
  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = body.lines.map((line) => ({
    quantity: Math.max(1, Math.floor(line.quantity)),
    price_data: {
      currency: "cad",
      unit_amount: Math.round(line.price * 100),
      product_data: { name: line.name }
    }
  }));

  if (body.fulfilment === "delivery") {
    const deliveryFee = Number(process.env.NEXT_PUBLIC_DELIVERY_FEE_CAD || "7.50");
    lineItems.push({
      quantity: 1,
      price_data: {
        currency: "cad",
        unit_amount: Math.round(deliveryFee * 100),
        product_data: { name: "Regina delivery" }
      }
    });
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: body.email,
    line_items: lineItems,
    success_url: `${siteUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl}/checkout`,
    metadata: { fulfilment: body.fulfilment || "pickup" }
  });

  return NextResponse.json({ url: session.url });
}
