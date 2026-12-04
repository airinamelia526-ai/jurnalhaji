const JARAK = 800; // jarak antar titik
const panggung = document.querySelector('#panggung');
const progres = document.querySelector('#progres');

const kotak = TITIK.map((titik, i) => {
  const tombol = document.createElement('button');
  tombol.className = 'titik';
  tombol.textContent = titik.nama;
  tombol.style.zIndex = TITIK.length - i;
  tombol.addEventListener('click', () => bukaPopup(titik));
  panggung.appendChild(tombol);
  return tombol;
});

document.querySelector('#ruang').style.height =
  `calc(100vh + ${(TITIK.length - 1) * JARAK}px)`;

function gerak() {
  const posisi = window.scrollY;

  kotak.forEach((tombol, i) => {
    const z = posisi - i * JARAK; // 0 = tepat di depan, negatif = masih jauh
    const pudar = z > 0 ? 1 - z / 300 : 1 + z / (2.5 * JARAK);
    tombol.style.transform =
      `translate(-50%, -50%) translate3d(0, ${Math.min(z, 0) * 0.4}px, ${z}px)`;
    tombol.style.opacity = Math.max(pudar, 0);
    tombol.style.visibility = pudar > 0 ? 'visible' : 'hidden';
  });

  const aktif = Math.min(TITIK.length - 1, Math.round(posisi / JARAK));
  progres.textContent =
    `Titik ${aktif + 1} dari ${TITIK.length}: ${TITIK[aktif].nama}`;
}

window.addEventListener('scroll', gerak);
gerak();
