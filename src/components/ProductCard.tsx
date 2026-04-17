"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/data/products";

const badgeColors: Record<string, string> = {
  New: "bg-[#F4B8C1] text-[#3a3a3a]",
  "Best Seller": "bg-[#C9A84C] text-white",
  "Low Stock": "bg-[#e8c4a0] text-[#3a3a3a]",
};

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const cardRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    el.classList.add("card-reveal");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleAdd = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.imageUrl,
    });
  };

  return (
    <article
      ref={cardRef}
      className="group flex flex-col bg-[#FDFAF8] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 border border-[#F4B8C1]/20"
    >
      {/* Image */}
      <Link href={`/shop/${product.id}`} className="relative block overflow-hidden aspect-[4/5]">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span
            className={`absolute top-2 left-2 text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full ${badgeColors[product.badge]}`}
          >
            {product.badge}
          </span>
        )}
      </Link>

      {/* Info */}
      <div className="flex flex-col flex-1 p-3 gap-2">
        <p className="text-[10px] tracking-widest uppercase text-[#7a6e6e]">{product.category}</p>
        <Link href={`/shop/${product.id}`}>
          <h3
            className="text-sm leading-snug text-[#3a3a3a] hover:text-[#C9A84C] transition-colors line-clamp-2"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {product.name}
          </h3>
        </Link>
        <p className="text-sm font-semibold text-[#C9A84C] mt-auto">
          ${(product.price / 100).toFixed(2)}
        </p>
        <button
          onClick={handleAdd}
          className="mt-1 w-full py-1.5 text-xs tracking-widest uppercase font-semibold border border-[#C9A84C] text-[#C9A84C] rounded-full hover:bg-[#C9A84C] hover:text-white transition-colors duration-200"
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}
