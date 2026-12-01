import React from "react";
import {
  MapPin,
  CreditCard,
  Banknote,
  Wallet,
  CheckCircle2,
  ChevronLeft,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export default function Checkout({
  step,
  setStep,
  cart,
  subtotal,
  delivery,
  total,
  address,
  setAddress,
  payment,
  setPayment,
  onPlaceOrder,
  orderPlaced,
  onClose,
}) {
  const addressValid =
    address.name.trim() &&
    address.phone.trim().length >= 10 &&
    address.line.trim() &&
    address.city.trim() &&
    address.pincode.trim().length >= 6;
  return (
    <div className="fixed inset-0 z-[80] overflow-y-auto bg-[#f7f9f4]">
      <header className="sticky top-0 z-10 border-b bg-white px-4 py-4 shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <button
            onClick={onClose}
            className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-[#16832b]"
          >
            <ChevronLeft size={19} /> Back to shop
          </button>
          <span className="text-xl font-extrabold text-[#16832b]">
            CultreBoat Basket
          </span>
          <span className="flex items-center gap-1 text-sm text-gray-500">
            <ShieldCheck size={17} /> Secure checkout
          </span>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-4 py-8">
        {orderPlaced ? (
          <div className="mx-auto max-w-xl rounded-3xl bg-white p-8 text-center shadow-soft">
            <CheckCircle2 size={64} className="mx-auto text-[#16832b]" />
            <h1 className="mt-4 text-3xl font-extrabold">
              Order placed successfully!
            </h1>
            <p className="mt-2 text-gray-600">
              Thank you for shopping with CultreBoat Basket. Your order is
              confirmed in this demo.
            </p>
            <p className="mt-4 rounded-xl bg-green-50 p-3 font-semibold text-[#075b20]">
              Order ID: FB{Date.now().toString().slice(-7)}
            </p>
            <button
              onClick={onClose}
              className="mt-6 rounded-xl bg-[#16832b] px-7 py-3 font-bold text-white"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <h1 className="text-3xl font-extrabold">Checkout</h1>
            <div className="mt-5 grid grid-cols-3 gap-2">
              {["Delivery address", "Payment", "Review order"].map(
                (label, i) => (
                  <div
                    key={label}
                    className={`rounded-xl px-3 py-3 text-center text-xs font-bold sm:text-sm ${step >= i + 1 ? "bg-[#16832b] text-white" : "bg-white text-gray-500"}`}
                  >
                    <span className="mr-1">{i + 1}.</span>
                    {label}
                  </div>
                ),
              )}
            </div>
            <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
              <section className="rounded-2xl bg-white p-5 shadow-sm sm:p-7">
                {step === 1 && (
                  <>
                    <div className="mb-5 flex items-center gap-3">
                      <MapPin className="text-[#16832b]" />
                      <div>
                        <h2 className="text-xl font-extrabold">
                          Delivery address
                        </h2>
                        <p className="text-sm text-gray-500">
                          Where should we deliver your groceries?
                        </p>
                      </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field
                        label="Full name"
                        value={address.name}
                        onChange={(v) => setAddress((a) => ({ ...a, name: v }))}
                        placeholder="Enter your name"
                      />
                      <Field
                        label="Mobile number"
                        value={address.phone}
                        onChange={(v) =>
                          setAddress((a) => ({
                            ...a,
                            phone: v.replace(/\D/g, "").slice(0, 10),
                          }))
                        }
                        placeholder="10-digit mobile number"
                      />
                      <div className="sm:col-span-2">
                        <Field
                          label="House no., street, area"
                          value={address.line}
                          onChange={(v) =>
                            setAddress((a) => ({ ...a, line: v }))
                          }
                          placeholder="Enter complete address"
                        />
                      </div>
                      <Field
                        label="City / Town"
                        value={address.city}
                        onChange={(v) => setAddress((a) => ({ ...a, city: v }))}
                        placeholder="City or town"
                      />
                      <Field
                        label="PIN code"
                        value={address.pincode}
                        onChange={(v) =>
                          setAddress((a) => ({
                            ...a,
                            pincode: v.replace(/\D/g, "").slice(0, 6),
                          }))
                        }
                        placeholder="6-digit PIN code"
                      />
                    </div>
                    <button
                      disabled={!addressValid}
                      onClick={() => setStep(2)}
                      className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#16832b] py-3.5 font-bold text-white hover:bg-[#075b20] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Continue to Payment <ArrowRight size={19} />
                    </button>
                  </>
                )}
                {step === 2 && (
                  <>
                    <div className="mb-5 flex items-center gap-3">
                      <CreditCard className="text-[#16832b]" />
                      <div>
                        <h2 className="text-xl font-extrabold">
                          Payment method
                        </h2>
                        <p className="text-sm text-gray-500">
                          Choose how you would like to pay
                        </p>
                      </div>
                    </div>
                    <div className="grid gap-3">
                      <PaymentOption
                        id="cod"
                        selected={payment}
                        setSelected={setPayment}
                        icon={<Banknote />}
                        title="Cash on Delivery"
                        detail="Pay when your order arrives"
                      />
                      <PaymentOption
                        id="upi"
                        selected={payment}
                        setSelected={setPayment}
                        icon={<Wallet />}
                        title="UPI"
                        detail="Google Pay, PhonePe, Paytm (demo)"
                      />
                      <PaymentOption
                        id="card"
                        selected={payment}
                        setSelected={setPayment}
                        icon={<CreditCard />}
                        title="Credit / Debit Card"
                        detail="Visa, Mastercard, RuPay (demo)"
                      />
                    </div>
                    <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
                      <button
                        onClick={() => setStep(1)}
                        className="rounded-xl border px-6 py-3 font-semibold"
                      >
                        Back
                      </button>
                      <button
                        onClick={() => setStep(3)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#16832b] py-3 font-bold text-white"
                      >
                        Review Order <ArrowRight size={19} />
                      </button>
                    </div>
                  </>
                )}
                {step === 3 && (
                  <>
                    <div className="mb-5 flex items-center gap-3">
                      <CheckCircle2 className="text-[#16832b]" />
                      <div>
                        <h2 className="text-xl font-extrabold">
                          Review your order
                        </h2>
                        <p className="text-sm text-gray-500">
                          Check your details before placing the order
                        </p>
                      </div>
                    </div>
                    <div className="rounded-xl border p-4">
                      <h3 className="font-bold">Delivery to</h3>
                      <p className="mt-1 text-sm text-gray-600">
                        {address.name} · {address.phone}
                      </p>
                      <p className="text-sm text-gray-600">
                        {address.line}, {address.city} - {address.pincode}
                      </p>
                      <button
                        onClick={() => setStep(1)}
                        className="mt-2 text-sm font-semibold text-[#16832b]"
                      >
                        Edit address
                      </button>
                    </div>
                    <div className="mt-4 rounded-xl border p-4">
                      <h3 className="font-bold">Payment method</h3>
                      <p className="mt-1 text-sm text-gray-600">
                        {payment === "cod"
                          ? "Cash on Delivery"
                          : payment === "upi"
                            ? "UPI"
                            : "Credit / Debit Card"}
                      </p>
                      <button
                        onClick={() => setStep(2)}
                        className="mt-2 text-sm font-semibold text-[#16832b]"
                      >
                        Change payment
                      </button>
                    </div>
                    <button
                      onClick={onPlaceOrder}
                      className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#16832b] py-3.5 font-bold text-white hover:bg-[#075b20]"
                    >
                      Place Order · ₹{total} <ArrowRight size={19} />
                    </button>
                  </>
                )}
              </section>
              <aside className="h-fit rounded-2xl bg-white p-5 shadow-sm">
                <h2 className="text-lg font-extrabold">Order summary</h2>
                <div className="mt-4 space-y-3">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between gap-3 text-sm"
                    >
                      <div>
                        <p className="font-semibold">
                          {item.name} × {item.qty}
                        </p>
                        <p className="text-xs text-gray-500">{item.detail}</p>
                      </div>
                      <strong>₹{item.price * item.qty}</strong>
                    </div>
                  ))}
                </div>
                <div className="my-4 border-t" />
                <SummaryLine label="Subtotal" value={`₹${subtotal}`} />
                <SummaryLine
                  label="Delivery"
                  value={delivery === 0 ? "FREE" : `₹${delivery}`}
                />
                <div className="my-3 border-t" />
                <SummaryLine label="Total" value={`₹${total}`} bold />
              </aside>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-gray-300 px-3 py-3 outline-none transition focus:border-[#16832b] focus:ring-2 focus:ring-green-100"
      />
    </label>
  );
}
function PaymentOption({ id, selected, setSelected, icon, title, detail }) {
  const active = selected === id;
  return (
    <button
      onClick={() => setSelected(id)}
      className={`flex items-center gap-3 rounded-xl border p-4 text-left transition ${active ? "border-[#16832b] bg-green-50" : "border-gray-200 hover:border-green-300"}`}
    >
      <span className="text-[#16832b]">{icon}</span>
      <span className="flex-1">
        <strong className="block">{title}</strong>
        <span className="text-sm text-gray-500">{detail}</span>
      </span>
      <span
        className={`h-5 w-5 rounded-full border-2 ${active ? "border-[#16832b] bg-[#16832b] ring-2 ring-green-100" : "border-gray-300"}`}
      />
    </button>
  );
}
function SummaryLine({ label, value, bold }) {
  return (
    <div
      className={`flex justify-between ${bold ? "text-lg font-extrabold" : "text-sm text-gray-600"}`}
    >
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}
