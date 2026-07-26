"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";
import { CloseIcon, MinusIcon, PlusIcon } from "./Icons";

export function CartDrawer() {
  const cart = useCart();

  return (
    <>
      <button
        className={`cart-backdrop ${cart.open ? "is-open" : ""}`}
        onClick={() => cart.setOpen(false)}
        aria-label="Close cart"
        tabIndex={cart.open ? 0 : -1}
      />
      <aside className={`cart-drawer ${cart.open ? "is-open" : ""}`} aria-hidden={!cart.open}>
        <div className="cart-head">
          <div>
            <p className="utility-label">Your basket</p>
            <h2>{cart.count} {cart.count === 1 ? "item" : "items"}</h2>
          </div>
          <button className="icon-button" onClick={() => cart.setOpen(false)} aria-label="Close cart">
            <CloseIcon />
          </button>
        </div>
        <div className="cart-lines">
          {cart.lines.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-heart">♡</div>
              <h3>Your basket is ready for favourites.</h3>
              <p>Browse the reference catalog and add a few items.</p>
              <Link href="/shop" className="text-link" onClick={() => cart.setOpen(false)}>Go to the shop</Link>
            </div>
          ) : (
            cart.lines.map((line) => (
              <div className="cart-line" key={line.id}>
                <div>
                  <h3>{line.name}</h3>
                  <p>${line.price.toFixed(2)} CAD</p>
                </div>
                <div className="quantity-control">
                  <button onClick={() => cart.decrement(line.id)} aria-label={`Decrease ${line.name}`}>
                    <MinusIcon />
                  </button>
                  <span>{line.quantity}</span>
                  <button onClick={() => cart.add(line)} aria-label={`Increase ${line.name}`}>
                    <PlusIcon />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
        {cart.lines.length > 0 ? (
          <div className="cart-foot">
            <div className="cart-total"><span>Subtotal</span><strong>${cart.total.toFixed(2)} CAD</strong></div>
            <p>Reference pricing only. Inventory and pricing require a client review before launch.</p>
            <Link href="/checkout" className="button button-red button-full" onClick={() => cart.setOpen(false)}>
              Continue to checkout
            </Link>
          </div>
        ) : null}
      </aside>
    </>
  );
}
