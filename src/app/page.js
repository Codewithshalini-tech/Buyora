"use client";

import Hero from "@/components/home/Hero";
import Link from "next/link";

export default function HomePage() {
  const categories = [
    { name: "Trending Apparel", img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80" },
    { name: "Aesthetics & Gen-Z", img: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&q=80" },
    { name: "Premium Accessories", img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=80" },
    { name: "Minimalist Footwear", img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80" },
  ];

  // Naya Section: New Drops Data
  const newDrops = [
    { name: "Oversized Heavyweight Tee", price: "₹999", tag: "New", img: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500&q=80" },
    { name: "Relaxed Fit Cargo Pants", price: "₹1,899", tag: "Trending", img: "https://images.unsplash.com/photo-1517462964-21fdcec3f25b?w=500&q=80" },
    { name: "Cropped Denim Jacket", price: "₹2,499", tag: "Hot", img: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500&q=80" },
    { name: "Retro Acetate Sunglasses", price: "₹799", tag: "Limited", img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80" },
  ];

  // Naya Section: Insta Grid Data
  const instaFeeds = [
    "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&q=80",
    "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400&q=80",
    "https://images.unsplash.com/photo-1554412933-514a83d2f3c8?w=400&q=80",
    "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&q=80",
    "https://images.unsplash.com/photo-1524041255134-b1025178fe0a?w=400&q=80",
    "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=400&q=80"
  ];

  return (
    <main className="w-full min-h-screen bg-white text-black font-sans antialiased">
      
      {/* 1. MAIN HERO SECTION */}
      <Hero />

      {/* 2. VALUE PROPOSITION BANNER */}
      <section className="bg-zinc-50 border-y border-zinc-100 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-xs tracking-widest uppercase font-semibold text-zinc-600 px-5">
        <div>✨ FREE SHIPPING ON ORDERS OVER ₹1499</div>
        <div>🔄 EASY 7-DAY RETURNS</div>
        <div>🔒 100% SECURE CHECKOUT</div>
        <div>🔥 10% OFF ON YOUR FIRST ORDER</div>
      </section>

      {/* 3. SHOP BY CATEGORY */}
      <section className="max-w-7xl mx-auto px-5 py-24">
        <div className="flex flex-col items-center mb-14 text-center">
          <span className="text-xs uppercase tracking-widest font-bold text-zinc-400 mb-2">Curated Collections</span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase">Shop By Category</h2>
          <div className="w-12 h-[2px] bg-black mt-4"></div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((cat, index) => (
            <Link href="/products" key={index} className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-zinc-100 shadow-sm">
              <img 
                src={cat.img} 
                alt={cat.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent flex items-end p-6">
                <div className="w-full flex justify-between items-center text-white">
                  <h3 className="font-bold text-base md:text-lg tracking-wide">{cat.name}</h3>
                  <span className="text-xl group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 🌟 NAYA SECTION 1: NEW ARRIVALS DROP (Visual Showcase) */}
      <section className="bg-zinc-50/50 py-24 border-y border-zinc-100 px-5">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-xs uppercase tracking-widest font-bold text-zinc-400">Just In</span>
              <h2 className="text-3xl font-extrabold tracking-tight uppercase mt-1">The Weekly Drop</h2>
            </div>
            <Link href="/products" className="text-sm font-bold tracking-wide border-b border-black pb-1 hover:text-zinc-600 transition">
              View All New →
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {newDrops.map((item, index) => (
              <div key={index} className="group flex flex-col">
                <div className="relative aspect-[3/4] bg-white rounded-2xl overflow-hidden shadow-sm mb-4">
                  <span className="absolute top-3 left-3 bg-white text-black text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm z-10">
                    {item.tag}
                  </span>
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" />
                </div>
                <h3 className="font-bold text-sm text-zinc-800 truncate">{item.name}</h3>
                <p className="text-zinc-500 text-sm mt-1">{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SEASONAL PROMO BANNER */}
      <section className="w-full h-[65vh] relative flex items-center justify-start px-8 md:px-20 bg-zinc-900 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=80" 
          alt="Summer Sale" 
          className="absolute inset-0 w-full h-full object-cover opacity-40 object-center"
        />
        <div className="relative z-10 max-w-xl text-white space-y-4">
          <span className="text-amber-400 text-xs font-bold tracking-widest uppercase">Limited Time Only</span>
          <h2 className="text-4xl md:text-6xl font-black uppercase leading-none tracking-tight">The Aesthetic <br /> Summer Drop</h2>
          <p className="text-zinc-300 text-sm md:text-base max-w-md">
            Up to 50% off on styles that turn heads. Made with premium, breathable fabrics for the perfect seasonal look.
          </p>
          <Link href="/products" className="inline-block bg-white text-black font-bold text-sm px-8 py-3.5 rounded-xl shadow-lg hover:bg-zinc-100 transition active:scale-95">
            Explore Drop
          </Link>
        </div>
      </section>

      {/* 🌟 NAYA SECTION 2: EDITORIAL LOOKBOOK (Zara / Urbanic Vibes) */}
      <section className="max-w-7xl mx-auto px-5 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="relative aspect-[4/5] bg-zinc-100 rounded-3xl overflow-hidden group">
            <img 
              src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80" 
              alt="Editorial 1" 
              className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/20 p-8 flex flex-col justify-between text-white">
              <span className="text-xs uppercase tracking-widest font-bold">Volume .01</span>
              <div>
                <h3 className="text-2xl font-black uppercase tracking-tight mb-2">Street Culture</h3>
                <p className="text-xs text-zinc-200 max-w-xs">Effortless shapes, heavy cotton drops, and the perfect neutral tones.</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center space-y-8 md:p-12">
            <div>
              <span className="text-xs uppercase tracking-widest font-bold text-zinc-400">Our Philosophy</span>
              <h2 className="text-4xl font-black uppercase tracking-tight text-zinc-900 mt-2">Minimalist Luxury,<br />Fair Pricing.</h2>
              <p className="text-zinc-500 text-sm md:text-base mt-4 leading-relaxed">
                We believe that great fashion shouldn't cost the earth or your savings. Every garment in our collection is carefully curated to offer exceptional comfort, long-lasting quality, and timeless relevance.
              </p>
            </div>
            <div>
              <Link href="/products" className="inline-block bg-black text-white font-bold text-sm px-8 py-4 rounded-xl hover:bg-zinc-800 transition shadow-md">
                Read Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 🌟 NAYA SECTION 3: SOCIAL SPOTLIGHT (Instagram Grid Aesthetic) */}
      <section className="bg-zinc-50/30 border-t border-zinc-100 py-24 px-5">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-xs uppercase tracking-widest font-bold text-zinc-400">#SavanaStyle</span>
          <h2 className="text-3xl font-extrabold tracking-tight uppercase mt-1 mb-4">Seen On Socials</h2>
          <p className="text-zinc-500 text-sm max-w-md mx-auto mb-12">Tag us on Instagram to get featured in our global style community.</p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {instaFeeds.map((imgUrl, idx) => (
              <div key={idx} className="relative aspect-square overflow-hidden rounded-xl bg-zinc-100 group">
                <img src={imgUrl} alt="Social Feed" className="w-full h-full object-cover group-hover:opacity-90 transition duration-300" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity duration-300 pointer-events-none">
                  <span className="text-sm font-semibold">❤️ Like</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. NEWSLETTER */}
      <section className="bg-white border-t border-zinc-100 py-24 px-5 text-center">
        <div className="max-w-2xl mx-auto space-y-4">
          <h3 className="text-2xl font-bold tracking-tight uppercase">Join the Style Club</h3>
          <p className="text-zinc-500 text-sm max-w-md mx-auto">
            Subscribe to receive updates, access to exclusive deals, and 10% off your first order.
          </p>
          <form onSubmit={(e) => { e.preventDefault(); alert("Subscribed successfully! 🎉"); }} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto pt-4">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-1 px-4 py-3 rounded-xl border border-zinc-200 text-sm focus:outline-none focus:border-black transition"
              required
            />
            <button type="submit" className="bg-black text-white font-semibold text-sm px-6 py-3 rounded-xl hover:bg-zinc-800 transition active:scale-95">
              Subscribe
            </button>
          </form>
        </div>
      </section>

    </main>
  );
}