/* Kanka VIP – service worker
   - Uygulama dosyalarını saklar: internet olmadan da açılır.
   - Yazı tiplerini ilk açılışta saklar.
   - Android'de (Chrome, kurulu uygulama) sabah günaydın bildirimi gönderir.
   Kullanıcının kayıtları burada değil, telefondaki IndexedDB'de durur ve hiçbir yere gönderilmez. */
"use strict";
const SURUM = "gunlugum-v13";
const FONT_DEPO = "gunlugum-font-v1";
const DOSYALAR = ["./", "index.html", "app.js", "sozler.js", "besinler.js", "haftalar.js", "mandala-yeni.js", "mandala.js", "manifest.webmanifest",
  "ikon-192.png", "ikon-512.png", "apple-touch-icon.png", "favicon.png"];

importScripts("sozler.js");

self.addEventListener("install", e => {
  // cache:"reload" → tarayıcının kendi önbelleğini atla, sunucudan taze dosya al
  e.waitUntil(caches.open(SURUM).then(c => c.addAll(DOSYALAR.map(d => new Request(d, { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(adlar => Promise.all(adlar.filter(a => a !== SURUM && a !== FONT_DEPO).map(a => caches.delete(a))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const istek = e.request;
  if (istek.method !== "GET") return;
  const url = new URL(istek.url);

  // Yazı tipleri: önce depodan, yoksa internetten alıp sakla
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(caches.open(FONT_DEPO).then(async c => {
      const var_ = await c.match(istek);
      if (var_) return var_;
      const cevap = await fetch(istek);
      if (cevap.ok || cevap.type === "opaque") c.put(istek, cevap.clone());
      return cevap;
    }));
    return;
  }
  if (url.origin !== self.location.origin) return;

  // Kendi dosyalarımız: depodan hemen ver, arkada güncelle (bir sonraki açılışta yeni sürüm)
  e.respondWith(caches.open(SURUM).then(async c => {
    const anahtar = istek.mode === "navigate" ? "index.html" : istek;
    const var_ = await c.match(anahtar, { ignoreSearch: true });
    // Sayfa açma isteğine ayar eklenemez; o yüzden adresi yeniden isteriz
    const ag = fetch(istek.mode === "navigate" ? istek.url : istek, { cache: "no-cache" }).then(cevap => {
      if (cevap.ok && cevap.type === "basic") c.put(anahtar, cevap.clone());
      return cevap;
    }).catch(() => null);
    if (var_) { e.waitUntil(ag); return var_; }
    return (await ag) || new Response("Çevrimdışı", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }));
});

/* Bildirime dokununca uygulamayı aç */
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(l => {
    for (const c of l) if ("focus" in c) return c.focus();
    return self.clients.openWindow("./");
  }));
});

/* Sabah günaydın bildirimi (Android Chrome, kurulu uygulama, periodic background sync) */
function idbOku(anahtar) {
  return new Promise(ok => {
    const r = indexedDB.open("gunlugum", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("veri");
    r.onerror = () => ok(null);
    r.onsuccess = () => {
      try {
        const g = r.result.transaction("veri").objectStore("veri").get(anahtar);
        g.onsuccess = () => ok(g.result || null); g.onerror = () => ok(null);
      } catch (_) { ok(null); }
    };
  });
}
function idbYaz(anahtar, deger) {
  return new Promise(ok => {
    const r = indexedDB.open("gunlugum", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("veri");
    r.onerror = () => ok();
    r.onsuccess = () => {
      try { const tx = r.result.transaction("veri", "readwrite"); tx.objectStore("veri").put(deger, anahtar); tx.oncomplete = () => ok(); tx.onerror = () => ok(); }
      catch (_) { ok(); }
    };
  });
}
function bugunAnahtar(d) { return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }

self.addEventListener("periodicsync", e => {
  if (e.tag !== "gunaydin") return;
  e.waitUntil((async () => {
    const simdi = new Date(), saat = simdi.getHours(), gun = bugunAnahtar(simdi);
    const durum = await idbOku("durum");
    const p = (durum && durum.profil) || {};
    const ad = p.ad ? ", " + p.ad : "";
    // Günaydın: 06.00–12.00 arası, günde bir kez
    if (saat >= 6 && saat < 12 && (await idbOku("sonGunaydin")) !== gun) {
      await self.registration.showNotification("Günaydın" + ad + " ☀️", {
        body: gunaydinSozu(simdi), icon: "ikon-192.png", badge: "ikon-192.png", tag: "gunaydin"
      });
      await idbYaz("sonGunaydin", gun);
    }
    // Saat 10 ikramı: 10.00–14.00 arası, günde bir kez (Gülhan'a çay, diğerlerine kahve; Özlem'e kızlardan)
    if (saat >= 10 && saat < 14 && (await idbOku("sonIkram")) !== gun) {
      const cay = p.icecek === "cay" || (!p.icecek && p.ad === "Gülhan");
      const kimden = p.ad === "Özlem" ? "Kızlardan" : "Özlem'den";
      await self.registration.showNotification(kimden + " sana bir " + (cay ? "çay 🫖" : "kahve ☕"), {
        body: cay ? "Demli bir çay, demli bir dostluk." : "Bir yudum mola, bir nefes sen.",
        icon: "ikon-192.png", badge: "ikon-192.png", tag: "ikram"
      });
      await idbYaz("sonIkram", gun);
    }
  })());
});