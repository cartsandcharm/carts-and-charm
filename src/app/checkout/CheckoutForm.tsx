"use client";

import { useState, useEffect, FormEvent } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import type { CartItem } from "@/context/CartContext";

// Initialise Stripe once at module level
const stripePromise = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  ? loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
  : null;

// ── Stripe appearance matching brand ──────────────────────────────────────────
const STRIPE_APPEARANCE = {
  theme: "stripe" as const,
  variables: {
    colorPrimary: "#C9A84C",
    colorBackground: "#ffffff",
    colorText: "#3a3a3a",
    colorDanger: "#e53e3e",
    fontFamily: "Lato, sans-serif",
    borderRadius: "8px",
    spacingUnit: "4px",
  },
  rules: {
    ".Input": { border: "1px solid #F4B8C1", boxShadow: "none" },
    ".Input:focus": { border: "1px solid #C9A84C", boxShadow: "none" },
    ".Label": { color: "#7a6e6e", fontWeight: "400", letterSpacing: "0.1em", textTransform: "uppercase", fontSize: "11px" },
  },
};

// ── Order summary sidebar ─────────────────────────────────────────────────────
function OrderSummary({ items, totalPrice }: { items: CartItem[]; totalPrice: number }) {
  const shippingFree = totalPrice >= 7500;

  return (
    <div className="bg-[#fdf8f9] rounded-2xl border border-[#F4B8C1]/40 p-5 flex flex-col gap-4">
      <h3
        className="text-base text-[#3a3a3a]"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        Order Summary
      </h3>

      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <div key={item.id} className="flex gap-3 items-start">
            <div className="relative w-12 h-14 flex-shrink-0 rounded-md overflow-hidden bg-[#fdf0f2]">
              {item.image ? (
                <Image src={item.image} alt={item.name} fill sizes="48px" className="object-cover" />
              ) : (
                <div className="w-full h-full bg-[#F4B8C1]/20" />
              )}
              <span className="absolute -top-1 -right-1 bg-[#C9A84C] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {item.quantity}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-[#3a3a3a] leading-snug line-clamp-2">{item.name}</p>
              <p className="text-xs text-[#7a6e6e] mt-0.5">
                ${(item.price / 100).toFixed(2)} × {item.quantity}
              </p>
            </div>
            <p className="text-xs font-semibold text-[#3a3a3a] flex-shrink-0">
              ${((item.price * item.quantity) / 100).toFixed(2)}
            </p>
          </div>
        ))}
      </div>

      <div className="border-t border-[#F4B8C1]/40 pt-3 flex flex-col gap-2">
        <div className="flex justify-between text-sm">
          <span className="text-[#7a6e6e]">Subtotal</span>
          <span className="text-[#3a3a3a]">${(totalPrice / 100).toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-[#7a6e6e]">Shipping</span>
          <span className={shippingFree ? "text-[#C9A84C] font-semibold" : "text-[#7a6e6e]"}>
            {shippingFree ? "Free" : "Calculated"}
          </span>
        </div>
        <div className="flex justify-between text-base font-semibold border-t border-[#F4B8C1]/40 pt-2 mt-1">
          <span
            className="text-[#3a3a3a]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Total
          </span>
          <span className="text-[#C9A84C]">${(totalPrice / 100).toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}

// ── Input helper ──────────────────────────────────────────────────────────────
function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[11px] tracking-widest uppercase text-[#7a6e6e]">{label}</label>
      {children}
    </div>
  );
}

const inputCls =
  "w-full px-4 py-2.5 rounded-lg border border-[#F4B8C1] bg-white text-sm text-[#3a3a3a] placeholder:text-[#7a6e6e]/40 focus:outline-none focus:border-[#C9A84C] transition-colors";

// ── Inner payment form (must be inside <Elements>) ────────────────────────────
function PaymentForm({
  items,
  totalPrice,
  clearCart,
}: {
  items: CartItem[];
  totalPrice: number;
  clearCart: () => void;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zip: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const set = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    setSubmitting(true);
    setSubmitError("");

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/checkout/success`,
        payment_method_data: {
          billing_details: {
            name: form.name,
            email: form.email,
            address: {
              line1: form.address,
              city: form.city,
              state: form.state,
              postal_code: form.zip,
              country: "US",
            },
          },
        },
      },
      redirect: "if_required",
    });

    if (error) {
      setSubmitError(error.message ?? "Payment failed. Please try again.");
      setSubmitting(false);
      return;
    }

    if (paymentIntent?.status === "succeeded" || paymentIntent?.status === "processing") {
      clearCart();
      router.push(
        `/checkout/success?redirect_status=${paymentIntent.status}&payment_intent=${paymentIntent.id}`
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      {/* Contact */}
      <div className="flex flex-col gap-4">
        <h3
          className="text-lg text-[#3a3a3a]"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Contact Information
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Full Name">
            <input
              type="text"
              required
              placeholder="Jane Smith"
              value={form.name}
              onChange={set("name")}
              className={inputCls}
            />
          </Field>
          <Field label="Email">
            <input
              type="email"
              required
              placeholder="jane@example.com"
              value={form.email}
              onChange={set("email")}
              className={inputCls}
            />
          </Field>
        </div>
      </div>

      {/* Shipping */}
      <div className="flex flex-col gap-4">
        <h3
          className="text-lg text-[#3a3a3a]"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Shipping Address
        </h3>
        <Field label="Street Address">
          <input
            type="text"
            required
            placeholder="123 Cart Path Lane"
            value={form.address}
            onChange={set("address")}
            className={inputCls}
          />
        </Field>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <Field label="City">
            <input
              type="text"
              required
              placeholder="Peachtree City"
              value={form.city}
              onChange={set("city")}
              className={inputCls}
            />
          </Field>
          <Field label="State">
            <input
              type="text"
              required
              placeholder="GA"
              maxLength={2}
              value={form.state}
              onChange={set("state")}
              className={inputCls}
            />
          </Field>
          <Field label="ZIP Code">
            <input
              type="text"
              required
              placeholder="30269"
              maxLength={10}
              value={form.zip}
              onChange={set("zip")}
              className={`${inputCls} col-span-2 sm:col-span-1`}
            />
          </Field>
        </div>
      </div>

      {/* Payment */}
      <div className="flex flex-col gap-4">
        <h3
          className="text-lg text-[#3a3a3a]"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Payment
        </h3>
        <div className="p-4 rounded-xl border border-[#F4B8C1]/60 bg-white">
          <PaymentElement
            options={{
              layout: "tabs",
              fields: { billingDetails: { name: "never", email: "never" } },
            }}
          />
        </div>
        <p className="text-xs text-[#7a6e6e] flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5 text-[#C9A84C]" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
          </svg>
          Payments are secure and encrypted via Stripe.
          {process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?.startsWith("pk_test") && (
            <span className="ml-1 text-[#C9A84C] font-semibold">
              Test mode — use card 4242 4242 4242 4242
            </span>
          )}
        </p>
      </div>

      {/* Error */}
      {submitError && (
        <div className="px-4 py-3 rounded-lg bg-rose-50 border border-rose-200 text-sm text-rose-600">
          {submitError}
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={!stripe || !elements || submitting}
        className="w-full py-4 bg-[#C9A84C] text-white text-sm tracking-widest uppercase font-bold rounded-full hover:bg-[#a8892e] transition-colors duration-200 shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {submitting ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Processing…
          </span>
        ) : (
          `Pay $${(totalPrice / 100).toFixed(2)}`
        )}
      </button>
    </form>
  );
}

// ── Main export ───────────────────────────────────────────────────────────────
export default function CheckoutForm() {
  const { items, totalPrice, clearCart } = useCart();
  const [clientSecret, setClientSecret] = useState("");
  const [piError, setPiError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (items.length === 0) {
      setLoading(false);
      return;
    }

    fetch("/api/stripe/payment-intent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: totalPrice }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.error) throw new Error(data.error);
        setClientSecret(data.clientSecret);
      })
      .catch((err: Error) => setPiError(err.message))
      .finally(() => setLoading(false));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Empty cart
  if (!loading && items.length === 0) {
    return (
      <div className="text-center py-20">
        <p
          className="text-2xl text-[#3a3a3a] mb-3"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Your cart is empty
        </p>
        <p className="text-[#7a6e6e] mb-6 text-sm">Add some charm before checking out.</p>
        <Link
          href="/shop"
          className="inline-block px-8 py-3 bg-[#C9A84C] text-white text-xs tracking-widest uppercase font-bold rounded-full hover:bg-[#a8892e] transition-colors"
        >
          Shop Now
        </Link>
      </div>
    );
  }

  // Loading skeleton
  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <svg className="w-8 h-8 text-[#C9A84C] animate-spin" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      </div>
    );
  }

  // Stripe config error
  if (piError || !stripePromise) {
    return (
      <div className="text-center py-16 px-4">
        <p className="text-[#3a3a3a] font-semibold mb-2">Unable to load checkout</p>
        <p className="text-sm text-[#7a6e6e]">
          {piError || "Stripe is not configured. Add your publishable key to .env.local."}
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start">
      {/* Order summary — top on mobile, sticky right on desktop */}
      <div className="w-full lg:w-80 xl:w-96 flex-shrink-0 order-first lg:order-last lg:sticky lg:top-[6.5rem]">
        <OrderSummary items={items} totalPrice={totalPrice} />
      </div>

      {/* Form */}
      <div className="flex-1 min-w-0">
        {clientSecret && (
          <Elements
            stripe={stripePromise}
            options={{ clientSecret, appearance: STRIPE_APPEARANCE }}
          >
            <PaymentForm items={items} totalPrice={totalPrice} clearCart={clearCart} />
          </Elements>
        )}
      </div>
    </div>
  );
}
