// Shared section heading: gold eyebrow, large title, optional supporting text.
// Put an `<em>` inside the title for the gold accent word.
export default function SectionHeading({
  eyebrow,
  title,
  children,
  id,
  light = false,
  center = false,
}) {
  return (
    <div
      className={
        center
          ? "mx-auto flex max-w-[680px] flex-col items-center text-center"
          : "flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-12"
      }
    >
      <div className={center ? "flex flex-col items-center" : ""}>
        <p
          className={`flex items-center gap-3 text-[11px] font-medium tracking-[0.28em] uppercase ${
            light ? "text-gold-light" : "text-gold"
          }`}
        >
          <span className="h-px w-10 bg-current opacity-70" aria-hidden="true" />
          {eyebrow}
          {center ? <span className="h-px w-10 bg-current opacity-70" aria-hidden="true" /> : null}
        </p>
        <h2
          id={id}
          className={`mt-4 font-display font-medium text-[28px] leading-[1.15] tracking-[-0.02em] md:text-[38px] [&_em]:not-italic ${
            light ? "text-white [&_em]:text-gold-light" : "text-forest [&_em]:text-gold"
          }`}
        >
          {title}
        </h2>
      </div>
      {children ? (
        <p
          className={`text-[14px] leading-[1.8] ${center ? "mt-5 max-w-[520px]" : "max-w-[400px] md:pb-2"} ${
            light ? "text-white/65" : "text-muted"
          }`}
        >
          {children}
        </p>
      ) : null}
    </div>
  );
}
