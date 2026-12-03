import { siteConfig } from "@/content/site";

type LogoProps = {
  className?: string;
};

export function Logo({ className = "" }: LogoProps) {
  return (
    <span
      className={`font-logo text-[2rem] font-normal tracking-[0.06em] text-fg ${className}`}
    >
      {siteConfig.logo}
    </span>
  );
}
