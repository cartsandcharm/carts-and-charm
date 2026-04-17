"use client";

import Image from "next/image";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import type { CartItem } from "@/context/CartContext";

function QuantityButton({
  onClick,
  children,
  label,
}: {
  onClick: () => void;
  children: React.ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="w-7 h-7 rounded-full border border-[#F4B8C1] text-[#7a6e6e] flex items-center justify-center text-base leading-none hover:border-[#C9A84C] hover:text-[#C9A84C] transition-colors"
    >
      {children}
    </button>
  );
}

function CartDrawerItem({ item }: { item: CartItem }) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="flex gap-3 py-4 border-b border-[#F4B8C1]/30 last:border-0">
      {/* Thumbnail */}
      <div className="relative w-16 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-[#fdf0f2]">
        {item.image ? (
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="64px"
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full bg-[#F4B8C1]/20 flex items-center justify-center">
            <span className="text-[#C9A84C] text-xs">✦</span>
          </div>
        )}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0 flex flex-col gap-1">
        <p
          className="text-sm text-[#3a3a3a] leading-snug line-clamp-2"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {item.name}
        </p>
        <p className="text-sm font-semibold text-[#C9A84C]">
          ${(item.price / 100).toFixed(2)}
        </p>

        {/* Qty controls */}
        <div className="flex items-center gap-2 mt-1">
          <QuantityButton
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            label="Decrease quantity"
          >
            −
          </QuantityButton>
          <span className="w-5 text-center text-sm text-[#3a3a3a] tabular-nums">
            {item.quantity}
          </span>
          <QuantityButton
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            label="Increase quantity"
          >
            +
          </QuantityButton>
        </div>
      </div>

      {/* Item subtotal + remove */}
      <div className="flex flex-col items-end justify-between flex-shrink-0">
        <button
          onClick={() => removeItem(item.id)}
          aria-label="Remove item"
          className="text-[#7a6e6e]/50 hover:text-rose-400 transition-colors text-lg leading-none"
        >
          ×
        </button>
        <p className="text-xs text-[#7a6e6e] tabular-nums">
          ${((item.price * item.quantity) / 100).toFixed(2)}
        </p>
      </div>
    </div>
  );
}

export default function CartDrawer() {
  const { items, totalItems, totalPrice, isCartOpen, closeCart } = useCart();
  const router = useRouter();

  // Lock body scroll when open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isCartOpen]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [closeCart]);

  const handleCheckout = () => {
    closeCart();
    router.push("/checkout");
  };

  const FREE_SHIPPING_THRESHOLD = 7500; // $75.00
  const shippingFree = totalPrice >= FREE_SHIPPING_THRESHOLD;
  const amountToFreeShipping = FREE_SHIPPING_THRESHOLD - totalPrice;

  return (
    <>
      {/* Backdrop */}
      <div
        className={[
          "fixed inset-0 bg-black/40 z-[60] transition-opacity duration-300",
          isCartOpen ? "opacity-100" : "opacity-0 pointer-events-none",
        ].join(" ")}
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={[
          "fixed top-0 right-0 h-full w-full max-w-sm bg-[#FDFAF8] z-[70] flex flex-col shadow-2xl",
          "transition-transform duration-300 ease-in-out",
          isCartOpen ? "translate-x-0" : "translate-x-full",
        ].join(" ")}
      >
        {/* ── Header ── */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#F4B8C1]/40 flex-shrink-0">
          <div>
            <h2
              className="text-xl text-[#3a3a3a]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Your Cart
            </h2>
            {totalItems > 0 && (
              <p className="text-xs text-[#7a6e6e] mt-0.5">
                {totalItems} {totalItems === 1 ? "item" : "items"}
              </p>
            )}
          </div>
          <button
            onClick={closeCart}
            className="p-1.5 text-[#7a6e6e] hover:text-[#3a3a3a] transition-colors rounded-full hover:bg-[#F4B8C1]/20"
            aria-label="Close cart"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* ── Item list ── */}
        <div className="flex-1 overflow-y-auto px-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center py-16">
              <div className="w-16 h-16 rounded-full bg-[#F4B8C1]/20 flex items-center justify-center">
                <svg className="w-8 h-8 text-[#F4B8C1]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                </svg>
              </div>
              <div>
                <p
                  className="text-lg text-[#3a3a3a] mb-1"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Your cart is empty
                </p>
                <p className="text-sm text-[#7a6e6e]">
                  Add something charming to get started.
                </p>
              </div>
              <button
                onClick={closeCart}
                className="mt-2 px-6 py-2.5 text-xs tracking-widest uppercase font-semibold border border-[#C9A84C] text-[#C9A84C] rounded-full hover:bg-[#C9A84C] hover:text-white transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div>
              {items.map((item) => (
                <CartDrawerItem key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>

        {/* ── Footer ── */}
        {items.length > 0 && (
          <div className="flex-shrink-0 px-5 py-4 border-t border-[#F4B8C1]/40 bg-[#fdf8f9]">
            {/* Free shipping progress */}
            {!shippingFree && (
              <div className="mb-4">
                <p className="text-xs text-[#7a6e6e] mb-1.5">
                  Add{" "}
                  <span className="text-[#C9A84C] font-semibold">
                    ${(amountToFreeShipping / 100).toFixed(2)}
                  </span>{" "}
                  more for free shipping
                </p>
                <div className="h-1 bg-[#F4B8C1]/30 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#C9A84C] rounded-full transition-all duration-500"
                    style={{ width: `${Math.min((totalPrice / FREE_SHIPPING_THRESHOLD) * 100, 100)}%` }}
                  />
                </div>
              </div>
            )}

            {shippingFree && (
              <p className="text-xs text-[#C9A84C] font-semibold mb-4 flex items-center gap-1.5">
                <span>✓</span> You qualify for free shipping!
              </p>
            )}

            {/* Subtotal */}
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-[#7a6e6e]">Subtotal</span>
              <span className="text-sm font-semibold text-[#3a3a3a]">
                ${(totalPrice / 100).toFixed(2)}
              </span>
            </div>
            <div className="flex items-center justify-between mb-5">
              <span className="text-xs text-[#7a6e6e]">Shipping</span>
              <span className="text-xs text-[#7a6e6e]">
                {shippingFree ? "Free" : "Calculated at checkout"}
              </span>
            </div>

            {/* Checkout button */}
            <button
              onClick={handleCheckout}
              className="w-full py-3.5 bg-[#C9A84C] text-white text-sm tracking-widest uppercase font-bold rounded-full hover:bg-[#a8892e] transition-colors duration-200 shadow-sm"
            >
              Checkout — ${(totalPrice / 100).toFixed(2)}
            </button>

            <button
              onClick={closeCart}
              className="w-full mt-2.5 py-2 text-xs tracking-widest uppercase text-[#7a6e6e] hover:text-[#C9A84C] transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
