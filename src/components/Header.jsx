import React from "react";
import {
  Search,
  UserRound,
  ShoppingCart,
  ChevronDown,
  Sprout,
  X,
  Menu,
  Truck,
} from "lucide-react";

export function PromoBar() {
  return (
    <div className="top-strip flex h-[38px] items-center justify-center gap-2 bg-[#16832b] px-3 text-sm font-semibold text-white">
      <Truck size={19} fill="white" strokeWidth={1.7} />
      <span>Free Delivery on Orders Above ₹499</span>
    </div>
  );
}

export default function Header({
  activeCategory,
  addCategory,
  count,
  setCartOpen,
  searchOpen,
  setSearchOpen,
  mobileMenu,
  setMobileMenu,
}) {
  return (
    <>
      <header className="relative z-30 border-b border-black/5 bg-white">
        <div className="mx-auto flex h-[74px] max-w-[1600px] items-center justify-between px-5 md:px-9">
          <a
            href="#"
            onClick={() => addCategory("Home")}
            className="flex shrink-0 items-center gap-3"
          >
            <span className="brand-mark">
              <Sprout size={43} strokeWidth={2.4} />
            </span>
            <span className="leading-tight">
              <span className="block text-[27px] font-extrabold tracking-tight text-[#16832b]">
                CultreBoat Basket
              </span>
              <span className="block text-[11px] font-medium tracking-wide text-gray-700">
                Groceries · Freshness · Happiness
              </span>
            </span>
          </a>
          <nav className="hidden items-center gap-8 text-[15px] font-semibold lg:flex">
            <button
              onClick={() => addCategory("Home")}
              className={`nav-link ${activeCategory === "Home" ? "active" : ""}`}
            >
              Home
            </button>
            <button onClick={() => addCategory("Shop")} className="nav-link">
              Shop <ChevronDown size={15} />
            </button>
            <button
              onClick={() => addCategory("Collections")}
              className="nav-link"
            >
              Collections <ChevronDown size={15} />
            </button>
            <a href="#build-box" className="nav-link">
              Build Your Box
            </a>
            <a href="#about" className="nav-link">
              About
            </a>
            <a href="#contact" className="nav-link">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-5">
            <button
              aria-label="Search"
              onClick={() => setSearchOpen(!searchOpen)}
              className="icon-button"
            >
              <Search size={25} />
            </button>
            <button
              aria-label="Account"
              className="icon-button hidden sm:inline-flex"
            >
              <UserRound size={25} />
            </button>
            <button
              aria-label="Open cart"
              onClick={() => setCartOpen(true)}
              className="relative icon-button"
            >
              <ShoppingCart size={29} />
              {count > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#e11d2e] px-1 text-[11px] font-bold text-white">
                  {count}
                </span>
              )}
            </button>
            <button
              className="icon-button lg:hidden"
              onClick={() => setMobileMenu(!mobileMenu)}
              aria-label="Menu"
            >
              <Menu />
            </button>
          </div>
        </div>
        {searchOpen && (
          <div className="absolute right-5 top-[65px] z-50 flex w-[min(420px,calc(100vw-40px))] items-center gap-2 rounded-xl border bg-white p-3 shadow-xl">
            <Search size={19} className="text-gray-500" />
            <input
              autoFocus
              placeholder="Search fruits, vegetables, groceries..."
              className="w-full bg-transparent text-sm outline-none"
            />
            <button onClick={() => setSearchOpen(false)}>
              <X size={18} />
            </button>
          </div>
        )}
        {mobileMenu && (
          <div className="absolute left-0 right-0 top-full z-40 grid gap-3 border-t bg-white p-5 shadow-lg lg:hidden">
            {[
              "Home",
              "Shop",
              "Collections",
              "Build Your Box",
              "About",
              "Contact",
            ].map((x) => (
              <button
                key={x}
                onClick={() => {
                  addCategory(x);
                  setMobileMenu(false);
                }}
                className="text-left font-semibold"
              >
                {x}
              </button>
            ))}
          </div>
        )}
      </header>
    </>
  );
}
