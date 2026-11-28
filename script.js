const sayfalar = document.querySelectorAll(".sayfa");
const menuLinkleri = document.querySelectorAll(".menu a[data-sayfa]");

function sayfaGoster() {
  const id = location.hash.slice(1) === "projeler" ? "projeler" : "ana-sayfa";
  sayfalar.forEach((s) => s.classList.toggle("aktif", s.id === id));
  menuLinkleri.forEach((a) => a.classList.toggle("aktif", a.dataset.sayfa === id));
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", sayfaGoster);
sayfaGoster();

const fotolar = ["img/foto1.jpg", "img/foto2.jpg", "img/foto3.jpg", "img/foto4.jpg", "img/foto5.jpg"];
const SURE = 15000; // milisaniye

const foto = document.getElementById("slayt-foto");
const noktaKutusu = document.getElementById("noktalar");
let aktif = 0;
let zamanlayici;

const noktalar = fotolar.map((_, i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.setAttribute("aria-label", `${i + 1}. fotoğraf`);
  b.addEventListener("click", () => { slaytaGit(i); baslat(); });
  noktaKutusu.appendChild(b);
  return b;
});

function slaytaGit(i) {
  aktif = i;
  foto.classList.add("gecis");
  setTimeout(() => {
    foto.src = fotolar[aktif];
    foto.classList.remove("gecis");
  }, 300);
  noktalar.forEach((n, j) => n.classList.toggle("aktif", j === aktif));
}

function baslat() {
  clearInterval(zamanlayici);
  zamanlayici = setInterval(() => slaytaGit((aktif + 1) % fotolar.length), SURE);
}

noktalar[0].classList.add("aktif");
baslat();