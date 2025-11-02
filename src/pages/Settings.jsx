import React from "react";
import Tile from "../components/Tile";

// İKONLAR (src/assets)
import smslogs from "../assets/smslogs.png";
import sms1 from "../assets/sms1.png";
import sms3 from "../assets/sms3.png";

import firm1 from "../assets/firm1.png";
import online4 from "../assets/online4.png";
import firmadd from "../assets/firmadd.png";

import productsadd from "../assets/productsadd.png";
import mobileuser2 from "../assets/mobileuser2.png";
import mobileprinter from "../assets/mobileprinter.png";

import settings4 from "../assets/setting4.png"; // Dikkat: settings4.png
import colors from "../assets/colors.png";
import attention from "../assets/attention.png";

export default function Settings() {
  // Aynı butonlar; sadece her birine benzersiz gradient rengi verildi
  const items = [
    // CYAN (sms grubu) yerine farklı renkler:
    { title: "Sms Kayitları",       icon: smslogs,   to: "/admin/settings/sms-logs",      bgClass: "from-orange-500  to-orange-600" },
    { title: "Sms Ayarları",        icon: sms1,      to: "/admin/settings/sms-settings",  bgClass: "from-teal-600    to-teal-700"   },
    { title: "Sms Şablonu",         icon: sms3,      to: "/admin/settings/sms-templates", bgClass: "from-cyan-600    to-cyan-700"   },

    // EMERALD (firma/Musteri /toptancı)
    { title: "Firma Bilgisi",       icon: firm1,     to: "/admin/settings/company",       bgClass: "from-emerald-600 to-emerald-700"},
    { title: "Musteri  Kayitları",   icon: online4,   to: "/admin/settings/customers",     bgClass: "from-green-600   to-green-700"  },
    { title: "Toptancı Firmalar",   icon: firmadd,   to: "/admin/settings/vendors",       bgClass: "from-blue-600    to-blue-700"   },

    // AMBER (ürün/kullanıcı/yazıcı)
    { title: "Ürün Hizmet Ayarları",icon: productsadd,to: "/admin/settings/products",     bgClass: "from-amber-500   to-amber-600"  },
    { title: "Kullanıcı Ayarları",  icon: mobileuser2,to: "/admin/settings/users",        bgClass: "from-sky-600     to-sky-700"    },
    { title: "Yazıcı Ayarları",     icon: mobileprinter,to:"/admin/settings/printers",    bgClass: "from-indigo-600  to-indigo-700" },

    // PINK (duyuru/görünüm/kvkk)
    { title: "Duyurular",           icon: settings4, to: "/admin/settings/announcements", bgClass: "from-violet-600  to-violet-700" },
    { title: "Dil-Görünüm Ayarları",icon: colors,    to: "/admin/settings/appearance",    bgClass: "from-fuchsia-600 to-fuchsia-700"},
    { title: "KVKK",                icon: attention, to: "/admin/settings/kvkk",          bgClass: "from-rose-600    to-rose-700"   },
  ];

  return (
    <div className="flex flex-col gap-5">
      {/* <div className="bg-[#0B0B0B] text-white text-center py-3 rounded-md font-extrabold">
        Firma Ayarları
      </div> */}

      {/* 3x4 grid (12 buton) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {items.map((it) => (
          <Tile
            key={it.title}
            title={it.title}
            icon={it.icon}
            to={it.to}
            bgClass={`bg-gradient-to-br ${it.bgClass}`}
          />
        ))}
      </div>
    </div>
  );
}
