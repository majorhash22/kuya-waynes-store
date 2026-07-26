import Link from "next/link";
import { HeartIcon } from "./Icons";

export function Brand({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link href="/" className={`brand ${inverted ? "brand-inverted" : ""}`} aria-label="Kuya Wayne's home">
      <span className="brand-script">Kuya Wayne&apos;s</span>
      <HeartIcon size={23} />
      <span className="brand-sub">Sari Sari Store</span>
    </Link>
  );
}
