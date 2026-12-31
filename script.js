let skor = 0;
let sisaWaktu = 10;
let timer = null;

const waktuEl = document.getElementById("waktu");
const skorEl = document.getElementById("skor");
const btnMulai = document.getElementById("btn-mulai");
const btnTarget = document.getElementById("btn-target");

btnMulai.addEventListener("click", function() {
  skor = 0;
  sisaWaktu = 10;
  skorEl.innerText = skor;
  waktuEl.innerText = sisaWaktu;

  btnMulai.disabled = true;
  btnTarget.disabled = false;

  timer = setInterval(function() {
    sisaWaktu--;
    waktuEl.innerText = sisaWaktu;

    if (sisaWaktu <= 0) {
      clearInterval(timer);
      btnTarget.disabled = true;
      btnMulai.disabled = false;
      btnMulai.innerText = "Main Lagi";
    }
  }, 1000);
});

btnTarget.addEventListener("click", function() {
  skor++;
  skorEl.innerText = skor;
});
