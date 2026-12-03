// Interaksi sederhana BIZORA Fashion
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Buka menu navigasi');
    });
  });
}

// Filter katalog berdasarkan kategori pakaian.
const filterButtons = document.querySelectorAll('.filter-button');
const productCards = document.querySelectorAll('.product-card[data-category]');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selectedCategory = button.dataset.filter;

    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });

    productCards.forEach((card) => {
      card.hidden = selectedCategory !== 'all' && card.dataset.category !== selectedCategory;
    });
  });
});

// Klik tombol pilih akan mengisi produk pada formulir kontak.
const productLinks = document.querySelectorAll('.product-bottom a[data-product]');
const packageSelect = document.querySelector('#package');
productLinks.forEach((link) => {
  link.addEventListener('click', () => {
    if (packageSelect) packageSelect.value = link.dataset.product;
  });
});

// Tahun footer otomatis mengikuti tahun perangkat pengunjung.
const yearElement = document.querySelector('#year');
if (yearElement) yearElement.textContent = new Date().getFullYear();

// Form demo: validasi berjalan di browser, belum mengirim data ke server.
const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

if (contactForm && formStatus) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      formStatus.textContent = 'Periksa kembali data yang wajib diisi.';
      return;
    }

    const customerName = document.querySelector('#name').value.trim();
    formStatus.textContent = `Terima kasih, ${customerName}! Formulir demo berhasil divalidasi. Hubungkan layanan backend agar pesan dapat diterima oleh BIZORA.`;
    contactForm.reset();
  });
}
