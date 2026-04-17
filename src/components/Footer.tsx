import Link from "next/link";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{
        background: "linear-gradient(160deg, #fdf0f2 0%, #FDFAF8 50%, #fef8ee 100%)",
        borderTop: "1px solid #F4B8C1",
      }}
    >
      {/* Decorative background circles */}
      <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-[#F4B8C1]/10 -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-[#C9A84C]/8 translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-[#F4B8C1]/40">
          {/* Brand + tagline */}
          <div className="flex flex-col gap-3">
            <h3
              className="text-2xl font-semibold text-[#C9A84C]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Carts &amp; Charm
            </h3>
            <p
              className="text-base italic text-[#7a6e6e] leading-relaxed"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              &ldquo;Southern grace, one cart path at a time.&rdquo;
            </p>
            <p className="text-xs tracking-widest uppercase text-[#C9A84C] mt-1">
              Peachtree City, GA
            </p>

            {/* Instagram */}
            <a
              href="https://instagram.com/cartsandcharm"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow us on Instagram"
              className="mt-3 inline-flex items-center gap-2 text-sm text-[#7a6e6e] hover:text-[#C9A84C] transition-colors group"
            >
              <span className="p-1.5 rounded-full border border-[#F4B8C1] group-hover:border-[#C9A84C] group-hover:bg-[#C9A84C]/5 transition-colors">
                <InstagramIcon className="w-4 h-4" />
              </span>
              @cartsandcharm
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h4
              className="text-xs tracking-[0.2em] uppercase text-[#C9A84C] mb-4 font-semibold"
            >
              Explore
            </h4>
            <ul className="space-y-2.5">
              {[
                { href: "/", label: "Home" },
                { href: "/shop", label: "Shop" },
                { href: "/about", label: "About" },
                { href: "/cart", label: "Cart" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-[#7a6e6e] hover:text-[#C9A84C] transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-[#C9A84C] mb-4 font-semibold">
              Say Hello
            </h4>
            <div className="space-y-2 text-sm text-[#7a6e6e] leading-relaxed">
              <p>Peachtree City, GA 30269</p>
              <a
                href="mailto:hello@cartsandcharm.com"
                className="block hover:text-[#C9A84C] transition-colors"
              >
                hello@cartsandcharm.com
              </a>
            </div>

            {/* Divider dot row */}
            <div className="mt-6 flex gap-1.5">
              {["bg-[#F4B8C1]", "bg-[#C9A84C]", "bg-[#F4B8C1]"].map((c, i) => (
                <span key={i} className={`w-1.5 h-1.5 rounded-full ${c}`} />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#7a6e6e]/70">
          <p>&copy; {new Date().getFullYear()} Carts &amp; Charm. All rights reserved.</p>
          <p className="italic" style={{ fontFamily: "'Playfair Display', serif" }}>
            Made with charm in Peachtree City.
          </p>
        </div>
      </div>
    </footer>
  );
}
