import { useEffect } from "react";
import Header from "./components/Header";
import Hero from "./sections/Hero";
import BookFeature from "./components/BookFeature";
import ColorBand from "./sections/ColorBand"; // <-- NEW
import About from "./sections/About";
import Contact from "./sections/Contact";
import { site } from "./data/site";

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const memoir = site.books.find((b) => b.id === "nine-ways");
  const fantasy = site.books.find((b) => b.id === "land-of-crystals");

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-1">
        <Hero />
        <BookFeature book={memoir} />
        <ColorBand /> {/* <-- ADDED HERE */}
        <BookFeature book={fantasy} reverse={true} />
        <About />
        <Contact />
      </main>
    </div>
  );
}
