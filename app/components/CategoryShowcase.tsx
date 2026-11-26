import Image from "next/image";
import Button from "./Button";

type Props = {
  title: string;
  description?: string[];
  eyebrow?: string;
  ctaLabel?: string;
  ctaHref?: string;
  tagline?: string[];
  image: string;
  imageAlt?: string;
  /** ابعاد واقعی فایل عکس */
  imageWidth: number;
  imageHeight: number;
  /** true => عکس | خط عمودی | متن    (پیش‌فرض: متن | خط عمودی | عکس) */
  reverse?: boolean;
  /**
   * نسبت عرض ستون عکس به ستون متن.
   * برای هم‌راستا شدن خط جداکننده‌ی دو بخش: اگر یکی عکس-چپ با 1.3 است،
   * بخش متن-چپ باید 1 / 1.3 بگیرد (خط جداکننده‌ها هر دو روی 56.5٪ می‌افتن).
   */
  mediaFr?: number;
  /** اندازه‌ی تیتر: xl = Your move. ، lg = Roseto */
  titleSize?: "xl" | "lg";
  /** سقف اندازه‌ی عکس (px) */
  mediaMaxWidth?: number;
  mediaMaxHeight?: number;
};

const titleSizes = {
  xl: "text-[length:clamp(36px,4vw,56px)] max-[860px]:text-[34px] max-[520px]:text-[24px]",
  lg: "text-[length:clamp(32px,3.2vw,44px)] max-[860px]:text-[30px] max-[520px]:text-[22px]",
};

const LINE = "border-[rgba(2,93,72,0.35)]";

export default function CategoryShowcase({
  title,
  description = [],
  eyebrow,
  ctaLabel,
  ctaHref = "#",
  tagline = [],
  image,
  imageAlt = "",
  imageWidth,
  imageHeight,
  reverse = false,
  mediaFr = 1,
  titleSize = "xl",
  mediaMaxWidth,
  mediaMaxHeight,
}: Props) {
  // نسخه‌ی نصفه‌ی نسبت برای تبلت/موبایل (طوری که خط جداکننده‌ها باز هم هم‌راستا بمونن)
  const mediaFrSm =
    mediaFr >= 1 ? 1 + (mediaFr - 1) / 2 : 1 / (1 + (1 / mediaFr - 1) / 2);

  const gridCols = reverse
    ? "grid-cols-[var(--media-fr)_1fr] max-[860px]:grid-cols-[var(--media-fr-sm)_1fr]"
    : "grid-cols-[1fr_var(--media-fr)] max-[860px]:grid-cols-[1fr_var(--media-fr-sm)]";

  const textSide = reverse
    ? `order-2 border-l-[1.5px] ${LINE} pl-12 max-[860px]:pl-6 max-[520px]:pl-3`
    : `border-r-[1.5px] ${LINE} pr-12 max-[860px]:pr-6 max-[520px]:pr-3`;

  const mediaSide = reverse
    ? "order-1 pr-12 max-[860px]:pr-6 max-[520px]:pr-3"
    : "pl-12 max-[860px]:pl-6 max-[520px]:pl-3";

  return (
    <section className="bg-cream px-6 py-14 max-[860px]:px-5 max-[860px]:py-12 max-[520px]:px-3.5 max-[520px]:py-8">
      <div
        className={`mx-auto grid max-w-[1248px] items-stretch ${gridCols}`}
        style={
          {
            "--media-fr": `${mediaFr}fr`,
            "--media-fr-sm": `${mediaFrSm}fr`,
          } as React.CSSProperties
        }
      >
        {/* متن */}
        <div
          className={`flex flex-col justify-center gap-10 py-2 max-[860px]:gap-8 max-[520px]:gap-5 ${textSide}`}
        >
          <div className="flex flex-col items-start">
            <span
              className="rule mb-5 rounded-xs max-[520px]:mb-3 max-[520px]:h-0.5 max-[520px]:w-6"
              aria-hidden="true"
            />

            {eyebrow && (
              <p className="mb-3 text-[13px] font-bold tracking-[0.18em] text-teal uppercase max-[520px]:mb-2 max-[520px]:text-[10px] max-[520px]:tracking-[0.14em]">
                {eyebrow}
              </p>
            )}

            <h2
              className={`mb-6 leading-[1.05] font-bold text-teal max-[860px]:mb-4 max-[520px]:mb-2.5 ${titleSizes[titleSize]}`}
            >
              {title}
            </h2>

            {description.map((p, i) => (
              <p
                key={i}
                className="mb-4 text-[17px] leading-[1.6] font-semibold text-forest max-[860px]:mb-3 max-[860px]:text-[15px] max-[860px]:leading-[1.55] max-[520px]:mb-2 max-[520px]:text-xs max-[520px]:leading-[1.5]"
              >
                {p}
              </p>
            ))}

            {ctaLabel && (
              <Button
                href={ctaHref}
                variant="primary"
                className="mt-4 max-[860px]:mt-2 max-[860px]:h-11 max-[860px]:px-6 max-[860px]:text-sm max-[520px]:mt-1.5 max-[520px]:h-9 max-[520px]:px-[18px] max-[520px]:text-xs"
              >
                {ctaLabel}
              </Button>
            )}
          </div>

          {tagline.length > 0 && (
            <p className="flex flex-col gap-1 border-t border-hairline pt-5 text-[13px] font-bold tracking-[0.18em] text-teal uppercase max-[520px]:pt-3 max-[520px]:text-[9px] max-[520px]:tracking-[0.12em]">
              {tagline.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </p>
          )}
        </div>

        {/* عکس */}
        <div className={`flex items-center justify-center ${mediaSide}`}>
          <Image
            src={image}
            alt={imageAlt}
            width={imageWidth}
            height={imageHeight}
            sizes="(max-width: 860px) 50vw, 640px"
            className="block h-auto w-full object-contain"
            style={{ maxWidth: mediaMaxWidth, maxHeight: mediaMaxHeight }}
          />
        </div>
      </div>
    </section>
  );
}
