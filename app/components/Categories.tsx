import { categories } from "@/lib/menu";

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

      <div className="flex flex-wrap gap-6">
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
