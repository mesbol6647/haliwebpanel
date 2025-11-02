import React, { useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import logo from "../assets/logo5.png";

export default function AdminLayout() {
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false); // mobil menü

  const items = [
    { to: "/admin/firma-kayit", label: "Firma Kayit" },
    { to: "/admin/musteri-kayit", label: "Musteri  Kayit" },
    { to: "/admin/muhasebe", label: "Muhasebe" },
    { to: "/admin/ayarlar", label: "Ayarlar" },
  ];

  const isActive = (to) => pathname === to;

  return (
    <div className="flex flex-col md:flex-row h-screen font-sans">
      {/* Mobil üst bar */}
      <div className="md:hidden flex justify-between items-center bg-[#1e2a2f] text-white px-4 py-3">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-xl"
          aria-label="Menüyü aç/kapat"
        >
          ☰
        </button>
        <h1 className="text-sm font-bold">BOLD-POS YÖNETİM PANELİ</h1>
      </div>

      {/* Sidebar */}
      <aside
        className={`bg-[#1e2a2f] text-white w-full md:w-64 flex-shrink-0 ${
          isOpen ? "block" : "hidden"
        } md:block`}
      >
        <div className="p-4 border-b border-gray-700 flex justify-center">
          <img
          src={logo}
          alt="Logo"
          style={{
            marginTop:"10px",
            maxHeight: "100%",
            maxWidth: "100%",
            objectFit: "contain",
          }}
        />
        </div>

        <nav className="flex flex-col p-4 space-y-2">
          {items.map((it) => (
            <Link
              key={it.to}
              to={it.to}
              onClick={() => setIsOpen(false)}
              className={[
                "px-3 py-2 rounded transition",
                isActive(it.to)
                  ? "bg-orange-600 text-white font-semibold"
                  : "text-gray-200 hover:bg-orange-500/20",
              ].join(" ")}
            >
              {it.label}
            </Link>
          ))}
        </nav>
      </aside>

      {/* İçerik */}
      <main className="flex-1 bg-[#f4f5f7] overflow-y-auto">
        <div className="hidden md:block bg-[#1e2a2f] text-white px-6 py-4 text-center font-semibold sticky top-0 z-10">
          BOLD-POS HALI YIKAMA YöNETİM PANELİ
        </div>
        <div className="p-6">
          <div className="bg-white shadow-md p-6 rounded min-h-[500px]">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}
