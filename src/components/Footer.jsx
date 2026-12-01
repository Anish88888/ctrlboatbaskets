import React from "react";
import {
  Sprout,
  MapPin,
  Phone,
  Mail,
  Clock3,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  ArrowRight,
  Leaf,
  Truck,
  ShieldCheck,
  Headphones,
  CreditCard,
} from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#" },
  { label: "Shop groceries", href: "#build-box" },
  { label: "Build Your Box", href: "#build-box" },
  { label: "About us", href: "#about" },
  { label: "Contact us", href: "#contact" },
];

const customerLinks = [
  { label: "My account", href: "#" },
  { label: "My cart", href: "#" },
  { label: "Delivery information", href: "#delivery" },
  { label: "Privacy policy", href: "#privacy" },
  { label: "Terms & conditions", href: "#terms" },
];

function FooterLink({ href, children }) {
  return (
    <a
      href={href}
      className="w-fit text-sm text-white/75 transition hover:translate-x-1 hover:text-white"
    >
      {children}
    </a>
  );
}

function FooterFeature({ icon, title, detail }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#b9e78a]">
        {icon}
      </span>
      <span>
        <strong className="block text-sm font-bold text-white">{title}</strong>
        <span className="text-xs text-white/65">{detail}</span>
      </span>
    </div>
  );
}

export default function Footer() {
  return (
    <footer id="contact" className="mt-10 bg-[#073d1b] text-white">
      <div className="border-b border-white/10">
        <div className="mx-auto grid max-w-[1500px] gap-6 px-5 py-7 sm:grid-cols-2 lg:grid-cols-4 lg:px-9">
          <FooterFeature
            icon={<Truck size={22} />}
            title="Free delivery"
            detail="On orders above ₹499"
          />
          <FooterFeature
            icon={<ShieldCheck size={22} />}
            title="Freshness guaranteed"
            detail="Handpicked quality products"
          />
          <FooterFeature
            icon={<Headphones size={22} />}
            title="Friendly support"
            detail="Here whenever you need us"
          />
          <FooterFeature
            icon={<CreditCard size={22} />}
            title="Secure payments"
            detail="Safe and simple checkout"
          />
        </div>
      </div>

      <div className="mx-auto grid max-w-[1500px] gap-10 px-5 py-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.25fr] lg:px-9">
        <div>
          <a href="#" className="inline-flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#16832b]">
              <Sprout size={31} strokeWidth={2.3} />
            </span>
            <span>
              <span className="block text-2xl font-extrabold tracking-tight">
                CultreBoat Basket
              </span>
              <span className="block text-[11px] tracking-wide text-white/65">
                GROCERIES · FRESHNESS · HAPPINESS
              </span>
            </span>
          </a>
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/70">
            Fresh food, happy homes. Bring home handpicked fruits, vegetables
            and everyday essentials with CultreBoat Basket.
          </p>
          <div className="mt-5 flex items-center gap-3">
            {[Facebook, Instagram, Twitter, Youtube].map(
              (SocialIcon, index) => (
                <a
                  key={index}
                  href="#"
                  aria-label={
                    ["Facebook", "Instagram", "Twitter", "YouTube"][index]
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-[#b9e78a] hover:bg-[#b9e78a] hover:text-[#073d1b]"
                >
                  <SocialIcon size={17} />
                </a>
              ),
            )}
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-base font-extrabold">Quick Links</h3>
          <div className="flex flex-col items-start gap-3">
            {quickLinks.map((item) => (
              <FooterLink key={item.label} href={item.href}>
                {item.label}
              </FooterLink>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-base font-extrabold">Customer Care</h3>
          <div className="flex flex-col items-start gap-3">
            {customerLinks.map((item) => (
              <FooterLink key={item.label} href={item.href}>
                {item.label}
              </FooterLink>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-base font-extrabold">Get in touch</h3>
          <div className="flex flex-col gap-4 text-sm text-white/75">
            <p className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-[#b9e78a]" />
              <span>CultreBoat Basket online grocery store</span>
            </p>
            <p className="flex items-center gap-3">
              <Phone size={18} className="shrink-0 text-[#b9e78a]" />
              <span>Customer support</span>
            </p>
            <p className="flex items-center gap-3">
              <Mail size={18} className="shrink-0 text-[#b9e78a]" />
              <span>Order & delivery assistance</span>
            </p>
            <p className="flex items-center gap-3">
              <Clock3 size={18} className="shrink-0 text-[#b9e78a]" />
              <span>Support: 24 hours</span>
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#052f15]">
        <div className="mx-auto flex max-w-[1500px] flex-col items-center justify-between gap-3 px-5 py-5 text-center text-xs text-white/60 sm:flex-row sm:text-left lg:px-9">
          <p>
            © {new Date().getFullYear()} CultreBoat Basket. All rights reserved.
          </p>
          <p className="flex items-center gap-1">
            Made with <Leaf size={14} className="text-[#b9e78a]" /> for fresher
            living
          </p>
        </div>
      </div>
    </footer>
  );
}
