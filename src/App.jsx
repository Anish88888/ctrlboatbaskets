import React from "react";
import useFreshBasket from "./hooks/useFreshBasket";
import { PromoBar } from "./components/Header";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import BuildYourBox from "./components/BuildYourBox";
import Benefits from "./components/Benefits";
import CartDrawer from "./components/CartDrawer";
import Checkout from "./components/Checkout";
import Footer from "./components/Footer";

export default function App() {
  const store = useFreshBasket();

  return (
    <div className="min-h-screen bg-white text-ink">
      <PromoBar />
      <Header
        activeCategory={store.activeCategory}
        addCategory={store.addCategory}
        count={store.count}
        setCartOpen={store.setCartOpen}
        searchOpen={store.searchOpen}
        setSearchOpen={store.setSearchOpen}
        mobileMenu={store.mobileMenu}
        setMobileMenu={store.setMobileMenu}
      />
      <main className={store.cartOpen ? "cart-space" : ""}>
        <Hero />
        <Categories activeCategory={store.activeCategory} addCategory={store.addCategory} />
        <BuildYourBox selected={store.selected} setSelected={store.setSelected} addBox={store.addBox} />
        <Benefits />
        <section className="mx-auto max-w-[1500px] px-5 py-6 md:px-9">
          <h2 className="text-2xl font-extrabold md:text-[28px]">Our Fresh Categories</h2>
          <p className="mt-1 text-gray-600">Everything you need, fresh and delivered to your door.</p>
        </section>
      </main>
      <Footer />
      <CartDrawer
        open={store.cartOpen}
        setOpen={store.setCartOpen}
        cart={store.cart}
        updateQty={store.updateQty}
        removeItem={store.removeItem}
        subtotal={store.subtotal}
        delivery={store.delivery}
        startCheckout={store.startCheckout}
      />
      {store.checkoutStep > 0 && (
        <Checkout
          step={store.checkoutStep}
          setStep={store.setCheckoutStep}
          cart={store.cart}
          subtotal={store.subtotal}
          delivery={store.delivery}
          total={store.total}
          address={store.address}
          setAddress={store.setAddress}
          payment={store.payment}
          setPayment={store.setPayment}
          onPlaceOrder={store.placeOrder}
          orderPlaced={store.orderPlaced}
          onClose={() => store.setCheckoutStep(0)}
        />
      )}
    </div>
  );
}
