import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "on-dark" | "on-dark-outline";
type Size = "lg" | "md" | "sm";

type Common = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};
type AnchorProps = Common & { href: string } & Omit<
    ComponentPropsWithoutRef<typeof Link>,
    keyof Common | "href"
  >;
type ButtonProps = Common & { href?: undefined } & Omit<
    ComponentPropsWithoutRef<"button">,
    keyof Common
  >;

const base =
  "inline-flex items-center justify-center whitespace-nowrap rounded-full border-[1.5px] border-transparent font-sans font-semibold cursor-pointer transition-colors duration-150 disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45";

const sizes: Record<Size, string> = {
  lg: "h-13 px-7 text-[15px] leading-5",
  md: "h-11 px-6 text-[15px] leading-5",
  sm: "h-9 px-5 text-[13px] leading-[18px]",
};

const variants: Record<Variant, string> = {
  primary: "bg-teal text-cream hover:bg-teal-hover active:bg-forest",
  secondary:
    "border-teal text-teal hover:bg-linen active:border-forest active:bg-linen",
  ghost: "text-teal hover:bg-linen",
  "on-dark": "bg-cream text-teal hover:bg-linen",
  "on-dark-outline": "border-cream text-cream hover:bg-cream/10",
};

export default function Button(props: AnchorProps | ButtonProps) {
  if (props.href !== undefined) {
    const { variant = "primary", size = "lg", className = "", children, ...rest } = props;
    const cls = [base, sizes[size], variants[variant], className].join(" ");
    return (
      <Link {...rest} className={cls}>
        {children}
      </Link>
    );
  }
  const { variant = "primary", size = "lg", className = "", children, ...rest } = props;
  const cls = [base, sizes[size], variants[variant], className].join(" ");
  return (
    <button type="button" {...rest} className={cls}>
      {children}
    </button>
  );
}
