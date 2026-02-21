"use client";

const items = [
  "Bracelets",
  "Necklaces",
  "Rings",
  "Earrings",
  "Clay Beads",
  "Crystal Beads",
  "Loom Bands",
  "Handmade",
  "With Love",
];

export default function Marquee() {
  const repeated = [...items, ...items];

  return (
    <div className="py-5 bg-foreground overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {repeated.map((item, i) => (
          <span
            key={i}
            className="mx-6 md:mx-10 text-white/60 font-body text-xs md:text-sm tracking-[0.25em] uppercase flex items-center gap-6 md:gap-10"
          >
            {item}
            <span
              className="w-1.5 h-1.5 rounded-full inline-block"
              style={{
                backgroundColor: [
                  "#FFB5A7",
                  "#FFEAA7",
                  "#B5EAD7",
                  "#FFC8DD",
                  "#A2D2FF",
                  "#C9B1FF",
                  "#FCD5CE",
                  "#FFB5A7",
                  "#FFEAA7",
                ][i % 9],
                opacity: 0.6,
              }}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
