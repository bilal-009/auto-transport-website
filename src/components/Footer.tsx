import Link from "next/link";
import { Truck, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t border-[rgba(255,255,255,0.06)]">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[rgba(0,0,0,0.5)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Truck className="w-7 h-7 text-primary" />
              <span
                className="text-xl font-bold gradient-text tracking-wider"
                style={{ fontFamily: "var(--font-display)" }}
              >
                HAULIX
              </span>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed">
              Precision Shipping. Nationwide Reach. America&apos;s most trusted auto
              transport company delivering vehicles safely across all 50 states.
            </p>
            <div className="flex gap-4 pt-2">
              {["twitter", "facebook", "instagram", "linkedin"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded-full border border-[rgba(255,255,255,0.1)] flex items-center justify-center text-text-muted hover:text-primary hover:border-primary/30 transition-all duration-300"
                  aria-label={social}
                >
                  <span className="text-xs uppercase">{social[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-text-primary font-semibold mb-4" style={{ fontFamily: "var(--font-display)" }}>
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/#services", label: "Services" },
                { href: "/#how-it-works", label: "How It Works" },
                { href: "/#quote", label: "Get a Quote" },
                { href: "/#testimonials", label: "Testimonials" },
                { href: "/#faq", label: "FAQ" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-secondary text-sm hover:text-primary transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-text-primary font-semibold mb-4" style={{ fontFamily: "var(--font-display)" }}>
              Our Services
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/car-shipping", label: "Car Shipping" },
                { href: "/auto-transport", label: "Auto Transport" },
                { href: "/vehicle-transport", label: "Vehicle Transport" },
                { href: "/for-individuals", label: "For Individuals" },
                { href: "/for-businesses", label: "For Businesses" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-secondary text-sm hover:text-primary transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-text-primary font-semibold mb-4" style={{ fontFamily: "var(--font-display)" }}>
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-text-secondary text-sm">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <span>1-800-555-HAUL</span>
              </li>
              <li className="flex items-center gap-3 text-text-secondary text-sm">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <span>info@haulix.com</span>
              </li>
              <li className="flex items-start gap-3 text-text-secondary text-sm">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>Nationwide Service<br />All 50 States</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-[rgba(255,255,255,0.06)]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-text-muted text-xs">
              © {new Date().getFullYear()} Haulix Auto Transport. All rights reserved.
            </p>
            <div className="flex gap-6">
              {["Privacy Policy", "Terms of Service", "Sitemap"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-text-muted text-xs hover:text-primary transition-colors duration-300"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
          {/* SEO content */}
          <p className="mt-6 text-text-muted/50 text-[10px] leading-relaxed max-w-4xl">
            Haulix provides premium car shipping and auto transport services
            nationwide. Whether you need open transport, enclosed transport,
            door-to-door delivery, or expedited shipping, our reliable auto
            transport company handles it all. Serving all 50 states with fully
            insured vehicle transport services.
          </p>
        </div>
      </div>
    </footer>
  );
}
