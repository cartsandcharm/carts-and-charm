import type { Metadata } from "next";
import "./globals.css";
import AnnouncementBanner from "@/components/AnnouncementBanner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import { CartProvider } from "@/context/CartContext";

export const metadata: Metadata = {
  title: "Carts & Charm | Southern Boutique in Peachtree City, GA",
  description:
    "A feminine Southern boutique inspired by the golf cart lifestyle of Peachtree City, GA. Shop curated clothing, accessories, and gifts with charm.",
  keywords: ["boutique", "Peachtree City", "golf cart", "Southern fashion", "women's clothing"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col antialiased">
        <CartProvider>
          {/* Sticky header: announcement banner (36px) + navbar (64px) = 100px total */}
          <div className="sticky top-0 z-50">
            <AnnouncementBanner />
            <Navbar />
          </div>
          <main className="flex-1">{children}</main>
          <Footer />
          {/* Cart drawer rendered at root so it overlays everything */}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
