import Image from "next/image";
import { categories } from "@/lib/menu";

function Arrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function Categories() {
  return (
    <section
      id="ways"
      className="wrap flex flex-col gap-8 pt-16 pb-20"
      aria-labelledby="ways-title"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-4">
          <div className="rule" aria-hidden="true" />
          <h2 id="ways-title" className="t-display">
            Four ways in
          </h2>
        </div>
        <p className="t-caption text-ink-2">Prices in tomans</p>
      </div>

      {/* ───────── موبایل: بنتو با عکس ───────── */}
      <div className="grid grid-cols-2 gap-3 md:hidden">
        {categories.map((c, i) => {
          const wide = i % 3 === 0; // 0 و 3 تمام‌عرض، بقیه نیم‌عرض
          return (
            <a
              key={c.id}
              href={`#${c.id}`}
              aria-label={c.cta}
              className={`reveal group relative isolate overflow-hidden rounded-card bg-forest text-cream transition-transform duration-150 active:scale-[0.98] ${
                wide ? "col-span-2 aspect-[4/3]" : "aspect-[4/5]"
              }`}
            >
              <Image
                src={c.image}
                alt=""
                fill
                sizes="100vw"
                className="-z-10 object-cover transition-transform duration-500 group-active:scale-105"
                style={{ objectPosition: c.focus ?? "50% 50%" }}
              />
              <div
                className="absolute inset-0 -z-10 bg-linear-to-t from-forest/85 via-forest/20 to-transparent"
                aria-hidden="true"
              />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                <div className="flex min-w-0 flex-col gap-1">
                  <h3
                    className={
                      wide
                        ? "t-title"
                        : "text-xl leading-6 font-medium"
                    }
                  >
                    {c.name}
                  </h3>
                  {wide && (
                    <p className="text-sm leading-5 text-cream/80">{c.line}</p>
                  )}
                </div>
                <span className="grid size-9 flex-none place-items-center rounded-full bg-cream text-teal">
                  <Arrow />
                </span>
              </div>
            </a>
          );
        })}
      </div>

      {/* ───────── دسکتاپ: همان کارت‌های سفید قبلی ───────── */}
      <div className="hidden flex-wrap gap-6 md:flex">
        {categories.map((c) => (
          <a
            key={c.id}
            href={`#${c.id}`}
            className="flex min-h-[200px] min-w-0 flex-[1_1_240px] flex-col gap-3 rounded-card border border-hairline bg-white p-6 transition-colors duration-150 hover:border-teal"
          >
            <h3 className="t-title">{c.name}</h3>
            <p className="t-body text-ink-2">{c.line}</p>
            <span className="mt-auto flex h-9 items-center text-[13px] leading-[18px] font-semibold text-teal">
              {c.cta}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}