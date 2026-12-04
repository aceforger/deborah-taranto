export default function BookFeature({ book, reverse = false }) {
  const isMemoir = book.theme === "memoir";

  // Dynamic styling based on the book's theme
  const accentText = isMemoir ? "text-memoir-blue" : "text-fantasy-gold";
  const accentBorder = isMemoir ? "border-memoir-blue" : "border-fantasy-gold";
  const btnBg = isMemoir
    ? "bg-memoir-blue hover:bg-[#4a667d]"
    : "bg-fantasy-dark hover:bg-fantasy-gold";
  const reviewBg = isMemoir ? "bg-white/70" : "bg-[#fcfaf5]/80";

  // The Background Gradients
  const sectionBg = isMemoir
    ? "bg-gradient-to-br from-[#e0edf5] via-[#f0f6fa] to-canvas" // Ocean vibes
    : "bg-gradient-to-bl from-[#e8dfd1] via-[#f5efe6] to-canvas"; // Mountain/Sepia vibes

  return (
    <section
      id={book.id}
      className={`relative py-16 md:py-20 border-y border-border/50 overflow-hidden ${sectionBg}`}
    >
      {/* Decorative Background Elements (Ocean waves vs Mountain silhouettes) */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-30 mix-blend-multiply">
        {isMemoir ? (
          // Ocean Wave SVGs
          <svg
            className="absolute bottom-0 w-full h-auto text-[#a3c4d9]"
            viewBox="0 0 1440 120"
            fill="currentColor"
            preserveAspectRatio="none"
          >
            <path
              d="M0,64 C320,120 420,0 720,40 C1020,80 1200,120 1440,64 L1440,120 L0,120 Z"
              opacity="0.4"
            />
            <path
              d="M0,84 C240,40 480,100 720,64 C960,28 1200,80 1440,44 L1440,120 L0,120 Z"
              opacity="0.6"
            />
          </svg>
        ) : (
          // Mountain Silhouette SVGs
          <svg
            className="absolute bottom-0 w-full h-auto text-[#cbb89d]"
            viewBox="0 0 1440 200"
            fill="currentColor"
            preserveAspectRatio="none"
          >
            <path
              d="M0,200 L200,100 L400,160 L700,60 L900,140 L1200,40 L1440,150 L1440,200 Z"
              opacity="0.3"
            />
            <path
              d="M0,200 L300,140 L500,180 L800,110 L1100,170 L1440,100 L1440,200 Z"
              opacity="0.5"
            />
          </svg>
        )}
      </div>

      <div className="max-w-6xl mx-auto px-0 relative z-10">
        <div
          className={`grid md:grid-cols-2 gap-12 md:gap-20 items-center ${reverse ? "md:flex-row-reverse" : ""}`}
        >
          {/* Book Cover */}
          <div
            className={`flex justify-center reveal ${reverse ? "md:order-2" : ""}`}
          >
            <div className="relative group">
              {/* Ambient Glow behind the book */}
              <div
                className={`absolute inset-0 blur-[80px] opacity-40 rounded-full scale-110 group-hover:scale-125 transition-transform duration-700 ${isMemoir ? "bg-memoir-sun" : "bg-fantasy-gold"}`}
              />

              <img
                src={book.cover}
                alt={book.title}
                className="book-3d relative z-10 w-64 md:w-80 h-auto object-contain"
              />
            </div>
          </div>

          {/* Book Details */}
          <div className={`reveal ${reverse ? "md:order-1" : ""}`}>
            <p
              className={`text-sm font-bold tracking-[0.2em] uppercase mb-2 ${accentText}`}
            >
              {book.category}
            </p>
            <h2 className="text-4xl md:text-5xl mb-2">{book.title}</h2>
            <p className="font-serif italic text-xl text-ink-light mb-6">
              {book.subtitle}
            </p>

            <div className="space-y-4 text-ink-light mb-8 text-lg">
              <p className="font-medium text-ink">{book.blurb}</p>
              <p>{book.extendedBlurb}</p>
            </div>

            {book.buyLink && (
              <a
                href={book.buyLink}
                className={`inline-block text-white px-8 py-3 text-sm tracking-widest uppercase transition-all duration-300 shadow-md hover:shadow-lg ${btnBg}`}
              >
                Buy the Book
              </a>
            )}

            {/* Reviews */}
            {book.reviews && book.reviews.length > 0 && (
              <div className="mt-12 space-y-4">
                <h4
                  className={`text-sm font-bold uppercase tracking-widest border-b pb-2 ${accentBorder}`}
                >
                  Reader Reviews
                </h4>
                {book.reviews.map((rev, i) => (
                  <div
                    key={i}
                    className={`p-5 rounded-lg ${reviewBg} border border-border/50 shadow-sm backdrop-blur-sm`}
                  >
                    <p className="italic text-ink-light text-sm md:text-base leading-relaxed">
                      "{rev.text}"
                    </p>
                    <p
                      className={`text-xs uppercase tracking-wider font-bold mt-3 ${accentText}`}
                    >
                      — {rev.reviewer}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
