// import React, { useEffect, useMemo, useState } from "react";
// import {
//   seedIfEmpty,
//   getFirms,
//   getServices,
//   addIntake,
//   addPayment,
//   listIntakesByFirm,
//   listPaymentsByFirm,
// } from "../lib/fakeStore";

// function pad(n){ return String(n).padStart(2,"0"); }
// function nowHuman() {
//   const d=new Date();
//   return `${pad(d.getDate())}.${pad(d.getMonth()+1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
// }
// function formatPhoneForWhatsApp(raw, defaultCountry="TR") {
//   if (!raw) return "";
//   let digits = String(raw).replace(/[^\d+]/g, "");
//   if (digits.startsWith("+")) digits = digits.slice(1);
//   if (defaultCountry === "TR") {
//     if (/^0\d{10}$/.test(digits)) return "9" + digits;
//     if (/^5\d{9}$/.test(digits)) return "90" + digits;
//     if (/^90\d{10}$/.test(digits)) return digits;
//   }
//   return digits;
// }

// export default function IntakeCreate() {
//   // seed
//   useEffect(() => { seedIfEmpty(); }, []);

//   const [firms, setFirms] = useState([]);
//   const [services, setServices] = useState([]);

//   const [selectedFirm, setSelectedFirm] = useState(null);
//   const [selectedService, setSelectedService] = useState(null);
//   const [qty, setQty] = useState("");

//   const [payOpen, setPayOpen] = useState(false);
//   const [payAmount, setPayAmount] = useState("");

//   const [sumSqm, setSumSqm] = useState(0);
//   const [sumCharges, setSumCharges] = useState(0);
//   const [sumPayments, setSumPayments] = useState(0);

//   const unitPrice = selectedService ? Number(selectedService.price) : 0;
//   const totalPrice = useMemo(() => {
//     const q = parseFloat((qty || "0").replace(",", "."));
//     if (!Number.isFinite(q) || q <= 0) return 0;
//     return +(q * unitPrice).toFixed(2);
//   }, [qty, unitPrice]);

//   useEffect(() => {
//     setFirms(getFirms());
//     setServices(getServices());
//   }, []);

//   // seçili firmaya göre özetler
//   useEffect(() => {
//     if (!selectedFirm) { setSumSqm(0); setSumCharges(0); setSumPayments(0); return; }
//     const ints = listIntakesByFirm(selectedFirm.id);
//     let sQty=0, sCharge=0;
//     ints.forEach((r)=>{
//       sQty += Number(r.qty||0);
//       sCharge += Number(r.totalPrice||0);
//     });
//     const pays = listPaymentsByFirm(selectedFirm.id);
//     let sPay=0; pays.forEach(p=>{ sPay += Number(p.amount||0) });

//     setSumSqm(+sQty.toFixed(2));
//     setSumCharges(+sCharge.toFixed(2));
//     setSumPayments(+sPay.toFixed(2));
//   }, [selectedFirm]);

//   const handleSave = () => {
//     if (!selectedFirm) return alert("Firma seçin");
//     if (!selectedService) return alert("Hizmet seçin");
//     const q = parseFloat((qty || "0").replace(",", "."));
//     if (!q || q <= 0) return alert("Geçerli miktar girin");

//     const payload = {
//       id: crypto.randomUUID(),
//       firmId: selectedFirm.id,
//       firmName: selectedFirm.name,
//       serviceKey: selectedService.key,
//       serviceName: selectedService.name,
//       serviceUnit: selectedService.unit,
//       unitPrice,
//       qty: q,
//       totalPrice,
//       status: "queued",
//       createdAtISO: new Date().toISOString(),
//       createdAtHuman: nowHuman(),
//     };
//     addIntake(payload);

//     // WhatsApp (varsayılan mesaj)
//     const phoneWa = formatPhoneForWhatsApp(selectedFirm?.phone1);
//     if (phoneWa) {
//       const msg = encodeURIComponent(
//         `ÜRÜN GİRİŞİ\nTarih: ${payload.createdAtHuman}\n`+
//         `Hizmet: ${payload.serviceName} (${payload.serviceUnit})\n`+
//         `Miktar: ${payload.qty}\nToplam: ₺${payload.totalPrice.toFixed(2)}\n`+
//         `Bakiye (yaklaşık): ₺${(sumCharges - sumPayments + payload.totalPrice).toFixed(2)}`
//       );
//       window.open(`https://wa.me/${phoneWa}?text=${msg}`, "_blank");
//     }

//     // form reset + özetleri tazele
//     setQty("");
//     // özetleri tekrar çek
//     const ints = listIntakesByFirm(selectedFirm.id);
//     let sQty=0, sCharge=0;
//     ints.forEach((r)=>{ sQty+=Number(r.qty||0); sCharge+=Number(r.totalPrice||0); });
//     const pays = listPaymentsByFirm(selectedFirm.id);
//     let sPay=0; pays.forEach(p=>{ sPay+=Number(p.amount||0); });
//     setSumSqm(+sQty.toFixed(2));
//     setSumCharges(+sCharge.toFixed(2));
//     setSumPayments(+sPay.toFixed(2));
//     alert("Kayit eklendi.");
//   };

//   const handlePaymentSave = () => {
//     if (!selectedFirm) return alert("Firma seçin");
//     const amount = parseFloat((payAmount || "0").replace(",", "."));
//     if (!amount || amount <= 0) return alert("Geçerli tutar girin");
//     const p = {
//       id: crypto.randomUUID(),
//       amount: +Number(amount).toFixed(2),
//       createdAtISO: new Date().toISOString(),
//       createdAtHuman: nowHuman(),
//     };
//     addPayment(selectedFirm.id, p);

//     // whatsapp bilgilendirme
//     const phoneWa = formatPhoneForWhatsApp(selectedFirm?.phone1);
//     if (phoneWa) {
//       const msg = encodeURIComponent(
//         `ÖDEME\nTarih: ${p.createdAtHuman}\nTutar: ₺${p.amount.toFixed(2)}\n`+
//         `Teşekkür ederiz.`
//       );
//       window.open(`https://wa.me/${phoneWa}?text=${msg}`, "_blank");
//     }

//     setPayOpen(false);
//     setPayAmount("");

//     const pays = listPaymentsByFirm(selectedFirm.id);
//     let sPay=0; pays.forEach(pp=>{ sPay += Number(pp.amount||0) });
//     setSumPayments(+sPay.toFixed(2));
//     alert("Ödeme kaydedildi.");
//   };

//   const balance = useMemo(()=> (sumCharges - sumPayments).toFixed(2), [sumCharges,sumPayments]);

//   return (
//     <div className="flex flex-col gap-4 min-h-[60vh]">
//       {/* Başlık */}
//       <div className="bg-black text-white text-center py-3 rounded font-bold">
//         Firma Girişi (LocalStorage)
//       </div>

//       {/* Form kartı */}
//       <div className="bg-[#0B8494] border-2 border-black rounded-md p-4 text-white">
//         {/* Tarih */}
//         <div className="flex items-center justify-between text-sm">
//           <span className="font-bold text-[#E6F8FF]">Tarih / Saat</span>
//           <span className="font-extrabold">{nowHuman()}</span>
//         </div>

//         {/* Firma */}
//         <div className="mt-3">
//           <div className="text-xs font-bold text-[#E6F8FF] mb-1">Firma</div>
//           <select
//             className="w-full rounded-md border-2 border-[#2a6fa3] bg-[#E6F8FF] text-[#0f3d3e] font-extrabold p-2"
//             value={selectedFirm?.id || ""}
//             onChange={(e)=>{
//               const f = firms.find(x=>x.id===e.target.value);
//               setSelectedFirm(f || null);
//             }}
//           >
//             <option value="">Firma seç</option>
//             {firms.map(f=>(
//               <option key={f.id} value={f.id}>{f.name}</option>
//             ))}
//           </select>
//         </div>

//         {/* Hizmet */}
//         <div className="mt-3">
//           <div className="text-xs font-bold text-[#E6F8FF] mb-1">Hizmet</div>
//           <select
//             className="w-full rounded-md border-2 border-[#2a6fa3] bg-[#E6F8FF] text-[#0f3d3e] font-extrabold p-2"
//             value={selectedService?.key || ""}
//             onChange={(e)=>{
//               const s = services.find(x=>x.key===e.target.value);
//               setSelectedService(s || null);
//             }}
//           >
//             <option value="">Hizmet seç</option>
//             {services.map(s=>(
//               <option key={s.key} value={s.key}>
//                 {s.name} (₺{s.price}/{s.unit})
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Miktar */}
//         <div className="mt-3">
//           <div className="text-xs font-bold text-[#E6F8FF] mb-1">
//             {selectedService?.unit==="Adet" ? "Adet" : selectedService?.unit==="m2" ? "Toplam m²" : "Miktar"}
//           </div>
//           <input
//             className="w-full rounded-md border-2 border-[#2a6fa3] bg-[#E6F8FF] text-[#0f3d3e] font-extrabold p-2"
//             placeholder={selectedService?.unit==="Adet" ? "örn. 12" : "örn. 32.5"}
//             value={qty}
//             onChange={(e)=>setQty(e.target.value)}
//             inputMode="decimal"
//           />
//         </div>

//         {/* Birim/Toplam */}
//         <div className="flex items-center justify-between mt-3">
//           <div className="text-xs font-bold text-[#E6F8FF]">Birim Fiyat (TL/{selectedService?.unit || "-"})</div>
//           <div className="text-sm font-extrabold">₺{unitPrice || 0}</div>
//         </div>

//         <div className="flex items-center justify-between mt-2 bg-[#134B70] text-white rounded px-3 py-2">
//           <div className="text-sm font-bold">Toplam Fiyat</div>
//           <div className="text-lg font-black text-[#FFE082]">₺{totalPrice.toFixed(2)}</div>
//         </div>

//         {/* Aksiyonlar */}
//         <div className="flex gap-2 mt-3">
//           <button className="flex-1 rounded bg-[#134B70] text-white font-black py-2" onClick={handleSave}>
//             Kaydet
//           </button>
//           <button
//             className="flex-1 rounded bg-[#134B70] text-white font-black py-2 disabled:opacity-50"
//             disabled={!selectedFirm}
//             onClick={()=>{ setPayOpen(true); }}
//           >
//             Ödeme Al
//           </button>
//           <button
//             className="flex-1 rounded bg-[#134B70] text-white font-black py-2 disabled:opacity-50"
//             disabled={!selectedFirm?.phone1}
//             onClick={()=>{
//               const phoneWa = formatPhoneForWhatsApp(selectedFirm?.phone1);
//               if (!phoneWa) return alert("Telefon yok");
//               const msg = encodeURIComponent("Merhaba, bilgi için yazıyorum.");
//               window.open(`https://wa.me/${phoneWa}?text=${msg}`, "_blank");
//             }}
//           >
//             WhatsApp
//           </button>
//         </div>
//       </div>

//       {/* Toplamlar kartı */}
//       <div className="bg-black text-white rounded p-4">
//         <div className="text-center font-extrabold mb-2">Güncel Bakiye</div>
//         <div className="flex items-center justify-between py-1">
//           <span>Toplam Ücret</span><span className="font-black">₺{sumCharges.toFixed(2)}</span>
//         </div>
//         <div className="flex items-center justify-between py-1">
//           <span>Toplam Ödeme</span><span className="font-black">₺{sumPayments.toFixed(2)}</span>
//         </div>
//         <div className="border-t border-neutral-700 my-2" />
//         <div className="flex items-center justify-between py-1">
//           <span className="font-extrabold">Bakiye</span><span className="font-black">₺{balance}</span>
//         </div>
//         <div className="flex items-center justify-between py-1">
//           <span>Toplam Miktar</span>
//           <span className="font-black">
//             {sumSqm.toFixed(2)} {selectedService?.unit || ""}
//           </span>
//         </div>
//       </div>

//       {/* Ödeme modalı (basit) */}
//       {payOpen && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
//           <div className="bg-white rounded-xl p-4 w-full max-w-sm">
//             <div className="text-lg font-extrabold mb-3">Ödeme Al</div>
//             <div className="text-xs font-bold text-[#0f3d3e] mb-1">Tutar (TL)</div>
//             <input
//               className="w-full rounded-md border-2 border-[#2a6fa3] bg-[#E6F8FF] text-[#0f3d3e] font-extrabold p-2"
//               placeholder="örn. 500"
//               value={payAmount}
//               onChange={(e)=>setPayAmount(e.target.value)}
//               inputMode="decimal"
//             />
//             <div className="flex gap-2 justify-end mt-3">
//               <button className="px-3 py-2 rounded bg-neutral-600 text-white font-bold" onClick={()=>setPayOpen(false)}>İptal</button>
//               <button className="px-3 py-2 rounded bg-[#0B8494] text-white font-black" onClick={handlePaymentSave}>Kaydet</button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
import React, { useEffect, useMemo, useState } from "react";
import {
  seedIfEmpty,
  getFirms,
  getServices,
  addIntake,
  addPayment,
  listIntakesByFirm,
  listPaymentsByFirm,
} from "../lib/fakeStore";

function pad(n){ return String(n).padStart(2,"0"); }
function nowHuman() {
  const d=new Date();
  return `${pad(d.getDate())}.${pad(d.getMonth()+1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function formatPhoneForWhatsApp(raw, defaultCountry="TR") {
  if (!raw) return "";
  let digits = String(raw).replace(/[^\d+]/g, "");
  if (digits.startsWith("+")) digits = digits.slice(1);
  if (defaultCountry === "TR") {
    if (/^0\d{10}$/.test(digits)) return "9" + digits;
    if (/^5\d{9}$/.test(digits)) return "90" + digits;
    if (/^90\d{10}$/.test(digits)) return digits;
  }
  return digits;
}

export default function IntakeCreate() {
  useEffect(() => { seedIfEmpty(); }, []);

  const [firms, setFirms] = useState([]);
  const [services, setServices] = useState([]);

  const [selectedFirm, setSelectedFirm] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [qty, setQty] = useState("");

  const [payOpen, setPayOpen] = useState(false);
  const [payAmount, setPayAmount] = useState("");

  const [sumSqm, setSumSqm] = useState(0);
  const [sumCharges, setSumCharges] = useState(0);
  const [sumPayments, setSumPayments] = useState(0);

  const unitPrice = selectedService ? Number(selectedService.price) : 0;
  const totalPrice = useMemo(() => {
    const q = parseFloat((qty || "0").replace(",", "."));
    if (!Number.isFinite(q) || q <= 0) return 0;
    return +(q * unitPrice).toFixed(2);
  }, [qty, unitPrice]);

  useEffect(() => {
    setFirms(getFirms());
    setServices(getServices());
  }, []);

  useEffect(() => {
    if (!selectedFirm) { setSumSqm(0); setSumCharges(0); setSumPayments(0); return; }
    const ints = listIntakesByFirm(selectedFirm.id);
    let sQty=0, sCharge=0;
    ints.forEach((r)=>{ sQty += Number(r.qty||0); sCharge += Number(r.totalPrice||0); });
    const pays = listPaymentsByFirm(selectedFirm.id);
    let sPay=0; pays.forEach(p=>{ sPay += Number(p.amount||0) });

    setSumSqm(+sQty.toFixed(2));
    setSumCharges(+sCharge.toFixed(2));
    setSumPayments(+sPay.toFixed(2));
  }, [selectedFirm]);

  const handleSave = () => {
    if (!selectedFirm) return alert("Firma seçin");
    if (!selectedService) return alert("Hizmet seçin");
    const q = parseFloat((qty || "0").replace(",", "."));
    if (!q || q <= 0) return alert("Geçerli miktar girin");

    const payload = {
      id: crypto.randomUUID(),
      firmId: selectedFirm.id,
      firmName: selectedFirm.name,
      serviceKey: selectedService.key,
      serviceName: selectedService.name,
      serviceUnit: selectedService.unit,
      unitPrice,
      qty: q,
      totalPrice,
      status: "queued",
      createdAtISO: new Date().toISOString(),
      createdAtHuman: nowHuman(),
    };
    addIntake(payload);

    const phoneWa = formatPhoneForWhatsApp(selectedFirm?.phone1);
    if (phoneWa) {
      const msg = encodeURIComponent(
        `ÜRÜN GİRİŞİ\nTarih: ${payload.createdAtHuman}\n`+
        `Hizmet: ${payload.serviceName} (${payload.serviceUnit})\n`+
        `Miktar: ${payload.qty}\nToplam: ₺${payload.totalPrice.toFixed(2)}\n`+
        `Bakiye (yaklaşık): ₺${(sumCharges - sumPayments + payload.totalPrice).toFixed(2)}`
      );
      window.open(`https://wa.me/${phoneWa}?text=${msg}`, "_blank");
    }

    setQty("");

    const ints = listIntakesByFirm(selectedFirm.id);
    let sQty=0, sCharge=0;
    ints.forEach((r)=>{ sQty+=Number(r.qty||0); sCharge+=Number(r.totalPrice||0); });
    const pays = listPaymentsByFirm(selectedFirm.id);
    let sPay=0; pays.forEach(p=>{ sPay+=Number(p.amount||0); });
    setSumSqm(+sQty.toFixed(2));
    setSumCharges(+sCharge.toFixed(2));
    setSumPayments(+sPay.toFixed(2));
    alert("Kayit eklendi.");
  };

  const handlePaymentSave = () => {
    if (!selectedFirm) return alert("Firma seçin");
    const amount = parseFloat((payAmount || "0").replace(",", "."));
    if (!amount || amount <= 0) return alert("Geçerli tutar girin");
    const p = {
      id: crypto.randomUUID(),
      amount: +Number(amount).toFixed(2),
      createdAtISO: new Date().toISOString(),
      createdAtHuman: nowHuman(),
    };
    addPayment(selectedFirm.id, p);

    const phoneWa = formatPhoneForWhatsApp(selectedFirm?.phone1);
    if (phoneWa) {
      const msg = encodeURIComponent(
        `ÖDEME\nTarih: ${p.createdAtHuman}\nTutar: ₺${p.amount.toFixed(2)}\nTeşekkür ederiz.`
      );
      window.open(`https://wa.me/${phoneWa}?text=${msg}`, "_blank");
    }

    setPayOpen(false);
    setPayAmount("");

    const pays = listPaymentsByFirm(selectedFirm.id);
    let sPay=0; pays.forEach(pp=>{ sPay += Number(pp.amount||0) });
    setSumPayments(+sPay.toFixed(2));
    alert("Ödeme kaydedildi.");
  };

  const balance = useMemo(()=> (sumCharges - sumPayments).toFixed(2), [sumCharges,sumPayments]);

  return (
    <div className="flex flex-col gap-4">
      {/* Üst başlık */}
      <div className="bg-black text-white text-center py-3 rounded font-bold">
        Firma Girişi (LocalStorage)
      </div>

      {/* İKİ SÜTUN: sol = form (1. görsel), sağ = toplamlar+aksiyonlar (2. görsel) */}
      <div
        className="
          grid gap-4
          md:grid-cols-2
          auto-rows-fr
          min-h-[60vh] md:min-h-[70vh]
        "
      >
        {/* SOL: Form paneli */}
        <div className="bg-[#0B8494] border-2 border-black rounded-md p-4 text-white flex flex-col">
          {/* üst satır: tarih */}
          <div className="flex items-center justify-between text-sm">
            <span className="font-bold text-[#E6F8FF]">Tarih / Saat</span>
            <span className="font-extrabold">{nowHuman()}</span>
          </div>

          {/* firma */}
          <div className="mt-3">
            <div className="text-xs font-bold text-[#E6F8FF] mb-1">Firma</div>
            <select
              className="w-full rounded-md border-2 border-[#2a6fa3] bg-[#E6F8FF] text-[#0f3d3e] font-extrabold p-2"
              value={selectedFirm?.id || ""}
              onChange={(e)=>{
                const f = firms.find(x=>x.id===e.target.value);
                setSelectedFirm(f || null);
              }}
            >
              <option value="">Firma seç</option>
              {firms.map(f=>(
                <option key={f.id} value={f.id}>{f.name}</option>
              ))}
            </select>
          </div>

          {/* hizmet */}
          <div className="mt-3">
            <div className="text-xs font-bold text-[#E6F8FF] mb-1">Hizmet</div>
            <select
              className="w-full rounded-md border-2 border-[#2a6fa3] bg-[#E6F8FF] text-[#0f3d3e] font-extrabold p-2"
              value={selectedService?.key || ""}
              onChange={(e)=>{
                const s = services.find(x=>x.key===e.target.value);
                setSelectedService(s || null);
              }}
            >
              <option value="">Hizmet seç</option>
              {services.map(s=>(
                <option key={s.key} value={s.key}>
                  {s.name} (₺{s.price}/{s.unit})
                </option>
              ))}
            </select>
          </div>

          {/* miktar */}
          <div className="mt-3">
            <div className="text-xs font-bold text-[#E6F8FF] mb-1">
              {selectedService?.unit==="Adet" ? "Adet" : selectedService?.unit==="m2" ? "Toplam m²" : "Miktar"}
            </div>
            <input
              className="w-full rounded-md border-2 border-[#2a6fa3] bg-[#E6F8FF] text-[#0f3d3e] font-extrabold p-2"
              placeholder={selectedService?.unit==="Adet" ? "örn. 12" : "örn. 32.5"}
              value={qty}
              onChange={(e)=>setQty(e.target.value)}
              inputMode="decimal"
            />
          </div>

          {/* birim/toplam */}
          <div className="flex items-center justify-between mt-3">
            <div className="text-xs font-bold text-[#E6F8FF]">
              Birim Fiyat (TL/{selectedService?.unit || "-"})
            </div>
            <div className="text-sm font-extrabold">₺{unitPrice || 0}</div>
          </div>

          <div className="flex items-center justify-between mt-2 bg-[#134B70] text-white rounded px-3 py-2">
            <div className="text-sm font-bold">Toplam Fiyat</div>
            <div className="text-lg font-black text-[#FFE082]">₺{totalPrice.toFixed(2)}</div>
          </div>

          {/* alt butonlar (sol panel içinde küçük kalsın) */}
          <div className="grid grid-cols-1 gap-3 mt-4">
            <button className="w-full rounded-lg bg-[#eeb006] text-white font-black py-4" onClick={handleSave}>
              Kaydet
            </button>
            <button
              className="w-full rounded-lg bg-[#FF0000] text-white font-black py-4 disabled:opacity-50"
              disabled={!selectedFirm}
              onClick={()=> setPayOpen(true)}
            >
              Ödeme Al
            </button>
            <button
              className="w-full rounded-lg bg-[#7CFC00] text-white font-black py-4 disabled:opacity-50"
              disabled={!selectedFirm?.phone1}
              onClick={()=>{
                const phoneWa = formatPhoneForWhatsApp(selectedFirm?.phone1);
                if (!phoneWa) return alert("Telefon yok");
                const msg = encodeURIComponent("Merhaba, bilgi için yazıyorum.");
                window.open(`https://wa.me/${phoneWa}?text=${msg}`, "_blank");
              }}
            >
              WhatsApp
            </button>
          </div>
        </div>

        {/* SAĞ: 2. görsel - toplamlar + büyük butonlar */}
        <div className="bg-[#0B8494] border-2 border-black rounded-md p-4 text-white flex flex-col">
          {/* TOPLAM KARTI */}
          <div className="bg-black text-white rounded p-4 flex-1">
            <div className="text-center font-extrabold mb-2">Güncel Bakiye</div>
            <div className="flex items-center justify-between py-1">
              <span>Toplam Ücret</span><span className="font-black">₺{sumCharges.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between py-1">
              <span>Toplam Ödeme</span><span className="font-black">₺{sumPayments.toFixed(2)}</span>
            </div>
            <div className="border-t border-neutral-700 my-2" />
            <div className="flex items-center justify-between py-1">
              <span className="font-extrabold">Bakiye</span>
              <span className="font-black">₺{(sumCharges - sumPayments).toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between py-1">
              <span>Toplam Miktar</span>
              <span className="font-black">{sumSqm.toFixed(2)} {selectedService?.unit || ""}</span>
            </div>
          </div>

         
        </div>
      </div>

      {/* ÖDEME MODALI */}
      {payOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-4 w-full max-w-sm">
            <div className="text-lg font-extrabold mb-3">Ödeme Al</div>
            <div className="text-xs font-bold text-[#0f3d3e] mb-1">Tutar (TL)</div>
            <input
              className="w-full rounded-md border-2 border-[#2a6fa3] bg-[#E6F8FF] text-[#0f3d3e] font-extrabold p-2"
              placeholder="örn. 500"
              value={payAmount}
              onChange={(e)=>setPayAmount(e.target.value)}
              inputMode="decimal"
            />
            <div className="flex gap-2 justify-end mt-3">
              <button className="px-3 py-2 rounded bg-neutral-600 text-white font-bold" onClick={()=>setPayOpen(false)}>İptal</button>
              <button className="px-3 py-2 rounded bg-[#0B8494] text-white font-black" onClick={handlePaymentSave}>Kaydet</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
