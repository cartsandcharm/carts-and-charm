"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { SIZED_CATEGORIES } from "@/data/products";
import type { Product } from "@/data/products";

const SIZES = ["XS", "S", "M", "L", "XL"] as const;

export default function AddToCartSection({ product }: { product: Product }) {
  const { addItem } = useCart();
  const needsSize = SIZED_CATEGORIES.has(product.category);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState(false);

  const handleAdd = () => {
    if (needsSize && !selectedSize) {
      setError(true);
      setTimeout(() => setError(false), 2000);
      return;
    }
    addItem({
      id: needsSize ? `${product.id}-${selectedSize}` : product.id,
      name: needsSize ? `${product.name} (${selectedSize})` : product.name,
      price: product.price,
      image: product.imageUrl,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Size selector */}
      {needsSize && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs tracking-widest uppercase text-[#7a6e6e] font-semibold">
              Select Size
            </p>
            {error && (
              <p className="text-xs text-rose-400 italic">Please select a size</p>
            )}
          </div>
          <div className="flex gap-2 flex-wrap">
            {SIZES.map((size) => {
              const isSelected = selectedSize === size;
              return (
                <button
                  key={size}
                  onClick={() => { setSelectedSize(size); setError(false); }}
                  className={[
                    "w-11 h-11 rounded-full text-xs font-bold tracking-wider transition-all duration-200 border-2",
                    isSelected
                      ? "bg-[#C9A84C] border-[#C9A84C] text-white shadow-md scale-105"
                      : error
                      ? "border-rose-300 text-[#7a6e6e] hover:border-[#C9A84C] hover:text-[#C9A84C]"
                      : "border-[#F4B8C1] text-[#7a6e6e] hover:border-[#C9A84C] hover:text-[#C9A84C]",
                  ].join(" ")}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Add to cart */}
      <button
        onClick={handleAdd}
        className={[
          "relative w-full py-4 rounded-full text-sm tracking-widest uppercase font-bold transition-all duration-300 overflow-hidden",
          added
            ? "bg-[#a8892e] text-white scale-[0.98]"
            : "bg-[#C9A84C] text-white hover:bg-[#a8892e] hover:shadow-lg active:scale-[0.97]",
        ].join(" ")}
      >
        <span className={`transition-all duration-300 ${added ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"}`}>
          Add to Cart
        </span>
        {added && (
          <span className="absolute inset-0 flex items-center justify-center text-sm tracking-widest uppercase font-bold">
            Added ✓
          </span>
        )}
      </button>

      <p className="text-xs text-[#7a6e6e] text-center">
        Free shipping on orders over $75 &nbsp;·&nbsp; Easy returns within 30 days
      </p>
    </div>
  );
}
