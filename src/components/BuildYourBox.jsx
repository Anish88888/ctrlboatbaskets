import React from "react";
import { Package, Tag, Check, ShoppingCart, ArrowRight } from "lucide-react";
import { boxProducts } from "./products";

export default function BuildYourBox({ selected, setSelected, addBox }) {
  return (
    <section
      id="build-box"
      className="mx-auto mb-4 max-w-[1500px] px-4 md:px-8"
    >
      <div className="rounded-[20px] border border-[#dce9c8] bg-gradient-to-r from-[#f1f7df] to-[#edf5d6] p-4 md:p-[18px]">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#16832b] bg-white text-[#16832b]">
              <Package size={27} />
            </span>
            <div>
              <h2 className="text-[25px] font-extrabold leading-tight md:text-[28px]">
                Build Your Box
              </h2>
              <p className="text-sm md:text-base">
                Choose your favourite products and add them together in one
                click!
              </p>
            </div>
          </div>
          <span className="flex items-center gap-2 rounded-full bg-[#ddf4c4] px-4 py-2 text-sm font-semibold text-[#176c24]">
            <Tag size={16} fill="currentColor" /> Save More
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {boxProducts.map((product) => {
            const isSelected = selected.includes(product.id);
            return (
              <button
                type="button"
                key={product.id}
                aria-pressed={isSelected}
                onClick={() =>
                  setSelected((current) =>
                    current.includes(product.id)
                      ? current.filter((id) => id !== product.id)
                      : [...current, product.id],
                  )
                }
                className={`product-card relative flex min-h-[215px] flex-col items-center justify-center rounded-2xl border bg-white px-3 pb-3 pt-3 text-center shadow-sm transition hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#16832b] ${isSelected ? "border-[#16832b]" : "border-gray-200"}`}
              >
                <span
                  className={`absolute right-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full border-2 shadow-sm ${isSelected ? "border-[#16832b] bg-[#16832b] text-white" : "border-gray-400 bg-white text-transparent"}`}
                >
                  <Check size={17} strokeWidth={3} />
                </span>
                <img
                  src={`/assets/${product.image}`}
                  alt={product.name}
                  className="h-[116px] w-full object-contain"
                />
                <span className="mt-1 text-[15px] font-bold">
                  {product.name}
                </span>
                <span className="text-sm">({product.weight})</span>
                <span className="mt-1 text-lg font-extrabold text-[#075b20]">
                  ₹{product.price}
                </span>
              </button>
            );
          })}
        </div>
        <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row sm:justify-between">
          <p className="text-sm font-medium text-[#315b2d]">
            {selected.length} product{selected.length === 1 ? "" : "s"} selected
          </p>
          <button
            onClick={addBox}
            disabled={!selected.length}
            className="flex w-full max-w-[310px] items-center justify-center gap-3 rounded-full bg-[#14832b] px-6 py-4 text-lg font-extrabold text-white shadow-sm transition hover:bg-[#075b20] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ShoppingCart size={25} /> Add Selected to Cart{" "}
            <ArrowRight size={19} />
          </button>
        </div>
      </div>
    </section>
  );
}
