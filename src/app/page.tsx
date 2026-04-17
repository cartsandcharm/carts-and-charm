import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import products from "@/data/products";

export default function HomePage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative w-full h-[88vh] min-h-[520px] flex items-center justify-center overflow-hidden">
        {/* Background — warm gradient evoking a sun-drenched Southern morning */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, #e8c4b8 0%, #f5d5c5 30%, #f9e8d8 60%, #fdf0e0 100%)",
          }}
        />

        {/* Blush semi-transparent overlay */}
        <div className="absolute inset-0 bg-[#F4B8C1]/40" />

        {/* Decorative golf-cart path lines */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute bottom-0 left-0 right-0 h-px bg-[#C9A84C]/20" />
          <div className="absolute bottom-8 left-0 right-0 h-px bg-[#C9A84C]/10" />
          {/* Soft bokeh circles */}
          <div className="absolute top-12 left-[8%] w-48 h-48 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-20 right-[12%] w-64 h-64 rounded-full bg-[#C9A84C]/10 blur-3xl" />
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-white/8 blur-3xl" />
        </div>

        {/* Hero content */}
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto flex flex-col items-center gap-6">
          {/* Eyebrow */}
          <p className="text-xs tracking-[0.3em] uppercase text-[#C9A84C] font-semibold">
            Peachtree City, GA
          </p>

          {/* Headline */}
          <h1
            className="text-4xl sm:text-6xl lg:text-7xl font-semibold leading-tight text-[#C9A84C] drop-shadow-sm"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Southern Style.
            <br />
            <em>Golf Cart Life.</em>
          </h1>

          {/* Sub-headline */}
          <p className="text-sm sm:text-base text-[#3a3a3a]/80 max-w-xs sm:max-w-md leading-relaxed px-2 sm:px-0">
            Curated clothing, jewelry &amp; gifts for the woman who lives life at 20&nbsp;mph — with
            charm.
          </p>

          {/* CTA */}
          <Link
            href="/shop"
            className="mt-1 inline-block px-8 sm:px-10 py-3 sm:py-3.5 text-xs sm:text-sm tracking-widest uppercase font-bold bg-[#C9A84C] text-white rounded-full shadow-md hover:bg-[#a8892e] transition-colors duration-200"
          >
            Shop Now
          </Link>

          {/* Scroll hint */}
          <div className="mt-6 flex flex-col items-center gap-1 opacity-50">
            <span className="text-[10px] tracking-widest uppercase text-[#3a3a3a]">Scroll</span>
            <div className="w-px h-8 bg-[#C9A84C]/60 animate-pulse" />
          </div>
        </div>
      </section>

      {/* ── New Arrivals ──────────────────────────────────── */}
      <section className="bg-[#FDFAF8] py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-12">
            <p className="text-xs tracking-[0.3em] uppercase text-[#C9A84C] mb-2">Just In</p>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl text-[#3a3a3a]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              New Arrivals
            </h2>
            <div className="mt-4 mx-auto w-16 h-0.5 bg-[#F4B8C1] rounded-full" />
          </div>

          {/* 5-column product grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* View all */}
          <div className="text-center mt-12">
            <Link
              href="/shop"
              className="inline-block px-10 py-3 text-sm tracking-widest uppercase font-semibold border-2 border-[#C9A84C] text-[#C9A84C] rounded-full hover:bg-[#C9A84C] hover:text-white transition-colors duration-200"
            >
              View All
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
