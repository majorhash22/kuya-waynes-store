import Link from "next/link";
import { Brand } from "./Brand";
import { PhoneIcon, PinIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Brand inverted />
          <p>Filipino groceries, fresh favourites, and community services in Regina since 2013.</p>
        </div>
        <div>
          <p className="footer-label">Visit</p>
          <p><PinIcon size={18} /> 834 Albert Street<br />Regina, SK S4R 2P5</p>
          <a href="tel:+13063523351"><PhoneIcon size={18} /> (306) 352-3351</a>
        </div>
        <div>
          <p className="footer-label">Explore</p>
          <Link href="/shop">Shop</Link>
          <Link href="/whats-new">What&apos;s New</Link>
          <Link href="/services">Services</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <p className="footer-label">Before launch</p>
          <p>Confirm hours, delivery fee, Weyburn status, and current inventory directly with the store.</p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Kuya Wayne&apos;s Sari Sari Store</span>
        <span>Built with care for the community.</span>
      </div>
    </footer>
  );
}
