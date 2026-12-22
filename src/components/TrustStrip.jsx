const items = [
  "Wellness Anytime, Anywhere",
  "Order directly on WhatsApp",
  "No online payment needed",
  "Personal guidance from our team",
  "Nohar Cosmetics, Nashik",
];

function Row({ hidden = false }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li className="flex items-center" key={item}>
          <span className="px-5 text-[10px] font-medium tracking-[0.22em] md:px-8 md:text-[12px] md:tracking-[0.28em] whitespace-nowrap text-white/80 uppercase">
            {item}
          </span>
          <span className="text-[10px] text-gold-light" aria-hidden="true">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );
}

// Slow scrolling ribbon under the banner. The list is drawn twice so the loop is seamless.
export default function TrustStrip() {
  return (
    <div className="overflow-hidden border-y border-gold/30 bg-forest-dark py-2.5 md:py-4">
      <div className="animate-marquee flex w-max">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
