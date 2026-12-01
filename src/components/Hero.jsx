import React from "react";
import { ArrowRight } from "lucide-react";
export default function Hero() {
  return <section className="hero relative flex min-h-[290px] items-center overflow-hidden">
    <div className="hero-copy relative z-10 w-full px-7 py-9 md:px-[5%]">
      <h1 className="max-w-[650px] text-[34px] font-extrabold leading-[1.12] tracking-tight md:text-[49px]"><span className="text-[#075b20]">Fresh &amp; Healthy</span><br/>Groceries at Your Doorstep</h1>
      <p className="mt-3 text-lg font-medium md:text-[22px]">Shop fresh fruits, vegetables and more...</p>
      <a href="#build-box" className="mt-5 inline-flex items-center gap-3 rounded-full bg-[#14832b] px-7 py-3 text-base font-bold text-white shadow-sm transition hover:bg-[#075b20]">Shop Now <ArrowRight size={20}/></a>
    </div>
    <div className="hero-image"/>
    <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">{[0,1,2,3].map(n => <span key={n} className={`h-2.5 w-2.5 rounded-full ${n === 1 ? "bg-[#14832b]" : "bg-white/80"}`} />)}</div>
  </section>;
}
