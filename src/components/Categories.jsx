import React from "react";
import { categories } from "./products";
export default function Categories({ activeCategory, addCategory }) {
  return (
    <section className="category-row mx-auto grid max-w-[1500px] grid-cols-4 gap-x-2 gap-y-4 px-4 py-5 sm:grid-cols-4 md:grid-cols-8 md:px-8">
      {categories.map(([name, image]) => (
        <button
          key={name}
          onClick={() => addCategory(name)}
          className={`group flex flex-col items-center gap-2 rounded-xl px-1 py-1 text-center transition ${activeCategory === name ? "bg-green-50" : "hover:bg-green-50"}`}
        >
          <span className="flex h-[82px] w-[82px] items-center justify-center overflow-hidden rounded-full bg-[#f1f7e7] transition group-hover:scale-105">
            {image ? (
              <img
                src={`/assets/${image}`}
                alt=""
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="grid grid-cols-2 gap-1">
                <i className="h-4 w-4 rounded bg-[#16832b]" />
                <i className="h-4 w-4 rounded bg-[#16832b]" />
                <i className="h-4 w-4 rounded bg-[#16832b]" />
                <i className="h-4 w-4 rounded bg-[#16832b]" />
              </span>
            )}
          </span>
          <span className="max-w-[110px] text-[14px] font-semibold leading-tight">
            {name}
          </span>
        </button>
      ))}
    </section>
  );
}
