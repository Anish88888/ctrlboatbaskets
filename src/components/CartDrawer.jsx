import React from "react";
import {
  ShoppingCart,
  X,
  Package,
  Minus,
  Plus,
  Trash2,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export default function CartDrawer({
  open,
  setOpen,
  cart,
  updateQty,
  removeItem,
  subtotal,
  delivery,
  startCheckout,
}) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/20 lg:bg-transparent"
          onClick={() => setOpen(false)}
        />
      )}
      <aside
        className={`cart-drawer fixed right-0 top-[112px] z-50 flex h-[calc(100vh-130px)] w-full max-w-[350px] flex-col rounded-l-xl border border-gray-200 bg-white shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b px-5 py-5">
          <h2 className="text-[24px] font-extrabold">Your Cart</h2>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close cart"
            className="rounded-full p-1 hover:bg-gray-100"
          >
            <X size={23} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {cart.length === 0 ? (
            <div className="py-16 text-center text-gray-500">
              <ShoppingCart size={38} className="mx-auto mb-3 opacity-40" />
              Your cart is empty
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="mb-3 rounded-xl bg-[#fbf8ed] p-3">
                <div className="flex gap-3">
                  <div className="flex h-[82px] w-[82px] shrink-0 items-center justify-center rounded-lg bg-white text-[#a87535]">
                    <Package size={48} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold">{item.name}</h3>
                    <p className="mt-1 text-[14px] leading-snug text-gray-700">
                      {item.detail}
                    </p>
                    <p className="mt-2 text-lg font-extrabold">₹{item.price}</p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center overflow-hidden rounded-lg border border-gray-300 bg-white">
                    <button
                      onClick={() => updateQty(item.id, -1)}
                      className="px-3 py-2 hover:bg-gray-100"
                    >
                      <Minus size={15} />
                    </button>
                    <span className="min-w-10 border-x px-3 py-2 text-center font-semibold">
                      {item.qty}
                    </span>
                    <button
                      onClick={() => updateQty(item.id, 1)}
                      className="px-3 py-2 hover:bg-gray-100"
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    aria-label="Remove item"
                    className="p-2 text-gray-600 hover:text-red-600"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="border-t px-5 pb-5 pt-4">
          <div className="mb-2 flex items-center justify-between text-[17px]">
            <span>Subtotal</span>
            <strong className="text-xl">₹{subtotal}</strong>
          </div>
          <div className="mb-4 flex items-center justify-between text-sm text-gray-600">
            <span>Delivery</span>
            <span>{delivery === 0 ? "FREE" : `₹${delivery}`}</span>
          </div>
          <button
            onClick={startCheckout}
            disabled={!cart.length}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#14832b] py-4 font-bold text-white hover:bg-[#075b20] disabled:opacity-50"
          >
            Proceed to Checkout <ArrowRight size={20} />
          </button>
          <p className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-600">
            <ShieldCheck size={18} /> Secure Checkout
          </p>
        </div>
      </aside>
    </>
  );
}
