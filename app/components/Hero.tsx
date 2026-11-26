import Image from "next/image";
import Button from "./Button";

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
    <Image src="/brand/logo-full-cream.svg" alt="Roseto Cafe" width={190} height={375} priority className="hero__logo" />
      <h1 id="hero-title" className="t-hero hero__title">
        Coffee, plates and something sweet.
      </h1>
      <p className="t-lead hero__lead">
        A calm room at Atlas Mall, floor 03. Read the menu, then choose at the counter.
      </p>
      <div className="btn-row">
        <Button href="#ways" variant="on-dark">
          View the menu
        </Button>
        <Button href="#visit" variant="on-dark-outline">
          Find us
        </Button>
      </div>
    </section>
  );
}
