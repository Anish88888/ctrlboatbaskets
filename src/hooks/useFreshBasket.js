import { useMemo, useState } from "react";
import { boxProducts } from "../components/products";

export default function useFreshBasket() {
  const [cartOpen, setCartOpen] = useState(true);
  const [cart, setCart] = useState([
    {
      id: "box",
      name: "CultreBoat Basket Box",
      detail: "Apple + Banana + Orange",
      price: 260,
      qty: 1,
    },
  ]);
  const [selected, setSelected] = useState([]);
  const [activeCategory, setActiveCategory] = useState("Home");
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(0);
  const [address, setAddress] = useState({
    name: "",
    phone: "",
    line: "",
    city: "",
    pincode: "",
  });
  const [payment, setPayment] = useState("cod");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart],
  );
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const delivery = subtotal >= 499 || subtotal === 0 ? 0 : 35;
  const total = subtotal + delivery;

  function addBox() {
    const chosen = boxProducts.filter((p) => selected.includes(p.id));
    if (!chosen.length) return;
    const price = chosen.reduce((sum, p) => sum + p.price, 0);
    const detail = chosen.map((p) => p.name.replace("Fresh ", "")).join(" + ");
    setCart((current) => {
      const existing = current.find((item) => item.id === "box");
      return existing
        ? current.map((item) =>
            item.id === "box"
              ? { ...item, detail, price, qty: item.qty + 1 }
              : item,
          )
        : [
            ...current,
            { id: "box", name: "FreshBasket Box", detail, price, qty: 1 },
          ];
    });
    setCartOpen(true);
  }

  function updateQty(id, amount) {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + amount } : item,
        )
        .filter((item) => item.qty > 0),
    );
  }

  function removeItem(id) {
    setCart((current) => current.filter((item) => item.id !== id));
  }

  function addCategory(name) {
    setActiveCategory(name);
    if (name !== "Home") setCartOpen(false);
  }

  function startCheckout() {
    if (!cart.length) return;
    setCartOpen(false);
    setCheckoutStep(1);
    setOrderPlaced(false);
  }

  function placeOrder() {
    setOrderPlaced(true);
    setCheckoutStep(3);
  }

  return {
    cartOpen,
    setCartOpen,
    cart,
    selected,
    setSelected,
    activeCategory,
    searchOpen,
    setSearchOpen,
    mobileMenu,
    setMobileMenu,
    checkoutStep,
    setCheckoutStep,
    address,
    setAddress,
    payment,
    setPayment,
    orderPlaced,
    subtotal,
    count,
    delivery,
    total,
    addBox,
    updateQty,
    removeItem,
    addCategory,
    startCheckout,
    placeOrder,
  };
}
