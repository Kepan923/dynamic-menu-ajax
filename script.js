let semuaMenu = [];
let kategoriAktif = 'Semua';

const menuContainer = document.getElementById('menu-container');
const menuCount = document.getElementById('menu-count');
const filterButtons = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('search-input');
const sortSelect = document.getElementById('sort-select');

// 1. Mengambil data dari menu.json menggunakan AJAX (Fetch API)
async function ambilDataMenu() {
  try {
    const response = await fetch('menu.json');
    if (!response.ok) {
      throw new Error('Gagal mengambil file menu.json');
    }
    semuaMenu = await response.json();
    perbaruiTampilan();
  } catch (error) {
    console.error('Error:', error);
    menuContainer.innerHTML = `<p class="empty-message">Terjadi kesalahan saat memuat data menu. Pastikan website dijalankan melalui Live Server atau XAMPP.</p>`;
  }
}

// 2. Format angka menjadi Rupiah
function formatRupiah(angka) {
  return 'Rp ' + angka.toLocaleString('id-ID');
}

// 3. Render elemen kartu menu ke dalam HTML (Manipulasi DOM)
function tampilkanMenu(daftarMenu) {
  menuContainer.innerHTML = '';
  menuCount.textContent = `Menampilkan ${daftarMenu.length} menu`;

  if (daftarMenu.length === 0) {
    menuContainer.innerHTML = `<p class="empty-message">Menu yang Anda cari tidak ditemukan.</p>`;
    return;
  }

  daftarMenu.forEach((item) => {
    const card = document.createElement('article');
    card.classList.add('menu-card');

    card.innerHTML = `
      <div>
        <div class="card-header">
          <h3>${item.nama}</h3>
          <span class="badge">${item.kategori}</span>
        </div>
        <p class="deskripsi">${item.deskripsi}</p>
      </div>
      <div class="harga">${formatRupiah(item.harga)}</div>
    `;

    menuContainer.appendChild(card);
  });
}

// 4. Filter kategori, pencarian, dan pengurutan harga tanpa reload
function perbaruiTampilan() {
  const kataKunci = searchInput.value.toLowerCase().trim();
  const urutan = sortSelect.value;

  // Filter berdasarkan kategori & kata kunci pencarian
  let hasilFilter = semuaMenu.filter((item) => {
    const cocokKategori = kategoriAktif === 'Semua' || item.kategori === kategoriAktif;
    const cocokPencarian =
      item.nama.toLowerCase().includes(kataKunci) ||
      item.deskripsi.toLowerCase().includes(kataKunci);
    return cocokKategori && cocokPencarian;
  });

  // Fitur Tambahan: Urutkan berdasarkan harga
  if (urutan === 'termurah') {
    hasilFilter.sort((a, b) => a.harga - b.harga);
  } else if (urutan === 'termahal') {
    hasilFilter.sort((a, b) => b.harga - a.harga);
  }

  tampilkanMenu(hasilFilter);
}

// Event Listener untuk tombol filter kategori
filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    kategoriAktif = btn.getAttribute('data-kategori');
    perbaruiTampilan();
  });
});

// Event Listener untuk fitur tambahan (Search & Sort)
searchInput.addEventListener('input', perbaruiTampilan);
sortSelect.addEventListener('change', perbaruiTampilan);

// Jalankan fungsi AJAX saat halaman dimuat
document.addEventListener('DOMContentLoaded', ambilDataMenu);