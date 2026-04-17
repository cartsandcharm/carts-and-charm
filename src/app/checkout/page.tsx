import type { Metadata } from "next";
import CheckoutForm from "./CheckoutForm";

export const metadata: Metadata = {
  title: "Checkout | Carts & Charm",
  description: "Complete your order from Carts & Charm.",
};

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-[#FDFAF8]">
      {/* Page header */}
      <div
        className="py-10 text-center"
        style={{
          background: "linear-gradient(160deg, #fdf0f2 0%, #FDFAF8 70%)",
          borderBottom: "1px solid #F4B8C1",
        }}
      >
        <p className="text-xs tracking-[0.3em] uppercase text-[#C9A84C] mb-2">Almost there</p>
        <h1
          className="text-4xl sm:text-5xl text-[#3a3a3a]"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Checkout
        </h1>
        <div className="mt-3 mx-auto w-10 h-0.5 bg-[#F4B8C1] rounded-full" />
      </div>

      {/* Form */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <CheckoutForm />
      </div>
    </div>
  );
}
