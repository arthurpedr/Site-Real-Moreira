
export default function MarqueeLogos({ logos = [], speed = "30s" }) {
  return (
    <div className="relative w-full lg:w-7xl overflow-hidden z-20 flex h-[100px] bg-white md:rounded-2xl">
      {/* Gradientes laterais */}
      <div className="absolute top-0 left-0 w-[100px] h-full z-10 bg-linear-to-r from-[#fff176] to-transparent" />
      <div className="absolute top-0 right-0 w-[100px] h-full z-10 bg-linear-to-l from-[#fff176] to-transparent" />

      {/* Container animado */}
      <div
        className="marquee-container flex gap-2 py-2"
        style={{ animationDuration: speed }}
      >
        {[...logos, ...logos].map((logo, i) => (
          <img
            key={i}
            src={logo}
            alt={`Slide ${i}`}
            className="h-full inline-block mx-5"
          />
        ))}
      </div>

      <style>{`
        .marquee-container {
          display: flex;
          width: max-content;
          animation: slide-marquee linear infinite;
        }

        @keyframes slide-marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-1200px); }
        }
      `}</style>
    </div>
  );
}
