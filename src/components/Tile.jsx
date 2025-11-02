import React from "react";
import { useNavigate } from "react-router-dom";

/** İlk Settings’in düzeni korunur; sadece stil modernize edildi (gradient, büyük ikon, beyaz başlık). */
export default function Tile({ title, icon, to, bgClass }) {
  const nav = useNavigate();
  return (
    <button
      onClick={() => to && nav(to)}
      className={[
        "relative w-full h-36 md:h-40 rounded-3xl",
        "bg-gradient-to-br",               // bgClass ile renk veriyoruz
        "border border-black/10",
        "shadow-[0_8px_22px_rgba(0,0,0,0.20)] hover:shadow-[0_12px_26px_rgba(0,0,0,0.28)]",
        "transition-all duration-200 ease-out",
        "flex flex-col items-center justify-center gap-2 md:gap-3 select-none",
        "text-white no-underline",
        bgClass,
      ].join(" ")}
    >
      <img
        src={icon}
        alt={title}
        className="h-16 w-16 md:h-20 md:w-20 object-contain drop-shadow"
        loading="lazy"
        draggable={false}
      />
      <span className="px-2 text-center font-extrabold tracking-tight text-lg md:text-xl">
        {title}
      </span>
    </button>
  );
}
