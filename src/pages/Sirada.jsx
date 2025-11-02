// import React, { useEffect, useMemo, useState } from "react";
// import { listQueuedBetween, seedIfEmpty, updateIntake } from "../lib/fakeStore";
// import { useNavigate } from "react-router-dom";

// function pad(n){ return String(n).padStart(2,"0"); }
// function startOfDay(d){ const x=new Date(d); x.setHours(0,0,0,0); return x; }
// function endOfDay(d){ const x=new Date(d); x.setHours(23,59,59,999); return x; }
// function fmt(iso){
//   if(!iso) return "-";
//   try{
//     const d = new Date(iso);
//     return `${pad(d.getDate())}.${pad(d.getMonth()+1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
//   }catch{return iso;}
// }

// export default function Sirada(){
//   const navigate = useNavigate();
//   useEffect(()=>{ seedIfEmpty(); }, []);

//   const [fromDate, setFromDate] = useState(()=> new Date());
//   const [toDate, setToDate]     = useState(()=> new Date());
//   const [rows, setRows]         = useState([]);

//   const refresh = () => {
//     const f = startOfDay(fromDate).getTime();
//     const t = endOfDay(toDate).getTime();
//     setRows(listQueuedBetween(f, t));
//   };

//   useEffect(refresh, [fromDate, toDate]);

//   const advance = (item) => {
//     const nowIso = new Date().toISOString();
//     updateIntake(item.id, { status: "washed", washedAtISO: nowIso });
//     refresh();
//     navigate("/admin/manage-listings/yikandi"); // mobilde 'Yıkandı' ekrana geçiyordun
//   };

//   const today = () => {
//     const d = new Date();
//     setFromDate(d); setToDate(d);
//   };

//   return (
//     <div className="flex flex-col gap-3">
//       {/* üst bar / filtre */}
//       <div className="flex items-center gap-2">
//         <label className="text-sm font-semibold text-white/90">Başlangıç:</label>
//         <input
//           type="date"
//           className="rounded border px-2 py-1 text-sm"
//           value={`${fromDate.getFullYear()}-${pad(fromDate.getMonth()+1)}-${pad(fromDate.getDate())}`}
//           onChange={(e)=> setFromDate(new Date(e.target.value))}
//         />
//         <label className="text-sm font-semibold text-white/90 ml-3">Bitiş:</label>
//         <input
//           type="date"
//           className="rounded border px-2 py-1 text-sm"
//           value={`${toDate.getFullYear()}-${pad(toDate.getMonth()+1)}-${pad(toDate.getDate())}`}
//           onChange={(e)=> setToDate(new Date(e.target.value))}
//         />
//         <button
//           onClick={today}
//           className="ml-auto rounded bg-white text-teal-700 text-sm font-bold px-3 py-1 border border-teal-700"
//         >
//           Bugüne dön
//         </button>
//       </div>

//       {/* liste */}
//       {rows.length === 0 ? (
//         <div className="text-center text-white font-semibold py-6">Sırada Kayit yok.</div>
//       ) : (
//         <ul className="space-y-3">
//           {rows.map((it)=>(
//             <li key={it.id} className="bg-[#134B70] text-white rounded-xl border-2 border-black p-4">
//               <div className="flex items-center gap-3 flex-wrap">
//                 <span className="bg-amber-300 text-black font-black px-3 py-1 rounded-lg border-2 border-black">
//                   {it.orderNo || "F-???"}
//                 </span>
//                 <div className="font-extrabold">{it.firmName} — <span className="font-black">{it.serviceName}</span></div>
//                 <div className="ml-auto text-sm opacity-90">Alım: {fmt(it.createdAtISO)}</div>
//               </div>

//               <div className="grid md:grid-cols-3 gap-1 mt-2 text-sm">
//                 <div>Miktar: <b>{it.qty ?? it.sqm} {it.serviceUnit}</b></div>
//                 <div>Birim: <b>₺{Number(it.unitPrice).toFixed(2)}</b> / {it.serviceUnit}</div>
//                 <div>Tutar: <b>₺{Number(it.totalPrice).toFixed(2)}</b></div>
//               </div>

//               <div className="mt-3">
//                 <button
//                   onClick={()=>advance(it)}
//                   className="w-full md:w-auto px-4 py-2 rounded-lg bg-[#0B8494] border-2 border-black font-black hover:brightness-110"
//                 >
//                   Yıkandı
//                 </button>
//               </div>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }
import React, { useEffect, useMemo, useState } from "react";
import {
  listQueuedBetween,
  seedIfEmpty,
  updateIntake,
} from "../lib/fakeStore";
import { useNavigate } from "react-router-dom";

/* helpers */
const pad = (n) => String(n).padStart(2, "0");
const startOfDay = (d) => { const x = new Date(d); x.setHours(0,0,0,0); return x; };
const endOfDay   = (d) => { const x = new Date(d); x.setHours(23,59,59,999); return x; };
const fmt = (iso) => {
  if (!iso) return "-";
  try {
    const d = new Date(iso);
    return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} ${pad(
      d.getHours()
    )}:${pad(d.getMinutes())}`;
  } catch {
    return iso;
  }
};

export default function Sirada() {
  const navigate = useNavigate();

  /* seed once */
  useEffect(() => { seedIfEmpty(); }, []);

  const [fromDate, setFromDate] = useState(() => new Date());
  const [toDate, setToDate] = useState(() => new Date());
  const [allTime, setAllTime] = useState(false);
  const [rows, setRows] = useState([]);

  const refresh = () => {
    const f = allTime ? undefined : startOfDay(fromDate).getTime();
    const t = allTime ? undefined : endOfDay(toDate).getTime();
    setRows(listQueuedBetween(f, t));
  };

  /* first load + storage ping dinle */
  useEffect(() => {
    refresh();
    const onStorage = (e) => {
      if (e.key === "ekmekkapisi_bump") refresh();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(refresh, [fromDate, toDate, allTime]);

  const today = () => {
    const d = new Date();
    setFromDate(d);
    setToDate(d);
  };

  const advance = (item) => {
    const nowIso = new Date().toISOString();
    updateIntake(item.id, { status: "washed", washedAtISO: nowIso });
    refresh();
    navigate("/admin/manage-listings/yikandi");
  };

  return (
    <div className="flex flex-col gap-3">
      {/* filtre bar */}
      <div className="flex items-center gap-2">
        <label className="text-sm font-semibold text-white/90">Başlangıç:</label>
        <input
          type="date"
          className="rounded border px-2 py-1 text-sm"
          value={`${fromDate.getFullYear()}-${pad(fromDate.getMonth()+1)}-${pad(fromDate.getDate())}`}
          onChange={(e)=> setFromDate(new Date(e.target.value))}
          disabled={allTime}
        />
        <label className="text-sm font-semibold text-white/90 ml-3">Bitiş:</label>
        <input
          type="date"
          className="rounded border px-2 py-1 text-sm"
          value={`${toDate.getFullYear()}-${pad(toDate.getMonth()+1)}-${pad(toDate.getDate())}`}
          onChange={(e)=> setToDate(new Date(e.target.value))}
          disabled={allTime}
        />

        <label className="ml-3 inline-flex items-center gap-2 text-white/90 text-sm">
          <input type="checkbox" checked={allTime} onChange={(e)=>setAllTime(e.target.checked)} />
          Tüm zamanlar
        </label>

        <button
          onClick={today}
          className="ml-auto rounded bg-white text-teal-700 text-sm font-bold px-3 py-1 border border-teal-700"
          disabled={allTime}
        >
          Bugüne dön
        </button>
      </div>

      {/* liste */}
      {rows.length === 0 ? (
        <div className="text-center text-white font-semibold py-6">
          Sırada Kayit yok.
        </div>
      ) : (
        <ul className="space-y-3">
          {rows.map((it) => (
            <li
              key={it.id}
              className="bg-[#134B70] text-white rounded-xl border-2 border-black p-4"
            >
              <div className="flex items-center gap-3 flex-wrap">
                <span className="bg-amber-300 text-black font-black px-3 py-1 rounded-lg border-2 border-black">
                  {it.orderNo || "F-???"}
                </span>
                <div className="font-extrabold">
                  {it.firmName} — <span className="font-black">{it.serviceName}</span>
                </div>
                <div className="ml-auto text-sm opacity-90">
                  Alım: {fmt(it.createdAtISO)}
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-1 mt-2 text-sm">
                <div>
                  Miktar: <b>{it.qty ?? it.sqm} {it.serviceUnit}</b>
                </div>
                <div>
                  Birim: <b>₺{Number(it.unitPrice).toFixed(2)}</b> / {it.serviceUnit}
                </div>
                <div>
                  Tutar: <b>₺{Number(it.totalPrice).toFixed(2)}</b>
                </div>
              </div>

              <div className="mt-3">
                <button
                  onClick={() => advance(it)}
                  className="w-full md:w-auto px-4 py-2 rounded-lg bg-[#0B8494] border-2 border-black font-black hover:brightness-110"
                >
                  Yıkandı
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
