import React from "react";
import { Truck, ShieldCheck, Headphones, Sprout } from "lucide-react";
function Benefit({ icon, title, detail }) {
  return <div className="flex items-center justify-center gap-4 text-[#16832b]">{icon}<div className="text-[14px] leading-snug text-gray-900"><strong className="block font-semibold">{title}</strong>{detail && <span>{detail}</span>}</div></div>;
}
export default function Benefits() {
  return <section className="benefits mt-4 grid grid-cols-2 gap-4 px-5 py-4 md:grid-cols-4 md:px-10">
    <Benefit icon={<Truck size={43} fill="currentColor"/>} title="Free Delivery" detail="On Orders Above ₹499"/>
    <Benefit icon={<ShieldCheck size={43} fill="currentColor"/>} title="100% Fresh" detail="Guaranteed"/>
    <Benefit icon={<Headphones size={43}/>} title="24/7 Customer Support" detail=""/>
    <Benefit icon={<Sprout size={43} fill="currentColor"/>} title="Healthy Choices" detail="For a Better You"/>
  </section>;
}
