// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
}

// FAQ Accordion Toggle
function toggleFaq(btn) {
  const answer = btn.nextElementSibling;
  const arrow = btn.querySelector('.faq-arrow');
  const isHidden = answer.classList.contains('hidden');
  
  document.querySelectorAll('.faq-answer').forEach(el => el.classList.add('hidden'));
  document.querySelectorAll('.faq-arrow').forEach(el => el.style.transform = 'rotate(0deg)');

  if (isHidden) {
    answer.classList.remove('hidden');
    arrow.style.transform = 'rotate(90deg)';
  }
}

// Billing Toggle (Bulanan vs Tahunan)
function setBilling(type) {
  const btnMonthly = document.getElementById('btnMonthly');
  const btnYearly = document.getElementById('btnYearly');
  const prices = document.querySelectorAll('.price-val');

  if (!btnMonthly || !btnYearly) return;

  if (type === 'monthly') {
    btnMonthly.className = 'px-5 py-1.5 rounded-full text-sm font-semibold bg-electric text-white transition';
    btnYearly.className = 'px-5 py-1.5 rounded-full text-sm font-semibold text-slate-600 hover:text-navy transition';
    prices.forEach(p => p.textContent = p.dataset.monthly);
  } else {
    btnYearly.className = 'px-5 py-1.5 rounded-full text-sm font-semibold bg-electric text-white transition';
    btnMonthly.className = 'px-5 py-1.5 rounded-full text-sm font-semibold text-slate-600 hover:text-navy transition';
    prices.forEach(p => p.textContent = p.dataset.yearly);
  }
}

// Data Detail Produk untuk Modal
const productDetails = {
  netwall: {
    title: 'NetWall: Next-Gen Smart Firewall',
    desc: 'Menyaring lalu lintas jaringan masuk dan keluar secara instan tanpa menurunkan kecepatan internet.',
    points: [
      'Inspeksi paket data tanpa lag atau latency',
      'Aturan keamanan otomatis (plug-and-protect) tanpa perlu setting manual rumit',
      'Auto-mitigasi serangan DDoS & pemblokiran IP berbahaya secara real-time'
    ]
  },
  nettrace: {
    title: 'NetTrace: Network Traffic Monitoring',
    desc: 'Visibilitas penuh atas setiap paket data yang bergerak di jaringan Anda dalam satu tampilan visual.',
    points: [
      'Pemetaan topologi jaringan dan perangkat terhubung secara otomatis',
      'Deteksi anomali di dalam jaringan untuk mencegah pencurian data',
      'Terintegrasi langsung dengan NetWall dan NetAV untuk isolasi otomatis'
    ]
  },
  netav: {
    title: 'NetAV: Lightweight Autonomous Antivirus',
    desc: 'Perlindungan perangkat super ringan dengan kemampuan pemulihan file otomatis dari ransomware.',
    points: [
      'Konsumsi memori di bawah 1%, tidak membuat laptop/PC panas atau lemot',
      'Instalasi massal ke banyak perangkat hanya lewat satu tautan',
      'Auto Ransomware Rollback: mengembalikan file terenkripsi dalam hitungan detik'
    ]
  }
};

// Membuka Modal Detail Produk
function openProductDetail(key) {
  const data = productDetails[key];
  const modal = document.getElementById('appModal');
  const content = document.getElementById('modalContent');
  content.innerHTML = `
    <span class="text-xs font-bold uppercase tracking-wider text-electric">Detail Produk</span>
    <h3 class="text-2xl font-extrabold text-navy mt-1 mb-3">${data.title}</h3>
    <p class="text-sm text-slate-600 mb-5">${data.desc}</p>
    <ul class="space-y-2.5 text-sm text-slate-700 mb-6">
      ${data.points.map(pt => `<li class="flex items-start gap-2"><span class="text-electric font-bold">✓</span><span>${pt}</span></li>`).join('')}
    </ul>
    <button onclick="openModal('register')" class="w-full bg-electric hover:bg-electricDark text-white font-bold py-3 rounded-full transition">
      Coba ${key.toUpperCase()} Gratis 14 Hari
    </button>
  `;
  modal.classList.remove('hidden');
}

// Membuka Modal Login / Register
function openModal(type) {
  const modal = document.getElementById('appModal');
  const content = document.getElementById('modalContent');
  if (type === 'login') {
    content.innerHTML = `
      <h3 class="text-2xl font-extrabold text-navy mb-2">Login ke Dasbor NetSecure</h3>
      <p class="text-sm text-slate-600 mb-5">Kelola NetWall, NetTrace, dan NetAV dalam satu tempat.</p>
      <form onsubmit="event.preventDefault(); closeModal(); alert('Berhasil masuk ke dasbor NetSecure!');" class="space-y-4">
        <input type="email" required placeholder="Email akun Anda" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm">
        <input type="password" required placeholder="Kata sandi" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm">
        <button type="submit" class="w-full bg-electric text-white font-bold py-3 rounded-full">Login</button>
      </form>
    `;
  } else {
    content.innerHTML = `
      <h3 class="text-2xl font-extrabold text-navy mb-2">Mulai Uji Coba Gratis 14 Hari</h3>
      <p class="text-sm text-slate-600 mb-5">Siap digunakan dalam 15 menit tanpa kartu kredit.</p>
      <form onsubmit="event.preventDefault(); closeModal(); alert('Pendaftaran berhasil! Tautan installer telah dikirim ke email Anda.');" class="space-y-4">
        <input type="text" required placeholder="Nama Lengkap / Perusahaan" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm">
        <input type="email" required placeholder="Email aktif" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm">
        <button type="submit" class="w-full bg-electric text-white font-bold py-3 rounded-full">Daftar &amp; Unduh Installer</button>
      </form>
    `;
  }
  modal.classList.remove('hidden');
}

// Menutup Modal
function closeModal() {
  document.getElementById('appModal').classList.add('hidden');
}

// Submit Form Kontak
function handleContact(e) {
  e.preventDefault();
  document.getElementById('contactSuccess').classList.remove('hidden');
  e.target.reset();
}