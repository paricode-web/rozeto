import Image from "next/image";
import { contact } from "@/lib/menu";

export default function Footer() {
  return (
    <footer className="site-footer on-dark">
      <div className="container site-footer__inner">
        <Image src="/brand/logo-full-cream.svg" alt="Roseto Cafe" width={190} height={375} className="site-footer__logo" />
        <p className="t-caption site-footer__meta">
          {contact.address} · {contact.phone}
        </p>
      </div>
    </footer>
  );
}
