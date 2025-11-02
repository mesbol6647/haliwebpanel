// src/pages/Muhasebe.jsx
import React from "react";
import Tile from "../components/Tile";

// ÜST görsel (isteğe göre değiştir)
import accountingHero from "../assets/muhasebe8.png";

// İKONLAR — src/assets içine koyduğun isimlerle eşleştir
import gunOzeti from "../assets/muhasebe4.png";
import giderEkle from "../assets/modalpayment.png";
import alinanOdemeler from "../assets/muhasebe7.png";
import giderRaporu from "../assets/report3.png";
import gelirRaporu from "../assets/wallet2.png";
import kasaRaporu from "../assets/muhasebe8.png";

export default function Muhasebe() {
  const items = [
    {
      title: "Gün Özeti",
      icon: gunOzeti,
      to: "/admin/muhasebe/gun-ozeti",
      bgClass: "from-orange-500 to-orange-600",
    },
    {
      title: "Gider Ekle",
      icon: giderEkle,
      to: "/admin/muhasebe/gider-ekle",
      bgClass: "from-teal-600 to-teal-700",
    },
    {
      title: "Alınan Odemeler",
      icon: alinanOdemeler,
      to: "/admin/muhasebe/alinan-odemeler",
      bgClass: "from-emerald-600 to-emerald-700",
    },
    {
      title: "Gider Raporu",
      icon: giderRaporu,
      to: "/admin/muhasebe/gider-raporu",
      bgClass: "from-indigo-600 to-violet-600",
    },
    {
      title: "Gelir Raporu",
      icon: gelirRaporu,
      to: "/admin/muhasebe/gelir-raporu",
      bgClass: "from-fuchsia-600 to-fuchsia-700",
    },
    {
      title: "Kasa Raporu",
      icon: kasaRaporu,
      to: "/admin/muhasebe/kasa-raporu",
      bgClass: "from-rose-600 to-rose-700",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* ÜST GÖRSEL ALANI */}
      <section className="rounded-3xl border border-black/10 bg-amber-50/60 p-6 flex items-center justify-center">
        <img
          src={accountingHero}
          alt="Muhasebe"
          className="max-h-64 w-auto object-contain"
          draggable={false}
          loading="lazy"
        />
      </section>

      {/* 3x2 GRID – screenshot düzeni */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {items.map((it) => (
          <Tile
            key={it.title}
            title={it.title}
            icon={it.icon}
            to={it.to}
            bgClass={it.bgClass} // Tile içinde bg-gradient-to-br zaten var
          />
        ))}
      </section>
    </div>
  );
}
