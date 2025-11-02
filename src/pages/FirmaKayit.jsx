// // import React from "react";
// // import { Link } from "react-router-dom";

// // // Projede /src/assets/... altında olduklarını varsayıyorum.
// // // Eğer public klasöründeyse import yerine doğrudan /assets/... yolu kullan.
// // import worker3 from "../assets/worker3.png";
// // import muhasebe7 from "../assets/muhasebe7.png";

// // export default function FirmaKayit() {
// //   const base = "/admin/manage-listings"; // rotanı burada değiştir
// //   const items = [
// //     { to: `${base}/kayit`,        label: "Kayit" },
// //     { to: `${base}/sirada`,       label: "Sırada" },
// //     { to: `${base}/yikandi`,      label: "Yıkandı" },
// //     { to: `${base}/paketlendi`,   label: "Paketlendi" },
// //     { to: `${base}/teslim-alindi`,label: "Teslim Alındı" },
// //     { to: `${base}/odemeler`,     label: "Odemeler" },
// //   ];

// //   return (
// //     <div className="mt-4 md:mt-6">
// //       {/* üstte biraz boşluk */}
// //       <div className="mb-4 md:mb-6" />

// //       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
// //         {/* Sol/merkez: 3x2 butonlar */}
// //         <div className="lg:col-span-2">
// //           <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
// //             {items.map((it) => (
// //               <Link
// //                 key={it.to}
// //                 to={it.to}
// //                 className="relative group flex items-center justify-center h-28 rounded-xl
// //                            border border-orange-200 bg-orange-50 hover:bg-orange-100
// //                            transition shadow-sm hover:shadow-md"
// //               >
// //                 <span className="text-base md:text-lg font-semibold text-orange-800">
// //                   {it.label}
// //                 </span>

// //                 {/* buton içi küçük görsel */}
// //                 <img
// //                   src={muhasebe7}
// //                   alt=""
// //                   className="pointer-events-none absolute bottom-2 right-2 h-10 opacity-60 group-hover:opacity-80"
// //                 />
// //               </Link>
// //             ))}
// //           </div>
// //         </div>

// //         {/* Sağ: illüstrasyon (büyük ekranlarda görünsün) */}
// //         <div className="hidden lg:block">
// //           <div className="rounded-xl bg-orange-50 border border-orange-200 p-4 flex items-center justify-center">
// //             <img
// //               src={worker3}
// //               alt="Worker"
// //               className="max-h-64 object-contain"
// //             />
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }
// import React from "react";
// import { Link } from "react-router-dom";

// import worker3 from "../assets/worker3.png";
// import muhasebe7 from "../assets/muhasebe7.png";

// export default function FirmaKayit() {
//   const base = "/admin/manage-listings"; // ihtiyaca göre değiştir
//   const items = [
//     { to: `${base}/kayit`,         label: "Kayit" },
//     { to: `${base}/sirada`,        label: "Sırada" },
//     { to: `${base}/yikandi`,       label: "Yıkandı" },
//     { to: `${base}/paketlendi`,    label: "Paketlendi" },
//     { to: `${base}/teslim-alindi`, label: "Teslim Alındı" },
//     { to: `${base}/odemeler`,      label: "Odemeler" },
//   ];

//   return (
//     <div className="flex flex-col gap-4 min-h-[calc(100vh-200px)]">
//       {/* Kartın içindeki boşlukları da hesaba katıp ekranı doldurması için min-height verdik.
//           İstersen AdminLayout'taki kartın min-h değerini kaldırabilirsin. */}

//       {/* Üst: Görsel alanı (esneyen) */}
//       <section className="flex-1 flex items-center justify-center rounded-xl border">
//         <img
//           src={worker3}
//           alt="Worker"
//           className="max-h-[50vh] w-auto object-contain p-4"
//         />
//       </section>

//       {/* Alt: 3x2 butonlar */}
//       <section className="grid grid-cols-2 sm:grid-cols-3 gap-4">
//         {items.map((it) => (
//           <Link
//             key={it.to}
//             to={it.to}
//             className="relative group flex items-center justify-center h-28 rounded-xl
//                        border border-orange-200 bg-orange-50 hover:bg-orange-100
//                        transition shadow-sm hover:shadow-md"
//           >
//             <span className="text-base md:text-lg font-semibold text-orange-800">
//               {it.label}
//             </span>

//             <img
//               src={muhasebe7}
//               alt=""
//               className="pointer-events-none absolute bottom-2 right-2 h-10 opacity-60 group-hover:opacity-80"
//             />
//           </Link>
//         ))}
//       </section>
//     </div>
//   );
// }
import React from "react";
import { Link } from "react-router-dom";

import worker3 from "../assets/worker3.png";

// İkonlar
import tracking2 from "../assets/tracking2.png";        // 1. (biraz daha büyük)
import mobileuser2 from "../assets/mobileuser2.png";      // 2.
import delete2 from "../assets/delete2.png";            // 3.
import Musteri  from "../assets/musteri.png";            // 4. (dosya adı 'muster.png' ise aynen bırak)
import teslimalindi from "../assets/teslimalindi.png";  // 5.
import payment4 from "../assets/payment4.png";          // 6.

export default function FirmaKayit() {
  const base = "/admin/manage-listings"; // rotanı burada gerekirse değiştir

  const items = [
    {
      to: `${base}/kayit`,
      label: "Kayit",
      img: tracking2,
      // 1. ikon daha büyük
      imgClass: "h-24 md:h-28", // diğerleri h-20 md:h-24
      cardBg: "from-orange-500 to-orange-600",
    },
    {
      to: `${base}/sirada`,
      label: "Sırada",
      img: mobileuser2,
      imgClass: "h-20 md:h-24",
      cardBg: "from-cyan-600 to-cyan-700",
    },
    {
      to: `${base}/yikandi`,
      label: "Yıkandı",
      img: delete2,
      imgClass: "h-20 md:h-24",
      cardBg: "from-emerald-600 to-emerald-700",
    },
    {
      to: `${base}/paketlendi`,
      label: "Paketlendi",
      img: Musteri ,
      imgClass: "h-20 md:h-24",
      cardBg: "from-indigo-600 to-indigo-700",
    },
    {
      to: `${base}/teslim-alindi`,
      label: "Teslim Alındı",
      img: teslimalindi,
      imgClass: "h-20 md:h-24",
      cardBg: "from-fuchsia-600 to-fuchsia-700",
    },
    {
      to: `${base}/odemeler`,
      label: "Odemeler",
      img: payment4,
      imgClass: "h-20 md:h-24",
      cardBg: "from-rose-600 to-rose-700",
    },
  ];

  return (
    <div className="flex flex-col gap-4 min-h-[calc(100vh-200px)]">
      {/* Üst: Görsel alanı */}
      <section className="flex-1 flex items-center justify-center rounded-xl border border-orange-200 bg-orange-50">
        <img
          src={worker3}
          alt="Worker"
          className="max-h-[30vh] w-auto object-contain p-4"
        />
      </section>

      {/* Alt: 3x2 butonlar */}
      <section className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {items.map((it) => (
          <Link
            key={it.to}
            to={it.to}
            className="group rounded-2xl border border-black/5 shadow-sm hover:shadow-lg
                       transition-transform hover:-translate-y-0.5 focus:outline-none focus:ring-2
                       focus:ring-offset-2 focus:ring-orange-400 bg-gradient-to-br"
            style={{ backgroundImage: undefined }}
          >
            <div className={`rounded-2xl bg-gradient-to-br ${it.cardBg} text-white h-32 md:h-40
                             flex flex-col items-center justify-center relative overflow-hidden`}>
              {/* ikon */}
              <img
                src={it.img}
                alt=""
                className={`${it.imgClass} object-contain mb-1 md:mb-2 drop-shadow`}
                draggable={false}
              />
              {/* başlık */}
              <span className="text-lg md:text-2xl font-extrabold tracking-tight">
                {it.label}
              </span>

              {/* parlama efekti */}
              <span className="pointer-events-none absolute -top-8 -right-8 w-24 h-24 rounded-full bg-white/10 blur-2xl" />
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
