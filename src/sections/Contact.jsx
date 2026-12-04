import { site } from "../data/site";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-ink text-canvas min-h-screen flex flex-col justify-between relative overflow-hidden pt-24"
    >
      {/* Background Decorative elements */}
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-memoir-blue/10 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[30vw] h-[30vw] bg-fantasy-gold/10 blur-[80px] rounded-full translate-y-1/3 -translate-x-1/4 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 w-full relative z-10 flex-1 flex flex-col justify-center">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center reveal mb-20">
          {/* Left Side: Direct Contact */}
          <div>
            <h2 className="text-4xl md:text-6xl text-canvas mb-6 font-serif">
              Get in Touch
            </h2>
            <div className="w-16 h-[2px] bg-memoir-sun mb-8" />
            <p className="text-lg md:text-xl text-canvas/70 mb-10 max-w-md leading-relaxed">
              Deborah loves hearing from readers, fellow educators, and
              caregivers. Whether you want to discuss a book or just say hello,
              feel free to reach out directly.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-3 border-2 border-canvas/30 px-8 py-4 text-sm font-bold tracking-widest uppercase hover:bg-canvas hover:text-ink transition-all duration-300"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              Email Deborah
            </a>
          </div>

          {/* Right Side: Newsletter Signup */}
          <div className="bg-white/5 p-8 md:p-12 rounded-2xl border border-white/10 backdrop-blur-md shadow-2xl relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-memoir-sun to-fantasy-gold rounded-t-2xl" />
            <h3 className="text-3xl font-serif text-canvas mb-3">
              Join the Reader List
            </h3>
            <p className="text-sm md:text-base text-canvas/60 mb-8 leading-relaxed">
              Get the latest updates on Deborah's upcoming books, events, and
              exclusive writings. No spam, ever.
            </p>
            <form
              className="flex flex-col gap-4"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Your email address"
                className="w-full bg-canvas/10 border border-canvas/20 px-5 py-4 text-canvas placeholder-canvas/40 focus:outline-none focus:border-memoir-sun focus:ring-1 focus:ring-memoir-sun transition-all rounded"
                required
              />
              <button
                type="submit"
                className="w-full bg-memoir-sun text-ink font-bold tracking-widest uppercase text-sm px-4 py-4 rounded hover:bg-[#d4ab67] transition-colors shadow-lg"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Footer Area */}
      <div className="w-full relative z-10">
        <div className="max-w-6xl mx-auto px-6 py-8 border-t border-canvas/10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-canvas/50">
          <p>
            © {new Date().getFullYear()} Deborah J. Taranto. All rights
            reserved.
          </p>
          <div className="flex gap-8">
            <a
              href="#nine-ways"
              className="hover:text-canvas hover:underline underline-offset-4 transition-colors"
            >
              Memoir
            </a>
            <a
              href="#land-of-crystals"
              className="hover:text-canvas hover:underline underline-offset-4 transition-colors"
            >
              Fantasy
            </a>
            <a
              href="#about"
              className="hover:text-canvas hover:underline underline-offset-4 transition-colors"
            >
              About
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
