import Image from "next/image";

const links = [
  { href: "#ways", label: "Menu" },
  { href: "#counter", label: "Counter" },
  { href: "#visit", label: "Visit" },
];

export default function Header() {
  return (
    <header className="site-header container">
      <a href="#top" className="brand" aria-label="Roseto Cafe, back to top">
  <Image src="/brand/logo-full-cream.svg" alt="Roseto Cafe" width={184} height={295} className="brand__emblem" />
</a>
      <nav className="site-nav" aria-label="Main">
        {links.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
