export default function ColorBand() {
  return (
    <section className="relative overflow-hidden">
      <div className="flex h-4">
        <div className="flex-1 bg-gradient-to-r from-memoir-deep via-memoir-blue to-memoir-sun" />
        <div className="flex-1 bg-gradient-to-r from-fantasy-amber via-fantasy-gold to-fantasy-ember" />
      </div>
      <div className="bg-canvas py-16 text-center">
        <p className="font-serif italic text-2xl md:text-3xl text-ink max-w-3xl mx-auto px-6">
          "Two worlds. One storyteller."
        </p>
      </div>
    </section>
  );
}
