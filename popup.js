const popup = document.querySelector('#popup');
const catatan = document.querySelector('#catatan');
let kunci = '';

function bukaPopup(titik) {
  for (const bagian of ['nama', 'kapan', 'kegiatan', 'sejarah']) {
    document.querySelector('#' + bagian).textContent = titik[bagian];
  }
  kunci = 'catatan-' + titik.id;
  catatan.value = localStorage.getItem(kunci) || '';
  popup.showModal();
}

document.querySelector('#simpan').addEventListener('click', () => {
  localStorage.setItem(kunci, catatan.value);
  popup.close();
});

document.querySelector('#tutup').addEventListener('click', () => popup.close());
