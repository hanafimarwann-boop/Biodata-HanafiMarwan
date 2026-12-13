/* ----------------------------------------------------------
   Jam nya berjalan mengikuti waktu pada ;aptop ini
   ---------------------------------------------------------- */
function perbaruiJam() {
  const sekarang = new Date();
  document.getElementById("jam").textContent =
    sekarang.toLocaleTimeString("id-ID", { hour12: false });
  document.getElementById("tanggal").textContent =
    sekarang.toLocaleDateString("id-ID", {
      weekday: "long", day: "numeric", month: "long", year: "numeric"
    });
}

function perbaruiJam() {
  const sekarang = new Date();
  document.getElementById("jam").textContent =
    sekarang.toLocaleTimeString("id-ID", { hour12: false });
  document.getElementById("tanggal").textContent =
    sekarang.toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });
}

/* Mode gelap / terang
   Tema disimpan di localStorage supaya tetap saat halaman dibuka lagi */
function aturTema(tema) {
  const html = document.documentElement;
  const tombol = document.getElementById("tombol-tema");

  if (tema === "terang") {
    html.setAttribute("data-tema", "terang");
    tombol.textContent = "Mode gelap";
  } else {
    html.removeAttribute("data-tema");
    tombol.textContent = "Mode terang";
  }

  try {
    localStorage.setItem("tema", tema);
  } catch (e) {
    /* abaikan */
  }
}

function mulaiTema() {
  let tersimpan = "gelap";
  try {
    tersimpan = localStorage.getItem("tema") || "gelap";
  } catch (e) {
    /* abaikan */
  }
  aturTema(tersimpan);

  document.getElementById("tombol-tema").addEventListener("click", function () {
    const sedangTerang = document.documentElement.getAttribute("data-tema") === "terang";
    aturTema(sedangTerang ? "gelap" : "terang");
  });
}

/* Jalankan semuanya */
mulaiTema();
perbaruiJam();
setInterval(perbaruiJam, 1000);
document.getElementById("tahun").textContent = new Date().getFullYear();