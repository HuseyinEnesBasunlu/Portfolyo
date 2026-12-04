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
  { ad: "Python Giriş", veren: "Global Al Hub", yil: "2022", link: "" },
  { ad: "Sertifika adı", veren: "Veren kurum", yil: "2026", link: "", taslak: true },
  { ad: "Sertifika adı", veren: "Veren kurum", yil: "2026", link: "", taslak: true },
];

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

const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;

const ROLLER = ["yazılım geliştirici adayı", "oyun geliştirici", "mobil uygulama geliştirici", "gömülü sistem meraklısı", "HSD topluluk üyesi"];
const yazan = $("yazan");
if (yazan && !azHareket) {
  let r = 0, c = 0, siliyor = false;
  (function dongu() {
    const kelime = ROLLER[r];
    c += siliyor ? -1 : 1;
    yazan.textContent = kelime.slice(0, c);
    let bekle = siliyor ? 35 : 70;
    if (!siliyor && c === kelime.length) { siliyor = true; bekle = 1600; }
    else if (siliyor && c === 0) { siliyor = false; r = (r + 1) % ROLLER.length; bekle = 300; }
    setTimeout(dongu, bekle);
  })();
}

const KOD = [
  ["const ", "k"], ["huseyin", ""], [" = {\n", "p"],
  ["  okul: ", ""], ['"Selçuk Üniversitesi"', "s"], [",\n", "p"],
  ["  bolum: ", ""], ['"Bilgisayar Mühendisliği"', "s"], [",\n", "p"],
  ["  topluluk: ", ""], ['"HSD Türkiye"', "s"], [",\n", "p"],
  ["  odak: ", ""], ['["Python", "Mobil", "Gömülü"]', "s"], [",\n", "p"],
  ["  konum: ", ""], ['"Konya"', "s"], [",\n", "p"],
  ["  hedef: ", ""], ['"öğren, üret, paylaş"', "s"], [",\n", "p"],
  ["};", "p"],
];
const pre = $("kod");
if (pre) {
  const harfler = [];
  KOD.forEach(([metin, sinif]) => [...metin].forEach((h) => harfler.push([h, sinif])));
  const imlec = el("span", "imlec");
  pre.appendChild(imlec);
  let i = 0, son = null;
  const ekle = () => {
    const [h, sinif] = harfler[i++];
    if (!son || son.className !== sinif) { son = el("span", sinif); pre.insertBefore(son, imlec); }
    son.textContent += h;
  };
  if (azHareket) { while (i < harfler.length) ekle(); }
  else setTimeout(() => {
    const t = setInterval(() => { ekle(); if (i >= harfler.length) clearInterval(t); }, 32);
  }, 600);
}

if (!azHareket && "IntersectionObserver" in window) {
  const gozcu = new IntersectionObserver((kayitlar) => {
    kayitlar.forEach((k) => {
      if (!k.isIntersecting) return;
      const e = k.target;
      e.classList.add("gor");
      gozcu.unobserve(e);
      setTimeout(() => { e.classList.remove("gizli", "gor"); e.style.transitionDelay = ""; }, 1300);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".bolum h2, .bolum h3, .yazi p, .bilgi, .proje, .yetenek, .sertifika, .kanal, .alt-ust > *").forEach((e) => {
    const sira = [...e.parentElement.children].indexOf(e);
    e.style.transitionDelay = Math.min(sira, 4) * 90 + "ms";
    e.classList.add("gizli");
    gozcu.observe(e);
  });
}

const bolumler = [...document.querySelectorAll("main section[id]")];
const menuLinkleri = [...document.querySelectorAll(".menu a")];
function kaydirma() {
  const h = document.documentElement;
  const oran = h.scrollTop / ((h.scrollHeight - h.clientHeight) || 1);
  $("ilerleme").style.setProperty("--ilerle", oran.toFixed(3));
  let id = bolumler[0].id;
  bolumler.forEach((b) => { if (b.getBoundingClientRect().top <= 140) id = b.id; });
  menuLinkleri.forEach((a) => a.classList.toggle("aktif", a.getAttribute("href") === "#" + id));
}
addEventListener("scroll", kaydirma, { passive: true });
kaydirma();