import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Order Confirmed | Carts & Charm",
};

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect_status?: string; payment_intent?: string }>;
}) {
  const { redirect_status, payment_intent } = await searchParams;

  const succeeded = redirect_status === "succeeded";
  const processing = redirect_status === "processing";

  // Shorten the PI id for display (pi_3abc... → #3ABC)
  const orderRef = payment_intent
    ? "#" + payment_intent.replace("pi_", "").slice(0, 8).toUpperCase()
    : null;

  if (!succeeded && !processing) {
    return (
      <div className="min-h-screen bg-[#FDFAF8] flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center py-16 flex flex-col items-center gap-6">
          <div className="w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center">
            <svg className="w-8 h-8 text-rose-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
            </svg>
          </div>
          <div>
            <h1
              className="text-3xl text-[#3a3a3a] mb-2"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Something went wrong
            </h1>
            <p className="text-[#7a6e6e] text-sm leading-relaxed">
              Your payment was not completed. No charges were made.
            </p>
          </div>
          <Link
            href="/checkout"
            className="px-8 py-3 bg-[#C9A84C] text-white text-xs tracking-widest uppercase font-bold rounded-full hover:bg-[#a8892e] transition-colors"
          >
            Try Again
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFAF8] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center py-16 flex flex-col items-center gap-6">
        {/* Checkmark */}
        <div className="relative">
          <div className="w-20 h-20 rounded-full bg-[#F4B8C1]/30 flex items-center justify-center">
            <div className="w-14 h-14 rounded-full bg-[#C9A84C] flex items-center justify-center shadow-md">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
          </div>
          {/* Decorative rings */}
          <div className="absolute inset-0 rounded-full border-2 border-[#F4B8C1]/40 scale-110 pointer-events-none" />
          <div className="absolute inset-0 rounded-full border border-[#F4B8C1]/20 scale-125 pointer-events-none" />
        </div>

        {/* Heading */}
        <div>
          <p className="text-xs tracking-[0.3em] uppercase text-[#C9A84C] mb-2">
            {processing ? "Almost done" : "Thank you!"}
          </p>
          <h1
            className="text-4xl text-[#3a3a3a] mb-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {processing ? "Order Processing" : "Order Confirmed!"}
          </h1>
          <p className="text-[#7a6e6e] text-sm leading-relaxed max-w-xs mx-auto">
            {processing
              ? "Your payment is being processed. We'll send a confirmation email once it clears."
              : "Your order is on its way to charming you. A confirmation email is headed to your inbox."}
          </p>
        </div>

        {/* Order ref */}
        {orderRef && (
          <div className="bg-[#fdf8f9] border border-[#F4B8C1]/40 rounded-xl px-6 py-4 w-full">
            <p className="text-xs tracking-widest uppercase text-[#7a6e6e] mb-1">Order Reference</p>
            <p
              className="text-xl text-[#C9A84C] font-semibold"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {orderRef}
            </p>
          </div>
        )}

        {/* Details */}
        <div className="text-sm text-[#7a6e6e] flex flex-col gap-2 text-left w-full">
          {[
            "Estimated delivery: 3–5 business days",
            "Free returns within 30 days",
            "Questions? Email hello@cartsandcharm.com",
          ].map((line) => (
            <p key={line} className="flex items-start gap-2">
              <span className="text-[#C9A84C] mt-0.5 flex-shrink-0">✦</span>
              {line}
            </p>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full mt-2">
          <Link
            href="/shop"
            className="flex-1 text-center py-3 bg-[#C9A84C] text-white text-xs tracking-widest uppercase font-bold rounded-full hover:bg-[#a8892e] transition-colors"
          >
            Continue Shopping
          </Link>
          <Link
            href="/"
            className="flex-1 text-center py-3 border border-[#F4B8C1] text-[#7a6e6e] text-xs tracking-widest uppercase font-semibold rounded-full hover:border-[#C9A84C] hover:text-[#C9A84C] transition-colors"
          >
            Back Home
          </Link>
        </div>
      </div>
    </div>
  );
}
