// src/pages/MusteriKayit.jsx
import React from "react";
import Tile from "../components/Tile";

// Üst görsel (assets klasöründeki uygun bir görsel)
import hero from "../assets/search1.png";

// Buton ikonları — assets içindeki dosyalarına göre
import tracking2 from "../assets/tracking2.png";      // Kayit
import alinacak5 from "../assets/alinacak5.png";      // Alınacaklar
import teslimalma3 from "../assets/teslimalma3.png";  // Alınanlar (araç + ok işaretli ikon)
import yikama2 from "../assets/yikama2.png";          // Yıkananlar
import dagitim4 from "../assets/dagitim4.png";        // Dağıtımda
import teslimedilen1 from "../assets/teslimedilen1.png"; // Teslimat

export default function MusteriKayit() {
  const items = [
    { title: "Kayit",        icon: tracking2,     to: "/admin/musteri-kayit/kayit",        bgClass: "from-orange-500  to-orange-600" },
    { title: "Alınacaklar",  icon: alinacak5,     to: "/admin/musteri-kayit/alinacaklar",  bgClass: "from-teal-600    to-teal-700"   },
    { title: "Alınanlar",    icon: teslimalma3,   to: "/admin/musteri-kayit/alinanlar",    bgClass: "from-emerald-600 to-emerald-700"},
    { title: "Yıkananlar",   icon: yikama2,       to: "/admin/musteri-kayit/yikananlar",   bgClass: "from-indigo-600  to-violet-600" },
    { title: "Dağıtımda",    icon: dagitim4,      to: "/admin/musteri-kayit/dagitimda",    bgClass: "from-fuchsia-600 to-fuchsia-700"},
    { title: "Teslimat",     icon: teslimedilen1, to: "/admin/musteri-kayit/teslimat",     bgClass: "from-rose-600    to-rose-700"   },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Üst görsel alanı — Muhasebe/FirmaKayit sayfalarıyla aynı ölçekte */}
      <section className="rounded-3xl border border-black/10 bg-amber-50/60 p-6 flex items-center justify-center">
        <img
          src={hero}
          alt="Musteri  Kayit"
          className="max-h-64 w-auto object-contain"
          draggable={false}
          loading="lazy"
        />
      </section>

      {/* 3x2 grid — aynı stil */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {items.map((it) => (
          <Tile
            key={it.title}
            title={it.title}
            icon={it.icon}
            to={it.to}
            bgClass={it.bgClass}   // Tile içinde 'bg-gradient-to-br' olduğunu varsayıyoruz
          />
        ))}
      </section>
    </div>
  );
}
