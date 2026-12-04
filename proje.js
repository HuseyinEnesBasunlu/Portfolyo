const $ = (id) => document.getElementById(id);
const tema = $("tema");
const temaYaz = () => { tema.textContent = document.documentElement.dataset.theme === "dark" ? "Açık tema" : "Koyu tema"; };
tema.addEventListener("click", () => {
  const yeni = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = yeni;
  try { localStorage.setItem("tema", yeni); } catch (e) {}
  temaYaz();
});
temaYaz();
$("yil").textContent = new Date().getFullYear();

const id = Number(new URLSearchParams(location.search).get("id"));
const p = PROJELER[id];
const kutu = $("detay");
const geri = '<a class="geri" href="index.html#projeler">Projelere dön</a>';

if (!p || p.yakinda) {
  kutu.innerHTML = geri + "<h1>Proje bulunamadı</h1><p>Aradığın proje yok ya da henüz yayınlanmadı.</p>";
} else {
  document.title = p.ad + " | Hüseyin Enes Başunlu";
  const bolum = (baslik, metin) => (metin ? `<h2>${baslik}</h2><p>${metin}</p>` : "");
  const doluMu = p.sorun || p.cozum || p.ogrenilen;
  const butonlar = (p.repo ? `<a class="btn kucuk" href="${p.repo}" target="_blank" rel="noopener">Kodu incele</a>` : "")
                 + (p.indir ? `<a class="btn kucuk ana" href="${p.indir}" target="_blank" rel="noopener">İndir</a>` : "");
  kutu.innerHTML = geri
    + `<div class="etiketler">${p.teknoloji.map((t) => "<span>" + t + "</span>").join("")}</div>`
    + `<h1>${p.ad}</h1><p>${p.aciklama}</p>`
    + `<div class="proje-gorsel"><img src="${p.gorsel}" alt="${p.ad} ekran görüntüsü"></div>`
    + (doluMu ? bolum("Sorun neydi?", p.sorun) + bolum("Ne yaptım?", p.cozum) + bolum("Ne öğrendim?", p.ogrenilen) : "<p>Bu projenin ayrıntıları yakında eklenecek.</p>")
    + (butonlar ? `<div class="proje-butonlar">${butonlar}</div>` : "");
  const img = kutu.querySelector(".proje-gorsel img");
  img.onerror = () => { const g = img.parentElement; img.remove(); g.classList.add("bos"); g.innerHTML = "<span>" + p.teknoloji[0] + "</span>"; };
}