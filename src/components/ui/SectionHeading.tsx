type SectionHeadingProps = {
  subtitle: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeading({
  subtitle,
  title,
  description,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-accent">
        {subtitle}
      </p>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
