import { site } from "../data/site";

export default function Hero() {
  const memoir = site.books.find((b) => b.id === "nine-ways");
  const fantasy = site.books.find((b) => b.id === "land-of-crystals");

  const scrollToId = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="min-h-screen pt-32 pb-20 flex flex-col justify-center relative overflow-hidden bg-canvas"
    >
      {/* RICH SPLIT BACKGROUND */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Left — Ocean sunset */}
        <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-br from-memoir-light via-memoir-light/60 to-transparent" />
        <div className="absolute top-0 left-0 w-[50vw] h-[50vw] bg-memoir-coral/20 blur-[120px] rounded-full -translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-memoir-sun/25 blur-[100px] rounded-full -translate-x-1/4 translate-y-1/4" />

        {/* Right — Mountain gold */}
        <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-bl from-fantasy-light via-fantasy-light/60 to-transparent" />
        <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-fantasy-amber/20 blur-[120px] rounded-full translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 right-0 w-[40vw] h-[40vw] bg-fantasy-ember/20 blur-[100px] rounded-full translate-x-1/4 translate-y-1/4" />

        {/* Center book spine */}
        <div className="absolute inset-y-0 left-1/2 w-[2px] bg-gradient-to-b from-transparent via-border to-transparent -translate-x-1/2" />

        {/* Paper grain */}
        <div className="absolute inset-0 opacity-[0.12] mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10 w-full">
        {/* Top Title */}
        <div className="text-center mb-16 md:mb-24 reveal">
          <p className="text-xs font-bold tracking-[0.3em] uppercase text-ink-light mb-4">
            Author · Educator · Storyteller
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl text-ink mb-6 font-serif">
            Deborah J. Taranto
          </h1>
          <p className="text-lg md:text-xl text-ink-light max-w-2xl mx-auto font-medium">
            Explore the dual worlds of Deborah's storytelling — from the
            emotional depths of caregiving to the sweeping landscapes of epic
            fantasy.
          </p>
        </div>

        {/* Dual Book Showcase */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-24">
          {/* Memoir */}
          <div
            className="reveal flex flex-col items-center text-center group cursor-pointer"
            onClick={(e) => scrollToId(e, "nine-ways")}
          >
            <div className="relative mb-8 w-48 md:w-64">
              <div className="absolute inset-0 bg-memoir-blue/40 blur-3xl rounded-full scale-110 group-hover:scale-125 transition-transform duration-700" />
              <div className="absolute inset-0 bg-memoir-coral/30 blur-2xl rounded-full scale-90 group-hover:scale-100 transition-transform duration-700 delay-100" />
              <img
                src={memoir.cover}
                alt={memoir.title}
                className="book-3d relative z-10 w-full h-auto object-contain"
              />
            </div>
            <h3 className="font-serif text-3xl text-memoir-blue mb-2">
              Nine Ways to Crazy
            </h3>
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-ink-light mb-6">
              A Memoir of Caregiving
            </p>
            <span className="inline-flex items-center gap-2 text-sm border-b-2 border-memoir-blue pb-1 text-memoir-blue font-bold uppercase tracking-widest group-hover:text-memoir-coral group-hover:border-memoir-coral transition-colors">
              Explore the Memoir
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </span>
          </div>

          {/* Fantasy */}
          <div
            className="reveal flex flex-col items-center text-center group cursor-pointer"
            onClick={(e) => scrollToId(e, "land-of-crystals")}
          >
            <div className="relative mb-8 w-48 md:w-64">
              <div className="absolute inset-0 bg-fantasy-gold/40 blur-3xl rounded-full scale-110 group-hover:scale-125 transition-transform duration-700" />
              <div className="absolute inset-0 bg-fantasy-ember/30 blur-2xl rounded-full scale-90 group-hover:scale-100 transition-transform duration-700 delay-100" />
              <img
                src={fantasy.cover}
                alt={fantasy.title}
                className="book-3d relative z-10 w-full h-auto object-contain"
              />
            </div>
            <h3 className="font-serif text-3xl text-fantasy-dark mb-2">
              The Land of Crystals
            </h3>
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-ink-light mb-6">
              An Epic Fantasy
            </p>
            <span className="inline-flex items-center gap-2 text-sm border-b-2 border-fantasy-gold pb-1 text-fantasy-dark font-bold uppercase tracking-widest group-hover:text-fantasy-ember group-hover:border-fantasy-ember transition-colors">
              Explore the Fantasy
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
