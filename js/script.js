// ================================================================
// DATA MOBIL (informasi lengkap setiap mobil) - DIPERBAHARUI
// ================================================================
const dataMobil = {
    brio: {
        nama: 'Brio',
        harga: 'Rp 325.000',
        gambarDetail: 'images/brio.jpg',
        benefit: ['Matic', 'AC dingin', '4 kursi', 'Bahan bakar irit', 'Mudah parkir'],
        wa: 'https://wa.me/6285111517912?text=Halo%20VNS%20Rental%2C%20saya%20ingin%20menyewa%20Brio.%20Mohon%20infonya%20lebih%20lanjut.'
    },

    avanza: {
        nama: 'Avanza',
        harga: 'Rp 350.000',
        gambarDetail: 'images/avanza.jpg',
        benefit: ['Manual', 'AC dingin', '7 kursi', 'Bahan bakar irit', 'Interior luas'],
        wa: 'https://wa.me/6285111517912?text=Halo%20VNS%20Rental%2C%20saya%20ingin%20menyewa%20Avanza.%20Mohon%20infonya%20lebih%20lanjut.'
    },

    xpander: {
        nama: 'Xpander',
        harga: 'Rp 400.000',
        gambarDetail: 'images/xpander.jpg',
        benefit: ['Matic', 'AC dingin', '7 kursi', 'Bahan bakar irit', 'Interior luas'],
        wa: 'https://wa.me/6285111517912?text=Halo%20VNS%20Rental%2C%20saya%20ingin%20menyewa%20Xpander.%20Mohon%20infonya%20lebih%20lanjut.'
    },
    innova: {
        nama: 'Innova Reborn',
        harga: 'Rp 500.000',
        gambarDetail: 'images/reborn.jpg',
        benefit: ['Driver berpengalaman', 'AC dingin', '7 kursi', 'Interior mewah', 'Mesin tangguh'],
        wa: 'https://wa.me/6285111517912?text=Halo%20VNS%20Rental%2C%20saya%20ingin%20menyewa%20Innova%20Reborn.%20Mohon%20infonya%20lebih%20lanjut.'
    },
    elf: {
        nama: 'Isuzu ELF',
        harga: 'Rp 1.200.000',
        gambarDetail: 'images/elf.jpg',
        benefit: ['Driver berpengalaman', 'AC dingin', '11 kursi', 'Kapasitas besar', 'Cocok untuk rombongan', 'Bagasi luas'],
        wa: 'https://wa.me/6285111517912?text=Halo%20VNS%20Rental%2C%20saya%20ingin%20menyewa%20Isuzu%20ELF.%20Mohon%20infonya%20lebih%20lanjut.'
    },
    hiace: {
        nama: 'Hiace',
        harga: 'Rp 1.000.000',
        gambarDetail: 'images/hiace.jpg',
        benefit: ['Driver berpengalaman', 'AC dingin', '14 kursi', 'Interior mewah', 'Cocok untuk keluarga', 'Audio premium'],
        wa: 'https://wa.me/6285111517912?text=Halo%20VNS%20Rental%2C%20saya%20ingin%20menyewa%20Hiace.%20Mohon%20infonya%20lebih%20lanjut.'
    }
};

// ================================================================
// DOM ELEMENTS
// ================================================================
const intro = document.getElementById('intro');
const pilihMobil = document.getElementById('pilih-mobil');
const detailMobil = document.getElementById('detailMobil');
const gridMobil = document.getElementById('gridMobil');
const detailNama = document.getElementById('detailNama');
const detailHarga = document.getElementById('detailHarga');
const detailImage = document.getElementById('detailImage');
const detailBenefit = document.getElementById('detailBenefit');
const waLink = document.getElementById('waLink');
const backLink = document.getElementById('backToPilih');

// ================================================================
// FUNGSI MENAMPILKAN DETAIL MOBIL (DIPERBAHARUI DENGAN START FROM)
// ================================================================
function showDetail(mobilKey) {
    if (!dataMobil[mobilKey]) {
        console.warn('Mobil dengan key "' + mobilKey + '" tidak ditemukan');
        return;
    }

    const mobil = dataMobil[mobilKey];

    detailNama.textContent = mobil.nama;
    
    // Harga tetap ditampilkan tanpa mengubah struktur HTML
    // Karena start-from-detail sudah ada di HTML statis
    detailHarga.innerHTML = mobil.harga + ' <span>/ hari</span>';
    detailImage.src = mobil.gambarDetail;
    detailImage.alt = mobil.nama;

    detailBenefit.innerHTML = mobil.benefit
        .map(function(b) {
            return '<li><i class="fas fa-check-circle"></i> ' + b + '</li>';
        })
        .join('');

    // UPDATE: Pesan WhatsApp lebih informatif
    const namaMobil = mobil.nama;
    const hargaMobil = mobil.harga;
    const benefitList = mobil.benefit.join(', ');
    const waMessage = `Halo VNS Rental!%0A%0ASaya tertarik untuk menyewa ${namaMobil} dengan harga ${hargaMobil}/hari.%0A%0ADetail mobil:%0A- ${benefitList}%0A%0AMohon informasinya untuk ketersediaan dan proses penyewaan. Terima kasih!`;

    waLink.href = `https://wa.me/6285111517912?text=${waMessage}`;

    intro.style.display = 'none';
    pilihMobil.style.display = 'none';
    detailMobil.classList.remove('hidden-section');
    detailMobil.style.display = 'block';

    detailMobil.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ================================================================
// EVENT LISTENER
// ================================================================
gridMobil.addEventListener('click', function(e) {
    var card = e.target.closest('.card-mobil');
    if (!card) return;

    var mobilKey = card.getAttribute('data-mobil');
    if (mobilKey && dataMobil[mobilKey]) {
        showDetail(mobilKey);
    }
});

backLink.addEventListener('click', function(e) {
    e.preventDefault();

    intro.style.display = 'flex';
    pilihMobil.style.display = 'block';
    detailMobil.style.display = 'none';
    detailMobil.classList.add('hidden-section');

    pilihMobil.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// ================================================================
// INISIALISASI
// ================================================================
detailMobil.style.display = 'none';
detailMobil.classList.add('hidden-section');
intro.style.display = 'flex';
pilihMobil.style.display = 'block';