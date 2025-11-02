// // import React from "react";
// // import { Routes, Route, Navigate } from "react-router-dom";
// // import PrivateRoute from "./PrivateRouter";
// // import AdminLayout from "../layouts/AdminLayout";

// // // Sayfa yer tutucuları
// // import FirmaKayit from "../pages/FirmaKayit";
// // import MusteriKayit from "../pages/MusteriKayit";
// // import Muhasebe from "../pages/Muhasebe";
// // import Ayarlar from "../pages/Ayarlar";
// // import Login from "../pages/Login";
// // import IntakeCreate from "../pages/IntakeCreate";

// // export function AppRouter() {
// //   return (
// //     <Route
// //   path="/admin"
// //   element={
// //     <PrivateRoute>
// //       <AdminLayout />
// //     </PrivateRoute>
// //   }
// // >
// //   {/* /admin açılırsa Firma Kayit grid'i */}
// //   <Route index element={<Navigate to="firma-kayit" replace />} />

// //   {/* Firma Kayit grid sayfan (butonlar) */}
// //   <Route path="firma-kayit" element={<FirmaKayit />} />

// //   {/* BUTON "Kayit" → IntakeCreate */}
// //   <Route path="manage-listings/kayit" element={<IntakeCreate />} />

// //   {/* diğerleri örnek */}
// //   {/* <Route path="manage-listings/sirada" element={<div>Sırada</div>} />
// //   <Route path="manage-listings/yikandi" element={<div>Yıkandı</div>} />
// //   <Route path="manage-listings/paketlendi" element={<div>Paketlendi</div>} />
// //   <Route path="manage-listings/teslim-alindi" element={<div>Teslim Alındı</div>} />
// //   <Route path="manage-listings/odemeler" element={<div>Odemeler</div>} /> */}

// //   <Route path="musteri-kayit" element={<MusteriKayit />} />
// //   <Route path="muhasebe" element={<Muhasebe />} />
// //   <Route path="ayarlar" element={<Ayarlar />} />
// // </Route>
// //   );
// // }

// // export default AppRouter;
// import React from "react";
// import { Routes, Route, Navigate } from "react-router-dom";

// // layout & guard
// import PrivateRoute from "./PrivateRouter";
// import AdminLayout from "../layouts/AdminLayout";

// // pages
// import FirmaKayit from "../pages/FirmaKayit";
// import MusteriKayit from "../pages/MusteriKayit";
// import Muhasebe from "../pages/Muhasebe";
// import Ayarlar from "../pages/Ayarlar";
// import IntakeCreate from "../pages/IntakeCreate";
// import Sirada from "../pages/Sirada";
// import Login from "../pages/Login";

// export default function AppRouter() {
//   return (
//     <Routes>
//       {/* public */}
//       <Route path="/login" element={<Login />} />

//       {/* protected */}
//       <Route
//         path="/admin"
//         element={
//           <PrivateRoute>
//             <AdminLayout />
//           </PrivateRoute>
//         }
//       >
//         {/* /admin => /admin/firma-kayit */}
//         <Route index element={<Navigate to="firma-kayit" replace />} />

//         {/* sol menü başlıkları */}
//         <Route path="firma-kayit" element={<FirmaKayit />} />
//         <Route path="musteri-kayit" element={<MusteriKayit />} />
//         <Route path="muhasebe" element={<Muhasebe />} />
//         <Route path="ayarlar" element={<Ayarlar />} />

//         {/* Firma Kayit içindeki alt buton rotaları */}
//         <Route path="manage-listings/kayit" element={<IntakeCreate />} />
//         <Route path="manage-listings/sirada" element={<Sirada/>} />
//         {/* <Route path="manage-listings/yikandi" element={<div>Yıkandı</div>} />
//         <Route path="manage-listings/paketlendi" element={<div>Paketlendi</div>} />
//         <Route path="manage-listings/teslim-alindi" element={<div>Teslim Alındı</div>} />
//         <Route path="manage-listings/odemeler" element={<div>Odemeler</div>} /> */}
//       </Route>

//       {/* fallback */}
//       <Route path="*" element={<Navigate to="/admin" replace />} />
//     </Routes>
//   );
// }
// src/router/AppRouter.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// layout & guard
import PrivateRoute from "./PrivateRouter";
import AdminLayout from "../layouts/AdminLayout";

// pages
import FirmaKayit from "../pages/FirmaKayit";
import MusteriKayit from "../pages/MusteriKayit";
import Muhasebe from "../pages/Muhasebe";
import Settings from "../pages/Settings";        // Ayarlar ana sayfa (grid)
import IntakeCreate from "../pages/IntakeCreate";
import Sirada from "../pages/Sirada";
import Login from "../pages/Login";

export default function AppRouter() {
  return (
    <Routes>
      {/* public */}
      <Route path="/login" element={<Login />} />

      {/* protected */}
      <Route
        path="/admin"
        element={
          <PrivateRoute>
            <AdminLayout />
          </PrivateRoute>
        }
      >
        {/* /admin => /admin/firma-kayit */}
        <Route index element={<Navigate to="firma-kayit" replace />} />

        {/* sol menü başlıkları */}
        <Route path="firma-kayit" element={<FirmaKayit />} />
        <Route path="musteri-kayit" element={<MusteriKayit />} />
        <Route path="muhasebe" element={<Muhasebe />} />

        {/* AYARLAR */}
        <Route path="ayarlar" element={<Settings/>} />
        <Route path="ayarlar/sms-kayitlari" element={<div className="p-4">SMS Kayitları</div>} />
        <Route path="ayarlar/sms-ayarlar" element={<div className="p-4">SMS Ayarları</div>} />
        <Route path="ayarlar/sms-sablonu" element={<div className="p-4">SMS Şablonu</div>} />
        <Route path="ayarlar/firma-bilgisi" element={<div className="p-4">Firma Bilgisi</div>} />
        <Route path="ayarlar/musteri-kayitlari" element={<div className="p-4">Musteri  Kayitları</div>} />
        <Route path="ayarlar/toptanci-firmalar" element={<div className="p-4">Toptancı Firmalar</div>} />
        <Route path="ayarlar/urun-hizmet" element={<div className="p-4">Ürün/Hizmet Ayarları</div>} />
        <Route path="ayarlar/kullanici-ayarlari" element={<div className="p-4">Kullanıcı Ayarları</div>} />
        <Route path="ayarlar/yazici-ayarlari" element={<div className="p-4">Yazıcı Ayarları</div>} />
        <Route path="ayarlar/duyurular" element={<div className="p-4">Duyurular</div>} />
        <Route path="ayarlar/gorunum" element={<div className="p-4">Dil & Görünüm Ayarları</div>} />
        <Route path="ayarlar/kvkk" element={<div className="p-4">KVKK</div>} />

        {/* Firma Kayit alt buton rotaları */}
        <Route path="manage-listings/kayit" element={<IntakeCreate />} />
        <Route path="manage-listings/sirada" element={<Sirada />} />
        {/* <Route path="manage-listings/yikandi" element={<div>Yıkandı</div>} />
        <Route path="manage-listings/paketlendi" element={<div>Paketlendi</div>} />
        <Route path="manage-listings/teslim-alindi" element={<div>Teslim Alındı</div>} />
        <Route path="manage-listings/odemeler" element={<div>Odemeler</div>} /> */}
      </Route>

      {/* fallback */}
      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes>
  );
}
