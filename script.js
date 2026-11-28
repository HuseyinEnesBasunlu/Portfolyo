
const LINKLER = {
  github:   "https://github.com/HuseyinEnesBasunlu",
  linkedin: "https://www.linkedin.com/in/h%C3%BCseyin-enes-ba%C5%9F%C3%BCnl%C3%BC-7b11a8238/",  
  medium:   "https://medium.com/@huseyinenesbasunlu70",  
  eposta:   "huseyinenesbasunlu70@gmail.com",
  hsd:      "https://developer.huawei.com/consumer/tr/",
};

const PROJELER = [
  { ad: "2D Ninja Oyunu", teknoloji: ["Unity", "C#"], gorsel: "img/projeler/ninja.jpg",
    aciklama: "Karakter mekanikleri, seviye tasarımı ve oyun fiziği üzerine geliştirilmiş 2 boyutlu aksiyon/platform oyunu.",
    repo: "", indir: "" },
  { ad: "Sinyal İletim / Uyarı Cihazı", teknoloji: ["Arduino", "C/C++"], gorsel: "img/projeler/arduino.jpg",
    aciklama: "Belirli koşullarda sinyal üretip kontrol eden, donanım ve yazılım entegrasyonlu mikrodenetleyici tabanlı cihaz prototipi.",
    repo: "", indir: "" },
  { ad: "Mobil Takip Sistemi", teknoloji: ["Android Studio", "Java/Kotlin"], gorsel: "img/projeler/mobil.jpg",
    aciklama: "Süreç ve veri takibini kolaylaştırmaya odaklanan, kullanıcı dostu Android uygulaması.",
    repo: "", indir: "" },
  { ad: "Web Tabanlı Not Uygulaması", teknoloji: ["HTML", "CSS", "JavaScript"], gorsel: "img/projeler/web.jpg",
    aciklama: "Günlük notları düzenli biçimde oluşturmayı, saklamayı ve yönetmeyi sağlayan web tabanlı üretkenlik uygulaması.",
    repo: "", indir: "" },
];

const YETENEKLER = [
  { baslik: "Programlama dilleri", liste: [["Python", "Orta"], ["C#", "Orta"], ["Java / Kotlin", "Temel"], ["C / C++", "Temel"], ["SQL", "Temel"]] },
  { baslik: "Platformlar", liste: [["Unity (2D oyun)", "Orta"], ["Android Studio", "Temel"], ["Arduino ve gömülü sistemler", "Temel"], ["Web geliştirme", "Temel"]] },
  { baslik: "Araçlar", liste: [["Git ve GitHub", "Temel"], ["Linux ve Windows", "Orta"], ["Visual Studio Code", "Orta"], ["Unity Editor, Arduino IDE", "Orta"]] },
];

const SERTIFIKALAR = [
  { ad: "Phython Giriş", veren: "Global Al Hub", yil: "2022", link: "",},
  { ad: "Sertifika adı", veren: "Veren kurum", yil: "2026", link: "", taslak: true },
  { ad: "Sertifika adı", veren: "Veren kurum", yil: "2026", link: "", taslak: true },
];

const FOTOLAR = ["img/foto1.jpg", "img/foto2.jpg", "img/foto3.jpg", "img/foto4.jpg", "img/foto5.jpg"];
const SLAYT_SURESI = 15000; // 15 saniye

const $ = (id) => document.getElementById(id);
const el = (etiket, sinif, html) => { const e = document.createElement(etiket); if (sinif) e.className = sinif; if (html) e.innerHTML = html; return e; };
const kanalVar = (k) => LINKLER[k] && LINKLER[k].trim() !== "";
const kanalHref = (k) => (k === "eposta" ? "mailto:" + LINKLER.eposta : LINKLER[k]);
const KANALLAR = [
  ["github", "GitHub", "Kodlarım ve projelerim", "img/github.png"],
  ["linkedin", "LinkedIn", "Profesyonel profilim", "img/linkedin.png"],
  ["eposta", "E-posta", "Doğrudan yazın", "img/gmail.png"],
  ["medium", "Medium", "Yazılarım", "img/medium.png"],
  ["hsd", "HSD Türkiye", "Öğrenci geliştirici topluluğu", "img/hsd.png"],
].filter(([k]) => kanalVar(k));

const tema = $("tema");
const temaYaz = () => { tema.textContent = document.documentElement.dataset.theme === "dark" ? "Açık tema" : "Koyu tema"; };
tema.addEventListener("click", () => {
  const yeni = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = yeni;
  try { localStorage.setItem("tema", yeni); } catch (e) {}
  temaYaz();
});
temaYaz();

const slayt = $("slayt"), noktaKutu = $("noktalar");
let aktif = 0, zamanlayici;
const kareler = FOTOLAR.map((src, i) => {
  const k = el("div", "kare" + (i === 0 ? " aktif" : ""));
  const img = el("img"); img.src = src; img.alt = "Hüseyin Enes Başunlu, fotoğraf " + (i + 1); img.loading = i ? "lazy" : "eager";
  img.onerror = () => { img.remove(); k.classList.add("bos"); k.innerHTML = "<span>HEB</span>"; };
  k.appendChild(img); slayt.appendChild(k); return k;
});
const noktalar = FOTOLAR.map((_, i) => {
  const b = el("button"); b.type = "button"; b.setAttribute("aria-label", (i + 1) + ". fotoğraf");
  b.onclick = () => { git(i); baslat(); }; noktaKutu.appendChild(b); return b;
});
function git(i) {
  aktif = i;
  kareler.forEach((k, j) => k.classList.toggle("aktif", j === i));
  noktalar.forEach((n, j) => n.classList.toggle("aktif", j === i));
}
function baslat() { clearInterval(zamanlayici); zamanlayici = setInterval(() => git((aktif + 1) % FOTOLAR.length), SLAYT_SURESI); }
git(0); baslat();

PROJELER.forEach((p) => {
  const kart = el("article", "proje");
  const gorsel = el("div", "proje-gorsel");
  const img = el("img"); img.src = p.gorsel; img.alt = p.ad + " ekran görüntüsü"; img.loading = "lazy";
  img.onerror = () => { img.remove(); gorsel.classList.add("bos"); gorsel.innerHTML = "<span>" + p.teknoloji[0] + "</span>"; };
  gorsel.appendChild(img);
  kart.appendChild(gorsel);
  const govde = el("div", "proje-govde");
  govde.appendChild(el("div", "etiketler", p.teknoloji.map((t) => "<span>" + t + "</span>").join("")));
  govde.appendChild(el("h3", "", p.ad));
  govde.appendChild(el("p", "", p.aciklama));
  const alt = el("div", "proje-butonlar");
  if (p.repo) alt.innerHTML += `<a class="btn kucuk" href="${p.repo}" target="_blank" rel="noopener">Kodu incele</a>`;
  if (p.indir) alt.innerHTML += `<a class="btn kucuk ana" href="${p.indir}" target="_blank" rel="noopener">İndir</a>`;
  if (alt.children.length) govde.appendChild(alt);
  kart.appendChild(govde);
  $("proje-liste").appendChild(kart);
});

YETENEKLER.forEach((g) => {
  const k = el("div", "yetenek");
  k.appendChild(el("h3", "", g.baslik));
  const ul = el("ul");
  g.liste.forEach(([ad, sev]) => ul.appendChild(el("li", "", `<span>${ad}</span><em class="${sev === "Orta" ? "orta" : ""}">${sev}</em>`)));
  k.appendChild(ul); $("yetenek-liste").appendChild(k);
});
SERTIFIKALAR.forEach((s) => {
  const k = el(s.link ? "a" : "div", "sertifika" + (s.taslak ? " taslak" : ""));
  if (s.link) { k.href = s.link; k.target = "_blank"; k.rel = "noopener"; }
  k.innerHTML = `<strong>${s.ad}</strong><span>${s.veren}</span><small>${s.yil}${s.taslak ? " (taslak)" : ""}</small>`;
  $("sertifika-liste").appendChild(k);
});

KANALLAR.forEach(([k, ad, aciklama, ikon]) => {
  const a = el("a", "kanal");
  a.href = kanalHref(k); if (k !== "eposta") { a.target = "_blank"; a.rel = "noopener"; }
  a.innerHTML = `<img src="${ikon}" alt="" onerror="this.remove()"><div><strong>${ad}</strong><span>${aciklama}</span></div>`;
  $("kanal-liste").appendChild(a);
  const f = el("a", "", ad); f.href = a.href; if (k !== "eposta") { f.target = "_blank"; f.rel = "noopener"; }
  $("alt-linkler").appendChild(f);
});
$("yil").textContent = new Date().getFullYear();