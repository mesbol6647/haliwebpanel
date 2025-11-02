// Basit localStorage wrapper + seed
const KEY = {
  firms: "fk_firms",
  services: "fk_services",
  intakes: "fk_intakes",
  payments: "fk_payments" // { [firmId]: [{amount, createdAtISO, ...}] }
};

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// İlk açılışta örnek veri
export function seedIfEmpty() {
  const firms = read(KEY.firms, null);
  if (!firms) {
    write(KEY.firms, [
      { id: "f1", name: "Örnek Unlu Mamüller", phone1: "05066685090" },
      { id: "f2", name: "Ekmek Dünyası", phone1: "05010000000" },
      { id: "f3", name: "Vena Pastacılık", phone1: "05020000000" },
    ]);
  }
  const services = read(KEY.services, null);
  if (!services) {
    write(KEY.services, [
      { key: "s1", name: "Halı Yıkama", price: 50, unit: "m2" },
      { key: "s2", name: "Koltuk Yıkama", price: 120, unit: "Adet" },
      { key: "s3", name: "Perde Yıkama", price: 25, unit: "m2" },
    ]);
  }
  if (!read(KEY.intakes, null)) write(KEY.intakes, []);           // list
  if (!read(KEY.payments, null)) write(KEY.payments, {});         // map
}

export function getFirms() {
  return read(KEY.firms, []);
}
export function getServices() {
  return read(KEY.services, []);
}
export function addIntake(intake) {
  const list = read(KEY.intakes, []);
  list.push(intake);
  write(KEY.intakes, list);
}
export function listIntakesByFirm(firmId) {
  return read(KEY.intakes, []).filter((x) => x.firmId === firmId);
}
export function addPayment(firmId, payment) {
  const map = read(KEY.payments, {});
  if (!map[firmId]) map[firmId] = [];
  map[firmId].push(payment);
  write(KEY.payments, map);
}
export function listPaymentsByFirm(firmId) {
  const map = read(KEY.payments, {});
  return map[firmId] || [];
}
// … mevcut seedIfEmpty, getFirms, getServices, addIntake, addPayment vs. altına EKLE …

export function getAllIntakes() {
  const db = JSON.parse(localStorage.getItem("ekmekkapisi_db") || "{}");
  return Array.isArray(db.intakes) ? db.intakes : [];
}

export function updateIntake(id, patch) {
  const db = JSON.parse(localStorage.getItem("ekmekkapisi_db") || "{}");
  db.intakes = (db.intakes || []).map((x) => (x.id === id ? { ...x, ...patch } : x));
  localStorage.setItem("ekmekkapisi_db", JSON.stringify(db));
}

export function listQueuedBetween(fromTs, toTs) {
  // fromTs/toTs → epoch ms (opsiyonel)
  const ints = getAllIntakes();
  const toMillis = (row) => {
    if (row.createdAtISO) {
      const t = Date.parse(row.createdAtISO);
      if (!Number.isNaN(t)) return t;
    }
    if (row.createdAtHuman) {
      try {
        const [datePart, timePart = "12:00"] = String(row.createdAtHuman).split(" ");
        const [dd, mm, yyyy] = datePart.split(".").map((n) => parseInt(n, 10));
        const [HH, MM] = timePart.split(":").map((n) => parseInt(n, 10));
        return new Date(yyyy, (mm || 1) - 1, dd, HH || 12, MM || 0, 0).getTime();
      } catch {}
    }
    return 0;
  };

  return ints
    .filter((x) => (x.status || "queued") === "queued")
    .map((x) => ({ ...x, _ts: toMillis(x) }))
    .filter((x) => {
      if (fromTs && x._ts < fromTs) return false;
      if (toTs && x._ts > toTs) return false;
      return true;
    })
    .sort((a, b) => (b._ts || 0) - (a._ts || 0));
}

