import type { ComponentProps, ComponentPropsWithoutRef, ReactNode } from "react";
import { Link } from "@/i18n/navigation";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "md" | "sm";
type AppHref = ComponentProps<typeof Link>["href"];

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-bg hover:opacity-90 dark:text-bg border border-transparent",
  secondary:
    "bg-transparent text-fg border border-border hover:border-accent hover:text-accent",
  ghost: "bg-accent-soft text-accent border border-transparent hover:opacity-90",
};

const sizeClasses: Record<ButtonSize, string> = {
  md: "min-h-11 px-5 py-2.5 text-sm",
  sm: "min-h-10 px-4 py-2 text-sm",
};

type CommonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

type ButtonAsButton = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, "className" | "children"> & {
    href?: undefined;
  };

type ButtonAsExternalLink = CommonProps & {
  href: string;
  external: true;
} & Omit<ComponentPropsWithoutRef<"a">, "className" | "children" | "href">;

type ButtonAsInternalLink = CommonProps & {
  href: AppHref;
  external?: false;
} & Omit<ComponentProps<typeof Link>, "className" | "children" | "href">;

type ButtonProps = ButtonAsButton | ButtonAsExternalLink | ButtonAsInternalLink;

function classes(
  variant: ButtonVariant,
  size: ButtonSize,
  className: string,
): string {
  return [
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
    variantClasses[variant],
    sizeClasses[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    className = "",
    ...rest
  } = props;

  if ("href" in props && props.href) {
    if ("external" in props && props.external) {
      const { href, external, ...linkRest } = rest as ButtonAsExternalLink;
      return (
        <a
          href={href}
          className={classes(variant, size, className)}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          {...linkRest}
        >
          {children}
        </a>
      );
    }

    const { href, ...linkRest } = rest as ButtonAsInternalLink;
    return (
      <Link href={href} className={classes(variant, size, className)} {...linkRest}>
        {children}
      </Link>
    );
  }

  return (
    <button
      className={classes(variant, size, className)}
      {...(rest as ButtonAsButton)}
    >
      {children}
    </button>
  );
}
