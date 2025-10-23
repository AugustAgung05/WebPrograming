// ===== Mouse Events =====
document.getElementById("clickBtn").onclick = () => alert("Tombol diklik!");
document.getElementById("dblBtn").ondblclick = () => alert("Klik ganda!");
document.getElementById("hoverBox").onmouseover = () =>
  (hoverBox.style.backgroundColor = "lightblue");
document.getElementById("hoverBox").onmouseout = () =>
  (hoverBox.style.backgroundColor = "#e5e5e5");

// ===== Keyboard Events =====
const keyInput = document.getElementById("keyInput");
const keyOutput = document.getElementById("keyOutput");
keyInput.addEventListener(
  "keydown",
  (e) => (keyOutput.textContent = `Tombol ditekan: ${e.key}`)
);
keyInput.addEventListener(
  "keyup",
  () => (keyOutput.textContent += " (dilepas)")
);

// ===== Form Events =====
const form = document.getElementById("demoForm");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nama = document.getElementById("nama").value;
  const warna = document.getElementById("warna").value;
  document.getElementById(
    "formOutput"
  ).textContent = `Halo ${nama}, kamu memilih warna ${warna}`;
});

// ===== Window Events =====
window.addEventListener("resize", () => {
  document.getElementById(
    "resizeInfo"
  ).textContent = `Lebar: ${window.innerWidth}, Tinggi: ${window.innerHeight}`;
});

window.addEventListener("scroll", () => {
  document.getElementById("scrollInfo").textContent =
    "Kamu sedang scroll halaman!";
});

// ===== Handling Event =====
document.getElementById("fileHandlerBtn").onclick = function () {
  alert("Event ditangani dari file JS!");
};

document
  .getElementById("addListenerBtn")
  .addEventListener("click", function () {
    alert("Event menggunakan addEventListener!");
  });

// ===== Event Object =====
document
  .getElementById("eventObjBtn")
  .addEventListener("click", function (event) {
    const info = {
      type: event.type,
      target: event.target.tagName,
      waktu: new Date().toLocaleTimeString(),
    };
    document.getElementById("eventObjOutput").textContent = JSON.stringify(
      info,
      null,
      2
    );
  });

// ===== Contoh Kasus =====
document.getElementById("changeColorBtn").addEventListener("click", () => {
  const teks = document.getElementById("textChange");
  teks.style.color = teks.style.color === "red" ? "blue" : "red";
  teks.textContent = "Warna teks berubah!";
});
