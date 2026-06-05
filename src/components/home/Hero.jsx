import Link from "next/link"; // 👈 Router hata kar Next.js Link laga diya

export default function Hero() {
  return (
    <section className="w-full h-[85vh] flex flex-col items-center justify-center text-center px-5 bg-gradient-to-b from-zinc-50 to-white relative overflow-hidden">
      {/* Background aesthetic element */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-zinc-100 rounded-full filter blur-[120px] -z-10"></div>

      <span className="text-xs font-bold tracking-[0.3em] uppercase text-zinc-400 mb-3">
        New Season Arrival
      </span>

      <h1 className="text-5xl md:text-7xl font-black max-w-4xl leading-[1.1] tracking-tighter text-zinc-900 uppercase">
        Discover Your <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-900 via-zinc-500 to-zinc-950">
          Perfect Style
        </span>
      </h1>

      <p className="mt-6 text-zinc-500 text-sm md:text-base max-w-lg leading-relaxed font-medium">
        Shop high-quality trending fashion, streetwear, curated electronics, and modern lifestyle essentials.
      </p>

      {/* Buttons wrapping with Next.js Link */}
      <div className="mt-10 flex gap-4">
        <Link href="/products">
          <button className="px-8 py-4 bg-black text-white font-bold text-sm rounded-xl hover:bg-zinc-800 shadow-xl transition active:scale-95">
            Shop Collection
          </button>
        </Link>
        
        <Link href="/products">
          <button className="px-8 py-4 border border-zinc-200 bg-white text-zinc-900 font-bold text-sm rounded-xl hover:bg-zinc-50 transition active:scale-95">
            View Lookbook
          </button>
        </Link>
      </div>
    </section>
  );
}