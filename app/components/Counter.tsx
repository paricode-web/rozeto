import Image from "next/image";
import Button from "./Button";
import { featuredItems } from "@/lib/menu";

export default function Counter() {
  return (
    <section
      id="counter"
      className="on-dark bg-forest text-cream"
      aria-labelledby="counter-title"
    >
      <div className="wrap flex flex-wrap gap-16 py-20">
        <div className="flex min-w-0 flex-[1_1_360px] flex-col items-start gap-6 self-start">
          <div className="rule" aria-hidden="true" />
          <h2 id="counter-title" className="t-display">
            Read here, choose at the counter.
          </h2>
          <p className="t-lead text-linen">
            There is no cart. Look through the menu, tap a dish for details, and tell us what you would like.
          </p>
          <Button href="#ways" variant="on-dark">
            Open the menu
          </Button>
        </div>

        <ul className="m-0 flex min-w-0 flex-[1_1_480px] list-none flex-col p-0">
          {featuredItems.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-5 border-b border-hairline-on-dark py-4"
            >
              <Image
                src={item.image}
                alt={item.name}
                width={176}
                height={176}
                className="size-22 flex-none rounded-photo object-cover"
              />
              <div className="min-w-0 flex-1">
                <h3 className="t-item">{item.name}</h3>
                <p className="t-body text-soft-on-dark">{item.description}</p>
              </div>
              <span className="t-price flex-none">{item.price}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
