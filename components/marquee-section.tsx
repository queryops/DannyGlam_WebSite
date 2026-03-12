export function MarqueeSection() {
  const items = [
    "DANNY GLAM",
    "REGGAETON",
    "RAP",
    "AFROBEAT",
    "MOSCHINO",
    "VOODOO",
    "BAMBINA",
    "SAL",
    "URBAN MUSIC",
    "COLOMBIA",
  ]

  return (
    <section className="relative py-4 overflow-hidden border-y border-primary/20 bg-primary/5">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="mx-8 text-sm tracking-[0.3em] uppercase text-primary/60 font-semibold"
          >
            {item}
            <span className="mx-8 text-primary/30">&#9830;</span>
          </span>
        ))}
      </div>
    </section>
  )
}
