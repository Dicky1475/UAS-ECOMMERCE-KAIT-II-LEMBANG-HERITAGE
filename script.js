let currentUser = null; 
let bahasaAktif = 'id';
let keranjang = JSON.parse(localStorage.getItem('lembang_cart')) || [];
let riwayatPesanan = JSON.parse(localStorage.getItem('lembang_orders')) || [];



let produkDinamis = JSON.parse(localStorage.getItem('lembang_produk')) || [
    
    { nama: "Dodol Susu Lembang", harga: 25000, kategori: "susu", img: "img/dodol-susu.jpg", stok: 50 },
    { nama: "Permen Susu Karamel", harga: 15000, kategori: "susu", img: "img/permen-susu.jpg", stok: 30 },
    { nama: "Keripik Tempe Renyah", harga: 20000, kategori: "camilan", img: "img/kripik-tempe.jpeg", stok: 20 },
    { nama: "Bolu Susu Premium", harga: 35000, kategori: "camilan", img: "img/bolu susu.jpg", stok: 15 },
    { nama: "Kopi Arabika Lembang", harga: 45000, kategori: "minuman", img: "img/Kopi Lmbang.jpg", stok: 25 },
    
  
    { nama: "Tahu Susu", harga: 20000, kategori: "camilan", img: "img/tahu susu.jpg", stok: 40 },
    { nama: "Susu Pasteurisasi", harga: 15000, kategori: "minuman", img: "img/susu pasteurisasi.png", stok: 50 },
    { nama: "Yogurt Lembang", harga: 18000, kategori: "susu", img: "img/yogurt.jpg", stok: 35 },
    { nama: "Pie Susu Lembang", harga: 30000, kategori: "camilan", img: "img/pie-susu.jpg", stok: 25 },
    { nama: "Peuyeum Singkong Lembang", harga: 12000, kategori: "camilan", img: "img/peuyeum.jpg", stok: 45 },
    { nama: "Teh Asli Lembang", harga: 22000, kategori: "minuman", img: "img/teh.jpg", stok: 30 },

 
    { nama: "Aromanis Susu", harga: 15000, kategori: "camilan", img: "img/aromanis.png", stok: 30 },
    { nama: "Dodol Sayur", harga: 20000, kategori: "camilan", img: "img/dodol-sayur.jpg", stok: 40 },
    { nama: "Salad Sayur Lembang", harga: 25000, kategori: "camilan", img: "img/salad.jpeg", stok: 20 }
];

window.onload = () => {
    pindahHalaman('tentang');
    renderProduk();
    updateBadge();
    renderGrafik();
};

function toggleBahasa() {
    bahasaAktif = bahasaAktif === 'id' ? 'en' : 'id';
    document.querySelectorAll('.lang-text').forEach(el => {
        el.innerText = el.getAttribute(`data-${bahasaAktif}`);
    });
}

function tanganiLoginLogout() {
    if (currentUser) {
        currentUser = null;
        document.getElementById('navLoginBtn').innerHTML = '<span class="lang-text" data-id="Masuk" data-en="Login">Masuk</span>';
        Swal.fire({ icon: 'success', title: 'Berhasil Keluar', text: 'Anda telah keluar dari akun.', confirmButtonColor: '#284433' });
        pindahHalaman('tentang');
    } else {
        pindahHalaman('login');
    }
}

document.getElementById('form-login').addEventListener('submit', function(e) {
    e.preventDefault();
    const user = document.getElementById('login-username').value;
    const pass = document.getElementById('login-password').value;

    if ((user === 'admin' || user === 'user') && pass === '123') {
        currentUser = user;
        document.getElementById('navLoginBtn').innerHTML = '<span class="lang-text" data-id="Keluar" data-en="Logout">Keluar</span>';
        
        Swal.fire({ icon: 'success', title: 'Berhasil Masuk!', text: `Selamat datang, ${user}!`, confirmButtonColor: '#284433' }).then(() => {
            pindahHalaman(user === 'admin' ? 'admin' : 'katalog');
        });
        this.reset();
    } else {
        Swal.fire({ icon: 'error', title: 'Gagal', text: 'Username atau Password salah!', confirmButtonColor: '#c1121f' });
    }
});

function cekLoginStatus(halamanTujuan) {
    if (!currentUser) {
        Swal.fire({ icon: 'warning', title: 'Wajib Login', text: 'Kamu harus login dulu ya!', confirmButtonColor: '#284433' }).then(() => {
            pindahHalaman('login');
        });
    } else {
        if (halamanTujuan === 'admin' && currentUser !== 'admin') {
            Swal.fire('Akses Ditolak', 'Hanya admin yang bisa akses!', 'error');
            return;
        }
        pindahHalaman(halamanTujuan);
    }
}

function pindahHalaman(idHalamanTujuan) {
    document.querySelectorAll('.halaman').forEach(halaman => halaman.classList.remove('aktif'));
    document.getElementById('halaman-' + idHalamanTujuan).classList.add('aktif');
    
    if (idHalamanTujuan === 'admin') {
        renderTabelAdmin();
        renderDropdownStok(); 
    }
    if (idHalamanTujuan === 'user') renderRiwayatUser();
    if (idHalamanTujuan === 'keranjang') renderKeranjang();
    if (idHalamanTujuan === 'katalog') saringProduk();
}

function renderProduk() {
    const container = document.getElementById('daftar-produk');
    container.innerHTML = ''; 
    
    produkDinamis.forEach(item => {
        const waText = encodeURIComponent(`Halo, saya tertarik dengan produk ${item.nama}. Apakah stoknya masih ada?`);
        const waLink = `https://wa.me/6283819811475?text=${waText}`;

        // Jika stok 0, tombol keranjang di disable
        const btnState = item.stok > 0 ? '' : 'disabled';
        const btnText = item.stok > 0 ? 'Tambah Keranjang' : 'Stok Habis';

        container.innerHTML += `
            <div class="product-card" data-kategori="${item.kategori}">
                <div class="img-container"><img src="${item.img}" alt="${item.nama}" onerror="this.src='img/Logo.png'"></div>
                <div class="product-card-info">
                    <p style="text-transform: capitalize;">${item.kategori} <span style="float:right; color:#d4a373; font-weight:bold;">Sisa: ${item.stok}</span></p>
                    <h3>${item.nama}</h3>
                    <strong>Rp ${item.harga.toLocaleString('id-ID')}</strong>
                    <button onclick="tambahKeKeranjang('${item.nama}', ${item.harga})" style="margin-bottom: 10px;" ${btnState}>${btnText}</button>
                    <a href="${waLink}" target="_blank" class="btn-primary" style="display:block; text-align:center; text-decoration:none; background:#25D366; border:none; padding:10px; border-radius:6px; font-weight:600;">Tanya via WhatsApp</a>
                </div>
            </div>
        `;
    });
}


function renderDropdownStok() {
    const select = document.getElementById('pilih-produk-stok');
    if(!select) return;
    select.innerHTML = '';
    produkDinamis.forEach((p, index) => {
        select.innerHTML += `<option value="${index}">${p.nama} (Stok Saat Ini: ${p.stok})</option>`;
    });
}

document.getElementById('form-tambah-stok').addEventListener('submit', function(e) {
    e.preventDefault();
    const indexProduk = document.getElementById('pilih-produk-stok').value;
    const jumlahTambah = parseInt(document.getElementById('jumlah-stok-tambah').value);
    
    
    produkDinamis[indexProduk].stok += jumlahTambah;
    localStorage.setItem('lembang_produk', JSON.stringify(produkDinamis));
    
    Swal.fire('Sukses!', `Berhasil menambahkan ${jumlahTambah} stok untuk ${produkDinamis[indexProduk].nama}!`, 'success');
    renderProduk(); // 
    renderDropdownStok(); 
    this.reset();
});


function simpanDatabase() {
    localStorage.setItem('lembang_cart', JSON.stringify(keranjang));
    localStorage.setItem('lembang_orders', JSON.stringify(riwayatPesanan));
}

function tambahKeKeranjang(nama, harga) {
    
    const produkIndex = produkDinamis.findIndex(p => p.nama === nama);
    
    if (produkDinamis[produkIndex].stok > 0) {
        produkDinamis[produkIndex].stok -= 1; 
        localStorage.setItem('lembang_produk', JSON.stringify(produkDinamis));
        
        keranjang.push({ nama, harga });
        simpanDatabase();
        updateBadge();
        renderProduk(); 
        
        Swal.fire({
            toast: true, position: 'top-end', icon: 'success', title: `${nama} masuk keranjang!`,
            showConfirmButton: false, timer: 1500
        });
    } else {
        Swal.fire('Maaf', 'Stok produk ini sedang habis!', 'error');
    }
}

function hapusDariKeranjang(index) {
    const item = keranjang[index];
    const produkIndex = produkDinamis.findIndex(p => p.nama === item.nama);
    
    
    if(produkIndex !== -1) {
        produkDinamis[produkIndex].stok += 1;
        localStorage.setItem('lembang_produk', JSON.stringify(produkDinamis));
    }
    
    keranjang.splice(index, 1);
    simpanDatabase();
    renderKeranjang();
    updateBadge();
    renderProduk(); 
}

function updateBadge() {
    document.getElementById('badge-cart').innerText = keranjang.length;
}

function renderKeranjang() {
    const cartContainer = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    if (keranjang.length === 0) {
        cartContainer.innerHTML = '<p style="color:#888;">Keranjang Anda masih kosong.</p>';
        cartTotal.innerText = 'Rp 0';
        return;
    }

    let html = '<ul style="list-style:none; padding:0;">';
    let total = 0;

    keranjang.forEach((item, index) => {
        html += `
            <li style="display:flex; justify-content:space-between; padding:10px 0; border-bottom:1px dashed #eee;">
                <span>${item.nama}</span>
                <div>
                    <strong>Rp ${item.harga.toLocaleString('id-ID')}</strong>
                    <button onclick="hapusDariKeranjang(${index})" style="margin-left:15px; background:none; border:none; color:#c1121f; cursor:pointer; font-weight:bold;">X</button>
                </div>
            </li>
        `;
        total += item.harga;
    });

    html += '</ul>';
    cartContainer.innerHTML = html;
    cartTotal.innerText = `Rp ${total.toLocaleString('id-ID')}`;
}


document.getElementById('form-checkout').addEventListener('submit', function(e) {
    e.preventDefault();
    
    if (!currentUser) {
        Swal.fire('Tunggu dulu!', 'Silakan login terlebih dahulu untuk checkout.', 'warning');
        pindahHalaman('login');
        return;
    }
    
    if (keranjang.length === 0) {
        Swal.fire('Gagal!', 'Keranjang Anda kosong.', 'error');
        return;
    }

    const nama = document.getElementById('nama-pembeli').value;
    const metode = document.getElementById('metode-bayar').value;
    const pengiriman = document.getElementById('metode-pengiriman').value;
    const totalHarga = keranjang.reduce((sum, item) => sum + item.harga, 0);
    const idPesanan = "INV-" + Math.floor(Math.random() * 1000000);
    const tanggal = new Date().toLocaleDateString('id-ID');

    const pesananBaru = { id: idPesanan, tanggal: tanggal, namaPelanggan: nama, metodeBayar: metode, pengiriman: pengiriman, total: totalHarga, items: [...keranjang] };
    riwayatPesanan.push(pesananBaru);

    Swal.fire({
        title: 'Pesanan Diterima!',
        html: `Terima kasih, <b>${nama}</b>!<br>Pengiriman: <b>${pengiriman}</b><br>ID: ${idPesanan}<br>Total: Rp ${totalHarga.toLocaleString('id-ID')}`,
        icon: 'success',
        confirmButtonColor: '#284433'
    }).then(() => {
        keranjang = []; 
        simpanDatabase();
        renderKeranjang();
        updateBadge();
        this.reset();
        renderGrafik();
        pindahHalaman('user');
    });
});

function renderRiwayatUser() {
    const container = document.getElementById('user-riwayat-pesanan');
    if (riwayatPesanan.length === 0) {
        container.innerHTML = '<p>Anda belum memiliki riwayat pesanan.</p>';
        return;
    }

    let html = '';
    riwayatPesanan.forEach(pesanan => {
        html += `
            <div style="border:1px solid #eee; padding:15px; margin-bottom:15px; border-radius:8px; background:#fdfcfb;">
                <strong style="color:#284433; font-size:1.1rem;">${pesanan.id}</strong> | <span style="color:#666;">${pesanan.tanggal}</span><br>
                Status: <span style="color:green; font-weight:600;">Lunas (${pesanan.metodeBayar})</span><br>
                Pengiriman: <strong>${pesanan.pengiriman}</strong><br>
                Total Belanja: <strong style="color:#284433;">Rp ${pesanan.total.toLocaleString('id-ID')}</strong>
            </div>
        `;
    });
    container.innerHTML = html;
}

function renderTabelAdmin() {
    const tbody = document.getElementById('tabel-pesanan-admin');
    if (riwayatPesanan.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;">Belum ada pesanan masuk.</td></tr>';
        return;
    }

    let html = '';
    riwayatPesanan.forEach(pesanan => {
        html += `
            <tr>
                <td><strong>${pesanan.id}</strong></td>
                <td>${pesanan.tanggal}</td>
                <td>${pesanan.namaPelanggan}</td>
                <td>${pesanan.pengiriman}</td>
                <td>Rp ${pesanan.total.toLocaleString('id-ID')}</td>
                <td>${pesanan.metodeBayar}</td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
    renderGrafik();
}

let grafikChart;
function renderGrafik() {
    const ctx = document.getElementById('grafikPenjualan');
    if(!ctx) return;

    const dataPenjualan = riwayatPesanan.reduce((acc, curr) => {
        acc[curr.tanggal] = (acc[curr.tanggal] || 0) + curr.total;
        return acc;
    }, {});

    if (grafikChart) grafikChart.destroy();

    grafikChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: Object.keys(dataPenjualan),
            datasets: [{
                label: 'Total Pendapatan (Rp)',
                data: Object.values(dataPenjualan),
                backgroundColor: '#284433',
                borderRadius: 5
            }]
        }
    });
}

function bersihkanDataAdmin() {
    Swal.fire({
        title: 'Yakin hapus data?',
        text: "Semua data riwayat pesanan akan hilang permanen!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#c1121f',
        cancelButtonColor: '#666',
        confirmButtonText: 'Ya, Hapus!'
    }).then((result) => {
        if (result.isConfirmed) {
            riwayatPesanan = [];
            simpanDatabase();
            renderTabelAdmin();
            renderRiwayatUser();
            renderGrafik();
            Swal.fire('Terhapus!', 'Data pesanan telah dikosongkan.', 'success');
        }
    });
}

document.getElementById('search-input').addEventListener('input', saringProduk);
document.getElementById('kategori-select').addEventListener('change', saringProduk);

function saringProduk() {
    const kataKunci = document.getElementById('search-input').value.toLowerCase();
    const kategori = document.getElementById('kategori-select').value;
    const daftarKartu = document.querySelectorAll('.product-card');

    daftarKartu.forEach(kartu => {
        const namaProduk = kartu.querySelector('h3').innerText.toLowerCase();
        const kategoriProduk = kartu.getAttribute('data-kategori');
        
        const cocokKataKunci = namaProduk.includes(kataKunci);
        const cocokKategori = (kategori === 'semua') || (kategoriProduk === kategori);

        kartu.style.display = (cocokKataKunci && cocokKategori) ? 'flex' : 'none';
    });
}