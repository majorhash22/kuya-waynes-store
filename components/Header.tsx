"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Brand } from "./Brand";
import { CartIcon, CloseIcon, MenuIcon, PhoneIcon } from "./Icons";
import { useCart } from "./CartProvider";

const links = [
  ["/", "Home"],
  ["/shop", "Shop"],
  ["/whats-new", "What's New"],
  ["/services", "Services"],
  ["/locations", "Locations"],
  ["/about", "About"]
];

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const cart = useCart();

  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand />
        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className={pathname === href ? "active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Link>
          ))}
          <a className="nav-call mobile-only" href="tel:+13063523351">
            <PhoneIcon /> Call the store
          </a>
        </nav>
        <div className="header-actions">
          <a className="button button-gold header-call" href="tel:+13063523351">
            <PhoneIcon size={18} /> Call the store
          </a>
          <button className="cart-button" onClick={() => cart.setOpen(true)} aria-label={`Open cart with ${cart.count} items`}>
            <CartIcon />
            <span>{cart.count}</span>
          </button>
          <button className="menu-button" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle menu">
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}
