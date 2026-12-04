import { site } from "../data/site";

export default function About() {
  return (
    <section
      id="about"
      className="py-12 md:py-18 bg-canvas overflow-hidden relative"
    >
      {/* Background decoration */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-memoir-light/50 blur-[80px] rounded-full pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-64 h-64 bg-fantasy-light/50 blur-[80px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header & Monogram */}
        <div className="text-center mb-20 reveal">
          <div className="relative w-32 h-32 mx-auto mb-8 shadow-xl rounded-full bg-gradient-to-br from-canvas to-memoir-light border-4 border-white flex items-center justify-center">
            <div className="absolute inset-2 rounded-full border border-memoir-blue/20" />
            <span className="font-serif text-4xl text-memoir-blue tracking-tighter pl-1">
              DT
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl mb-6 text-ink">About Deborah</h2>
          <p className="text-xl text-ink-light max-w-3xl mx-auto leading-relaxed">
            {site.bio.intro}
          </p>
        </div>

        {/* The Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* The Vertical Spine (Desktop only) */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-memoir-blue via-border to-fantasy-gold -translate-x-1/2 hidden md:block" />

          <div className="space-y-12 md:space-y-24">
            {site.bio.timeline.map((item, index) => {
              const isEven = index % 2 === 0;
              // Alternate colors: Blue for early/memoir, Gold for later/fantasy
              const dotColor = index < 3 ? "bg-memoir-blue" : "bg-fantasy-gold";
              const textColor =
                index < 3 ? "text-memoir-blue" : "text-fantasy-gold";

              return (
                <div
                  key={index}
                  className={`relative flex flex-col md:flex-row items-center ${isEven ? "md:flex-row" : "md:flex-row-reverse"} group reveal`}
                >
                  {/* Timeline Content */}
                  <div
                    className={`w-full md:w-1/2 ${isEven ? "md:pr-16 md:text-right" : "md:pl-16 md:text-left"} mb-6 md:mb-0`}
                  >
                    <span
                      className={`inline-block py-1 px-3 rounded-full text-xs font-bold tracking-widest uppercase bg-white shadow-sm border border-border mb-4 ${textColor}`}
                    >
                      {item.year}
                    </span>
                    <h3 className="text-2xl font-serif text-ink mb-3">
                      {item.title}
                    </h3>
                    <p className="text-ink-light leading-relaxed text-sm md:text-base">
                      {item.description}
                    </p>
                  </div>

                  {/* The Dot in the center */}
                  <div className="absolute left-1/2 -translate-x-1/2 top-0 md:top-1/2 md:-translate-y-1/2 flex items-center justify-center">
                    <div
                      className={`w-4 h-4 rounded-full ring-4 ring-canvas ${dotColor} group-hover:scale-150 transition-transform duration-300`}
                    />
                  </div>

                  {/* Empty space for the other side on desktop */}
                  <div className="w-full md:w-1/2 hidden md:block" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
