import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import products, { SIZED_CATEGORIES } from "@/data/products";
import AddToCartSection from "./AddToCartSection";
import ProductCard from "@/components/ProductCard";
import type { Metadata } from "next";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  if (!product) return { title: "Product Not Found | Carts & Charm" };
  return {
    title: `${product.name} | Carts & Charm`,
    description: product.shortDescription,
  };
}

const badgeColors: Record<string, string> = {
  New: "bg-[#F4B8C1] text-[#3a3a3a]",
  "Best Seller": "bg-[#C9A84C] text-white",
  "Low Stock": "bg-[#e8c4a0] text-[#3a3a3a]",
};

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  if (!product) notFound();

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 5);

  const needsSize = SIZED_CATEGORIES.has(product.category);

  return (
    <div className="min-h-screen bg-[#FDFAF8]">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <nav className="flex items-center gap-2 text-xs text-[#7a6e6e]">
          <Link href="/" className="hover:text-[#C9A84C] transition-colors">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[#C9A84C] transition-colors">Shop</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[#C9A84C] transition-colors">{product.category}</Link>
          <span>/</span>
          <span className="text-[#3a3a3a] truncate max-w-[160px]">{product.name}</span>
        </nav>
      </div>

      {/* Main layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#fdf0f2] shadow-md">
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
              {product.badge && (
                <span
                  className={`absolute top-4 left-4 text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full shadow-sm ${badgeColors[product.badge]}`}
                >
                  {product.badge}
                </span>
              )}
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-full bg-[#F4B8C1]/20 blur-2xl pointer-events-none -z-10" />
          </div>

          {/* Details */}
          <div className="flex flex-col gap-6 lg:pt-4">
            <p className="text-xs tracking-[0.25em] uppercase text-[#C9A84C] font-semibold">
              {product.category}
            </p>

            <h1
              className="text-4xl sm:text-5xl text-[#3a3a3a] leading-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {product.name}
            </h1>

            <p
              className="text-3xl font-semibold text-[#C9A84C]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              ${(product.price / 100).toFixed(2)}
            </p>

            <div className="w-12 h-0.5 bg-[#F4B8C1] rounded-full" />

            <p className="text-[#7a6e6e] leading-relaxed text-base">{product.shortDescription}</p>

            <ul className="text-sm text-[#7a6e6e] space-y-1.5">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F4B8C1] flex-shrink-0" />
                Boutique quality, Peachtree City, GA
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F4B8C1] flex-shrink-0" />
                {needsSize ? "Available in XS – XL" : "One size fits most"}
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F4B8C1] flex-shrink-0" />
                Ships within 2–3 business days
              </li>
            </ul>

            <AddToCartSection product={product} />

            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-xs tracking-widest uppercase text-[#7a6e6e] hover:text-[#C9A84C] transition-colors mt-2"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
              Back to Shop
            </Link>
          </div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section className="mt-16 py-14 px-4 sm:px-6 lg:px-8 border-t border-[#F4B8C1]/30">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-10">
              <p className="text-xs tracking-[0.3em] uppercase text-[#C9A84C] mb-1">You May Also Love</p>
              <h2
                className="text-3xl text-[#3a3a3a]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                More in {product.category}
              </h2>
              <div className="mt-3 mx-auto w-10 h-0.5 bg-[#F4B8C1] rounded-full" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
