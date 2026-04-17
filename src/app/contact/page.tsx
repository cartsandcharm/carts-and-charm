import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact | Carts & Charm",
  description: "Get in touch with Carts & Charm — Peachtree City's favorite Southern boutique.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#FDFAF8]">
      {/* Header */}
      <div
        className="relative py-14 text-center overflow-hidden"
        style={{
          background: "linear-gradient(160deg, #fdf0f2 0%, #FDFAF8 70%)",
          borderBottom: "1px solid #F4B8C1",
        }}
      >
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#F4B8C1]/15 -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <p className="relative text-xs tracking-[0.3em] uppercase text-[#C9A84C] mb-2">
          We&apos;d love to hear from you
        </p>
        <h1
          className="relative text-5xl sm:text-6xl text-[#3a3a3a]"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Contact Us
        </h1>
        <div className="relative mt-4 mx-auto w-12 h-0.5 bg-[#F4B8C1] rounded-full" />
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 flex flex-col gap-10">
        {/* Contact details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div className="flex flex-col gap-2">
            <h3
              className="text-lg text-[#3a3a3a]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Email Us
            </h3>
            <a
              href="mailto:hello@cartsandcharm.com"
              className="text-sm text-[#7a6e6e] hover:text-[#C9A84C] transition-colors"
            >
              hello@cartsandcharm.com
            </a>
          </div>
          <div className="flex flex-col gap-2">
            <h3
              className="text-lg text-[#3a3a3a]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Find Us
            </h3>
            <p className="text-sm text-[#7a6e6e]">Peachtree City, GA 30269</p>
          </div>
        </div>

        <div className="w-full h-px bg-[#F4B8C1]/40" />

        <ContactForm />
      </div>
    </div>
  );
}
