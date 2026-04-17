import ShopGrid from "./ShopGrid";

export const metadata = {
  title: "Shop | Carts & Charm",
  description: "Browse curated Southern clothing, jewelry, bags, and accessories from Carts & Charm — Peachtree City's favorite boutique.",
};

export default function ShopPage() {
  return (
    <div className="min-h-screen bg-[#FDFAF8]">
      {/* Page header */}
      <div
        className="relative py-14 text-center overflow-hidden"
        style={{
          background: "linear-gradient(160deg, #fdf0f2 0%, #FDFAF8 70%)",
          borderBottom: "1px solid #F4B8C1",
        }}
      >
        {/* Decorative blob */}
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#F4B8C1]/15 -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-40 h-40 rounded-full bg-[#C9A84C]/8 translate-y-1/2 -translate-x-1/3 pointer-events-none" />

        <p className="relative text-xs tracking-[0.3em] uppercase text-[#C9A84C] mb-2">
          Peachtree City, GA
        </p>
        <h1
          className="relative text-5xl sm:text-6xl text-[#3a3a3a]"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          The Shop
        </h1>
        <div className="relative mt-4 mx-auto w-12 h-0.5 bg-[#F4B8C1] rounded-full" />
      </div>

      <ShopGrid />
    </div>
  );
}
