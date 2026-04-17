"use client";

import { useState, useMemo } from "react";
import ProductCard from "@/components/ProductCard";
import products from "@/data/products";

const CATEGORY_ORDER = [
  "All",
  "Dresses",
  "Tops",
  "Bottoms",
  "Hats & Visors",
  "Bags & Totes",
  "Jewelry",
  "Sunglasses",
  "Belts",
  "Scarves",
  "Shoes",
];

export default function ShopGrid() {
  const [active, setActive] = useState("All");

  const categories = useMemo(() => {
    const present = new Set(products.map((p) => p.category));
    return CATEGORY_ORDER.filter((c) => c === "All" || present.has(c));
  }, []);

  const filtered = useMemo(
    () => (active === "All" ? products : products.filter((p) => p.category === active)),
    [active]
  );

  return (
    <>
      {/* Filter bar — sticky below the combined header (36px banner + 64px navbar = 100px) */}
      <div
        className="sticky z-30 bg-[#FDFAF8]/95 backdrop-blur-sm border-b border-[#F4B8C1]/30 py-3 px-4 sm:px-6 lg:px-8"
        style={{ top: "var(--header-height, 6.25rem)" }}
      >
        <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto scrollbar-hide pb-0.5">
          {categories.map((cat) => {
            const isActive = cat === active;
            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={[
                  "flex-shrink-0 px-4 py-1.5 rounded-full text-xs tracking-widest uppercase font-semibold transition-all duration-200",
                  isActive
                    ? "bg-[#C9A84C] text-white shadow-sm"
                    : "border border-[#F4B8C1] text-[#7a6e6e] hover:border-[#C9A84C] hover:text-[#C9A84C]",
                ].join(" ")}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <p className="text-xs tracking-widest uppercase text-[#7a6e6e] mb-6">
          {filtered.length} {filtered.length === 1 ? "item" : "items"}
          {active !== "All" && (
            <>
              {" "}in <span className="text-[#C9A84C]">{active}</span>
            </>
          )}
        </p>

        <div
          key={active}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5 animate-fade-in"
        >
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-24 text-center text-[#7a6e6e]">
            <p className="text-2xl mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
              Nothing here yet.
            </p>
            <p className="text-sm">Check back soon — new arrivals are always on the way.</p>
          </div>
        )}
      </div>
    </>
  );
}
