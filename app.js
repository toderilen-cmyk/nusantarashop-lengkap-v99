// Load & Simpan Data ke LocalStorage agar sinkron antara Halaman Pelanggan & Halaman Admin
let storeDB = JSON.parse(localStorage.getItem('nusantaraShopCloudDB')) || JSON.parse(JSON.stringify(defaultData));
let keranjang = JSON.parse(localStorage.getItem('nusantaraShopCart')) || [];
let checkoutItems = [];
let kategoriAktif = 'semua';
let isAdminMode = false;
let admEditCtx = { kategori: '', id: null };
let barChartObj = null, payChartObj = null;

const KATEGORI_LIST = [
    { key: 'kemeja', label: 'Kemeja', color: 'primary', icon: 'fa-shirt' },
    { key: 'kaos', label: 'Kaos & Polo', color: 'info', icon: 'fa-tshirt' },
    { key: 'celana', label: 'Celana', color: 'success', icon: 'fa-socks' },
    { key: 'jaket', label: 'Jaket', color: 'warning', icon: 'fa-vest' },
    { key: 'dress', label: 'Dress', color: 'danger', icon: 'fa-female' },
    { key: 'rok', label: 'Rok', color: 'secondary', icon: 'fa-person-dress' },
    { key: 'sweater', label: 'Sweater', color: 'dark', icon: 'fa-mitten' },
    { key: 'batik', label: 'Batik & Kebaya', color: 'primary', icon: 'fa-crown' }
];

function getBiayaPengiriman() {
    return Number((typeof DATA_TOKO !== 'undefined' && DATA_TOKO.biayaPengiriman) || 20000);
}

function getBiayaLayanan() {
    return Number((typeof DATA_TOKO !== 'undefined' && DATA_TOKO.biayaLayanan) || 2500);
}

function saveDB() {
    localStorage.setItem('nusantaraShopCloudDB', JSON.stringify(storeDB));
    renderSemua();
}

function saveCart() {
    localStorage.setItem('nusantaraShopCart', JSON.stringify(keranjang));
    updateUIKeranjang();
}

function formatRupiah(angka) {
    return 'Rp ' + Number(angka || 0).toLocaleString('id-ID');
}

// ==================== SWITCH MODE PELANGGAN <-> ADMIN ====================
function toggleModeAplikasi() {
    isAdminMode = !isAdminMode;
    const vPelanggan = document.getElementById('viewPelanggan');
    const vAdmin = document.getElementById('viewAdmin');
    const searchHeader = document.getElementById('shopeeSearchHeader');
    const btnSwitch = document.getElementById('btnModeSwitch');

    if (isAdminMode) {
        if (vPelanggan) vPelanggan.classList.add('d-none');
        if (searchHeader) searchHeader.classList.add('d-none');
        if (vAdmin) vAdmin.classList.remove('d-none');
        if (btnSwitch) btnSwitch.innerHTML = '<i class="fas fa-store me-1"></i> Kembali ke Toko Pelanggan';
    } else {
        if (vPelanggan) vPelanggan.classList.remove('d-none');
        if (searchHeader) searchHeader.classList.remove('d-none');
        if (vAdmin) vAdmin.classList.add('d-none');
        if (btnSwitch) btnSwitch.innerHTML = '<i class="fas fa-user-shield me-1"></i> Mode Admin / Laporan PDF';
        renderKatalogShopee();
    }
}

function loginAdmin(e) {
    e.preventDefault();
    document.getElementById('adminLoginGate').classList.add('d-none');
    document.getElementById('adminDashboardContent').classList.remove('d-none');
    renderAdminDashboard();
}

function bukaTabAdmin(tab, btn) {
    document.querySelectorAll('.adm-sec').forEach(el => el.classList.add('d-none'));
    document.getElementById('adm-' + tab).classList.remove('d-none');
    document.querySelectorAll('.admin-tab-btn').forEach(b => {
        b.classList.remove('btn-light', 'text-dark');
        if (!b.classList.contains('btn-warning')) b.classList.add('btn-outline-light');
    });
    if (!btn.classList.contains('btn-warning')) {
        btn.classList.remove('btn-outline-light');
        btn.classList.add('btn-light', 'text-dark');
    }
    if (tab === 'dash') renderAdminDashboard();
    if (tab === 'stok') render8TabelAdmin();
    if (tab === 'pesanan') renderTabelAdminTransaksi();
    if (tab === 'pdf') renderLaporanPDF();
}

// ==================== KATALOG E-COMMERCE PELANGGAN ====================
function getSemuaProdukGabungan() {
    let all = [];
    KATEGORI_LIST.forEach(cat => {
        (storeDB[cat.key] || []).forEach(item => {
            all.push({ ...item, kategoriKey: cat.key, kategoriNama: cat.label });
        });
    });
    return all;
}

function filterKategoriShopee(katKey, el = null) {
    kategoriAktif = katKey;
    if (el) {
        document.querySelectorAll('.cat-chip').forEach(c => c.classList.remove('active'));
        el.classList.add('active');
    }
    renderKatalogShopee();
}

function cariProdukShopee() {
    renderKatalogShopee();
}

function renderKatalogShopee() {
    const grid = document.getElementById('gridProdukShopee');
    if (!grid) return;

    const inputCari = document.getElementById('inputCariShopee');
    const keyword = inputCari ? inputCari.value.toLowerCase().trim() : '';
    let list = getSemuaProdukGabungan();

    if (kategoriAktif !== 'semua') {
        list = list.filter(p => p.kategoriKey === kategoriAktif);
    }
    if (keyword) {
        list = list.filter(p =>
            (p.nama && p.nama.toLowerCase().includes(keyword)) ||
            (p.kode && p.kode.toLowerCase().includes(keyword)) ||
            (p.kategoriNama && p.kategoriNama.toLowerCase().includes(keyword)) ||
            (p.bahan && p.bahan.toLowerCase().includes(keyword))
        );
    }

    const labelJumlah = document.getElementById('labelJumlahKatalog');
    if (labelJumlah) {
        labelJumlah.innerText = `Menampilkan ${list.length} pakaian tersedia`;
    }

    grid.innerHTML = '';

    if (list.length === 0) {
        grid.innerHTML = `
            <div class="col-12 text-center py-5 bg-white rounded">
                <i class="fas fa-search fa-3x text-muted mb-3"></i>
                <h5>Produk tidak ditemukan</h5>
            </div>`;
        return;
    }

    list.forEach(p => {
        const habis = Number(p.stok) <= 0;
        const imgSrc = p.gambar ? p.gambar.trim() : '';
        const mediaHtml = imgSrc
            ? `<img src="${imgSrc}" alt="${p.nama}" class="w-100 h-100" style="object-fit:cover;" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-block';">
               <i class="fas ${p.icon || 'fa-shirt'} fa-4x" style="display:none; color:${p.warnaIcon || '#ee4d2d'};"></i>`
            : `<i class="fas ${p.icon || 'fa-shirt'} fa-4x" style="color:${p.warnaIcon || '#ee4d2d'};"></i>`;

        // Harga ditampilkan tepat di bawah gambar produk
        grid.innerHTML += `
            <div class="col-6 col-md-4 col-lg-3">
                <div class="product-card h-100 d-flex flex-column">
                    <div class="product-img-box position-relative d-flex align-items-center justify-content-center overflow-hidden" style="background:${p.warnaBg || '#f8fafc'}; aspect-ratio: 1 / 1;">
                        <span class="badge-mall">Star+ | ${p.kategoriNama}</span>
                        <span class="badge-stok">Stok: ${p.stok}</span>
                        ${mediaHtml}
                    </div>
                    <div class="product-price-under-img fw-bold text-danger px-2 pt-2 pb-1 fs-6">
                        ${formatRupiah(p.harga)}
                    </div>
                    <div class="p-2 p-md-3 pt-1 d-flex flex-column flex-grow-1">
                        <div class="product-title fw-semibold mb-1" title="${p.nama}">${p.kode ? `<span class="text-muted small">${p.kode} •</span> ` : ''}${p.nama}</div>
                        <div class="small text-muted mb-2">Ukuran: <b>${p.ukuran}</b> • ${p.bahan || ''}</div>
                        <div class="mt-auto">
                            <div class="d-flex justify-content-between align-items-center text-muted mb-2" style="font-size:0.75rem;">
                                <span><i class="fas fa-star text-warning"></i> ${p.rating || '4.9'}</span>
                                <span>${p.terjual || 0}+ Terjual</span>
                            </div>
                            <div class="d-flex gap-1">
                                <button class="btn btn-keranjang flex-fill py-1" ${habis ? 'disabled' : ''} onclick="tambahKeKeranjang('${p.kategoriKey}', ${p.id})" title="Tambah ke Keranjang">
                                    <i class="fas fa-cart-plus"></i> +Keranjang
                                </button>
                                <button class="btn btn-beli-langsung flex-fill py-1" ${habis ? 'disabled' : ''} onclick="beliLangsung('${p.kategoriKey}', ${p.id})">
                                    Beli Langsung
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>`;
    });
}

// ==================== KERANJANG & PEMBAYARAN PELANGGAN ====================
function tambahKeKeranjang(katKey, id) {
    const prod = (storeDB[katKey] || []).find(x => x.id === id);
    if (!prod || prod.stok <= 0) {
        alert('Maaf, stok produk habis.');
        return;
    }

    const existing = keranjang.find(c => c.id === id && c.kategoriKey === katKey);
    if (existing) {
        if (existing.qty < prod.stok) {
            existing.qty += 1;
        } else {
            alert('Jumlah melebihi stok tersedia!');
            return;
        }
    } else {
        keranjang.push({
            id: prod.id,
            kategoriKey: katKey,
            kategoriNama: katKey.charAt(0).toUpperCase() + katKey.slice(1),
            nama: prod.nama,
            harga: Number(prod.harga),
            ukuran: prod.ukuran,
            gambar: prod.gambar || '',
            qty: 1
        });
    }

    saveCart();
    const toast = document.createElement('div');
    toast.className = 'position-fixed bottom-0 end-0 m-3 alert alert-success shadow fw-bold';
    toast.style.zIndex = 9999;
    toast.innerHTML = `<i class="fas fa-check-circle me-1"></i> "${prod.nama}" ditambahkan ke Keranjang!`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2200);
}

function updateUIKeranjang() {
    const totalItem = keranjang.reduce((s, c) => s + Number(c.qty), 0);
    const totalHarga = keranjang.reduce((s, c) => s + (Number(c.harga) * Number(c.qty)), 0);

    const badgeK = document.getElementById('badgeKeranjang');
    const cartH = document.getElementById('cartCountHeader');
    const btnChkCount = document.getElementById('btnCheckoutCount');
    const totalHargaEl = document.getElementById('totalHargaKeranjang');

    if (badgeK) badgeK.innerText = totalItem;
    if (cartH) cartH.innerText = totalItem;
    if (btnChkCount) btnChkCount.innerText = totalItem;
    if (totalHargaEl) totalHargaEl.innerText = formatRupiah(totalHarga);

    const listEl = document.getElementById('listKeranjang');
    if (!listEl) return;

    if (keranjang.length === 0) {
        listEl.innerHTML = `<div class="text-center text-muted py-5"><i class="fas fa-shopping-basket fa-3x mb-2"></i><p>Keranjang belanja masih kosong</p></div>`;
        return;
    }

    listEl.innerHTML = '';
    keranjang.forEach((c, idx) => {
        listEl.innerHTML += `
            <div class="border rounded p-2 mb-2 bg-light">
                <div class="d-flex justify-content-between">
                    <div class="fw-bold small">${c.nama}</div>
                    <button class="btn btn-sm text-danger p-0" onclick="hapusItemKeranjang(${idx})"><i class="fas fa-trash"></i></button>
                </div>
                <div class="small text-muted">Ukuran: ${c.ukuran} | ${formatRupiah(c.harga)}</div>
                <div class="d-flex justify-content-between align-items-center mt-2">
                    <div class="btn-group btn-group-sm">
                        <button class="btn btn-outline-secondary" onclick="ubahQtyKeranjang(${idx}, -1)">-</button>
                        <button class="btn btn-light fw-bold" disabled>${c.qty}</button>
                        <button class="btn btn-outline-secondary" onclick="ubahQtyKeranjang(${idx}, 1)">+</button>
                    </div>
                    <span class="fw-bold text-danger small">${formatRupiah(Number(c.harga) * Number(c.qty))}</span>
                </div>
            </div>`;
    });
}

function ubahQtyKeranjang(idx, delta) {
    if (!keranjang[idx]) return;
    const item = keranjang[idx];
    const prod = (storeDB[item.kategoriKey] || []).find(p => p.id === item.id);
    const stokMax = prod ? Number(prod.stok) : 999;

    const qtyBaru = item.qty + delta;
    if (qtyBaru > stokMax) {
        alert(`Stok maksimal untuk produk ini adalah ${stokMax} pcs.`);
        return;
    }

    keranjang[idx].qty = qtyBaru;
    if (keranjang[idx].qty <= 0) {
        keranjang.splice(idx, 1);
    }
    saveCart();
}

function hapusItemKeranjang(idx) {
    keranjang.splice(idx, 1);
    saveCart();
}

function beliLangsung(katKey, id) {
    const prod = (storeDB[katKey] || []).find(x => x.id === id);
    if (!prod || prod.stok <= 0) {
        alert('Stok habis!');
        return;
    }
    checkoutItems = [{
        id: prod.id,
        kategoriKey: katKey,
        kategoriNama: katKey.charAt(0).toUpperCase() + katKey.slice(1),
        nama: prod.nama,
        harga: Number(prod.harga),
        ukuran: prod.ukuran,
        gambar: prod.gambar || '',
        qty: 1,
        dariKeranjang: false
    }];
    bukaModalCheckout();
}

function checkoutDariKeranjang() {
    if (keranjang.length === 0) {
        alert('Keranjang belanja Anda masih kosong!');
        return;
    }
    checkoutItems = keranjang.map(c => ({
        ...c,
        kategoriNama: c.kategoriKey.charAt(0).toUpperCase() + c.kategoriKey.slice(1),
        dariKeranjang: true
    }));
    const offcanvasEl = bootstrap.Offcanvas.getInstance(document.getElementById('offcanvasKeranjang'));
    if (offcanvasEl) offcanvasEl.hide();
    bukaModalCheckout();
}

function hitungRincianCheckout() {
    const subtotal = checkoutItems.reduce((sum, item) => sum + (Number(item.harga) * Number(item.qty)), 0);
    const metodeInput = document.getElementById('selectedPaymentMethod');
    const metode = metodeInput ? metodeInput.value : 'COD (Bayar di Tempat)';
    const ongkir = metode.includes('Tunai') ? 0 : getBiayaPengiriman();
    const layanan = getBiayaLayanan();
    const total = subtotal + ongkir + layanan;
    return { subtotal, ongkir, layanan, total, metode };
}

function renderFormMetodePembayaran() {
    const container = document.getElementById('detailMetodePembayaran');
    const metodeInput = document.getElementById('selectedPaymentMethod');
    const metode = metodeInput ? metodeInput.value : 'COD (Bayar di Tempat)';
    const { total } = hitungRincianCheckout();

    if (!container) return;

    if (metode.includes('Transfer')) {
        container.innerHTML = `
            <div class="p-3 rounded border bg-light mt-2">
                <label class="form-label small fw-bold mb-1">Pilih Bank Tujuan Transfer</label>
                <select id="payBankTujuan" class="form-select form-select-sm mb-2">
                    <option value="BCA">Bank BCA (VA / Transfer)</option>
                    <option value="Mandiri">Bank Mandiri</option>
                    <option value="BNI">Bank BNI</option>
                    <option value="BRI">Bank BRI</option>
                </select>
                <div class="small text-muted">
                    Tagihan yang harus dibayar: <b class="text-danger">${formatRupiah(total)}</b>. Nomor Virtual Account / instruksi pembayaran dibuat otomatis setelah klik <b>Bayar Sekarang</b>.
                </div>
            </div>`;
    } else if (metode.includes('E-Wallet')) {
        container.innerHTML = `
            <div class="p-3 rounded border bg-light mt-2">
                <div class="row g-2">
                    <div class="col-6">
                        <label class="form-label small fw-bold mb-1">Aplikasi E-Wallet</label>
                        <select id="payWalletApp" class="form-select form-select-sm">
                            <option value="DANA">DANA</option>
                            <option value="GoPay">GoPay</option>
                            <option value="OVO">OVO</option>
                            <option value="ShopeePay">ShopeePay</option>
                        </select>
                    </div>
                    <div class="col-6">
                        <label class="form-label small fw-bold mb-1">No. HP E-Wallet</label>
                        <input type="tel" id="payWalletHp" class="form-control form-control-sm" placeholder="0812xxxxxxxx" required>
                    </div>
                </div>
                <div class="small text-muted mt-2">
                    Notifikasi tagihan sebesar <b class="text-danger">${formatRupiah(total)}</b> akan dikirim ke nomor E-Wallet Anda.
                </div>
            </div>`;
    } else if (metode.includes('Tunai')) {
        container.innerHTML = `
            <div class="p-3 rounded border bg-light mt-2">
                <div class="small text-muted">
                    Pembayaran <b>Tunai</b> sebesar <b class="text-danger">${formatRupiah(total)}</b> dilakukan langsung saat pengambilan/konfirmasi pesanan di toko.
                </div>
            </div>`;
    } else {
        container.innerHTML = `
            <div class="p-3 rounded border bg-light mt-2">
                <label class="form-label small fw-bold mb-1">Layanan Kurir COD</label>
                <select id="payKurirCod" class="form-select form-select-sm mb-2">
                    <option value="Kurir Toko">Kurir Toko</option>
                    <option value="J&T Express COD">J&T Express COD</option>
                    <option value="SiCepat COD">SiCepat COD</option>
                </select>
                <div class="small text-muted">
                    Siapkan uang pas sebesar <b class="text-danger">${formatRupiah(total)}</b> saat kurir mengantarkan paket ke alamat Anda.
                </div>
            </div>`;
    }
}

function updateRingkasanBiayaCheckout() {
    const { subtotal, ongkir, layanan, total } = hitungRincianCheckout();
    const subEl = document.getElementById('checkoutSubtotalProduk');
    const ongkirEl = document.getElementById('checkoutBiayaOngkir');
    const layananEl = document.getElementById('checkoutBiayaLayanan');
    const totalEl = document.getElementById('checkoutTotalTagihan');

    if (subEl) subEl.innerText = formatRupiah(subtotal);
    if (ongkirEl) ongkirEl.innerText = formatRupiah(ongkir);
    if (layananEl) layananEl.innerText = formatRupiah(layanan);
    if (totalEl) totalEl.innerText = formatRupiah(total);
}

function bukaModalCheckout() {
    let summaryHtml = '';
    checkoutItems.forEach((item, i) => {
        const sub = Number(item.harga) * Number(item.qty);
        summaryHtml += `
            <div class="d-flex justify-content-between align-items-center ${i > 0 ? 'border-top pt-2 mt-2' : ''}">
                <div class="d-flex align-items-center gap-2">
                    ${item.gambar ? `<img src="${item.gambar}" alt="${item.nama}" style="width:44px;height:44px;object-fit:cover;border-radius:6px;" onerror="this.style.display='none'">` : ''}
                    <div>
                        <div class="fw-bold small">${item.nama} <span class="badge bg-secondary">${item.kategoriNama}</span></div>
                        <div class="small text-muted">Ukuran: ${item.ukuran} • ${item.qty} x ${formatRupiah(item.harga)}</div>
                    </div>
                </div>
                <div class="fw-bold text-danger">${formatRupiah(sub)}</div>
            </div>`;
    });

    const summaryEl = document.getElementById('checkoutItemSummary');
    if (summaryEl) summaryEl.innerHTML = summaryHtml;

    const metodeInput = document.getElementById('selectedPaymentMethod');
    if (metodeInput && !metodeInput.value) {
        metodeInput.value = 'COD (Bayar di Tempat)';
    }

    renderFormMetodePembayaran();
    updateRingkasanBiayaCheckout();

    const modalEl = document.getElementById('modalCheckout');
    if (modalEl) {
        new bootstrap.Modal(modalEl).show();
    }
}

function pilihMetodeBayar(metode, el) {
    const inputMetode = document.getElementById('selectedPaymentMethod');
    if (inputMetode) inputMetode.value = metode;

    document.querySelectorAll('.pay-option').forEach(opt => opt.classList.remove('selected'));
    if (el) el.classList.add('selected');

    renderFormMetodePembayaran();
    updateRingkasanBiayaCheckout();
}

function prosesBayarSekarang(e) {
    e.preventDefault();

    const namaInput = document.getElementById('chkNama');
    const hpInput = document.getElementById('chkHp');
    const alamatInput = document.getElementById('chkAlamat');
    const metodeInput = document.getElementById('selectedPaymentMethod');

    const nama = namaInput ? namaInput.value.trim() : '';
    const hp = hpInput ? hpInput.value.trim() : '';
    const alamat = alamatInput ? alamatInput.value.trim() : '';
    const metode = metodeInput ? metodeInput.value : 'COD (Bayar di Tempat)';

    if (!nama || hp.length < 8 || !alamat) {
        alert('Mohon lengkapi Nama Penerima, Nomor HP aktif, dan Alamat Pengiriman.');
        return;
    }

    // Validasi & buat detail pembayaran sesuai metode
    let detailBayar = '';
    let statusBayar = 'Menunggu Pembayaran';
    let kodeBayar = '';

    if (metode.includes('Transfer')) {
        const bankEl = document.getElementById('payBankTujuan');
        const bank = bankEl ? bankEl.value : 'BCA';
        kodeBayar = '8808' + Math.floor(1000000000 + Math.random() * 9000000000);
        detailBayar = `Transfer ${bank} • No. VA: ${kodeBayar}`;
        statusBayar = 'Menunggu Transfer';
    } else if (metode.includes('E-Wallet')) {
        const walletEl = document.getElementById('payWalletApp');
        const walletHpEl = document.getElementById('payWalletHp');
        const wallet = walletEl ? walletEl.value : 'DANA';
        const walletHp = walletHpEl ? walletHpEl.value.trim() : hp;
        if (walletHp.length < 8) {
            alert('Masukkan nomor HP E-Wallet yang valid.');
            return;
        }
        kodeBayar = 'EW-' + Math.floor(100000 + Math.random() * 900000);
        detailBayar = `${wallet} (${walletHp}) • Ref: ${kodeBayar}`;
        statusBayar = 'Menunggu Konfirmasi E-Wallet';
    } else if (metode.includes('Tunai')) {
        kodeBayar = 'CSH-' + Math.floor(100000 + Math.random() * 900000);
        detailBayar = `Tunai di Toko • Kode: ${kodeBayar}`;
        statusBayar = 'Bayar Tunai';
    } else {
        const kurirEl = document.getElementById('payKurirCod');
        const kurir = kurirEl ? kurirEl.value : 'Kurir Toko';
        kodeBayar = 'COD-' + Math.floor(100000 + Math.random() * 900000);
        detailBayar = `${kurir} • Kode: ${kodeBayar}`;
        statusBayar = 'Bayar saat Kurir Tiba';
    }

    // Cek ketersediaan stok sebelum memproses transaksi
    for (const item of checkoutItems) {
        const prod = (storeDB[item.kategoriKey] || []).find(p => p.id === item.id);
        if (!prod || Number(prod.stok) < Number(item.qty)) {
            alert(`Stok "${item.nama}" tidak mencukupi (sisa ${prod ? prod.stok : 0} pcs).`);
            return;
        }
    }

    const { ongkir, layanan } = hitungRincianCheckout();
    const tgl = new Date().toISOString().slice(0, 10);

    if (!Array.isArray(storeDB.pelanggan)) storeDB.pelanggan = [];
    if (!Array.isArray(storeDB.transaksi)) storeDB.transaksi = [];

    if (!storeDB.pelanggan.some(p => p.nama.toLowerCase() === nama.toLowerCase())) {
        storeDB.pelanggan.push({
            id: Date.now(),
            kode: 'PLG-' + Math.floor(100 + Math.random() * 900),
            nama,
            noHp: hp,
            alamat
        });
    }

    let grandTotalPesanan = 0;

    checkoutItems.forEach((item, idx) => {
        const prod = (storeDB[item.kategoriKey] || []).find(p => p.id === item.id);
        if (prod) {
            prod.stok = Math.max(0, Number(prod.stok) - Number(item.qty));
            prod.terjual = Number(prod.terjual || 0) + Number(item.qty);
        }

        const subtotalItem = Number(item.harga) * Number(item.qty);
        // Ongkir & biaya layanan dibebankan pada baris pertama agar grand total sesuai rincian checkout
        const tambahanBiaya = idx === 0 ? (ongkir + layanan) : 0;
        const totalBaris = subtotalItem + tambahanBiaya;
        grandTotalPesanan += totalBaris;

        storeDB.transaksi.unshift({
            id: Date.now() + Math.floor(Math.random() * 1000),
            noFaktur: 'SHP-' + Math.floor(100000 + Math.random() * 900000),
            tanggal: tgl,
            pelanggan: nama,
            noHp: hp,
            alamat: alamat,
            kategori: item.kategoriNama,
            produk: item.nama,
            qty: Number(item.qty),
            metodeBayar: metode,
            detailBayar: detailBayar,
            statusBayar: statusBayar,
            total: totalBaris
        });
    });

    if (checkoutItems[0]?.dariKeranjang) {
        keranjang = [];
        saveCart();
    }

    const modalInstance = bootstrap.Modal.getInstance(document.getElementById('modalCheckout'));
    if (modalInstance) modalInstance.hide();

    saveDB();

    alert(
        `Pesanan Berhasil Dibuat!\n` +
        `Metode Pembayaran: ${metode}\n` +
        `Detail: ${detailBayar}\n` +
        `Total Tagihan: ${formatRupiah(grandTotalPesanan)}`
    );

    bukaModalPesananSaya();
}

function bukaModalPesananSaya() {
    const body = document.getElementById('bodyPesananSaya');
    if (body) {
        if (!storeDB.transaksi || storeDB.transaksi.length === 0) {
            body.innerHTML = `<div class="text-center text-muted py-4">Belum ada riwayat pesanan.</div>`;
        } else {
            body.innerHTML = storeDB.transaksi.map(t => `
                <div class="border rounded p-3 mb-2 bg-light">
                    <div class="d-flex justify-content-between align-items-center mb-1">
                        <span class="fw-bold text-danger">${t.noFaktur} • ${t.tanggal}</span>
                        <span class="badge bg-success">${t.metodeBayar}</span>
                    </div>
                    <div class="fw-bold">${t.produk} (${t.qty} pcs)</div>
                    ${t.detailBayar ? `<div class="small text-primary fw-semibold">${t.detailBayar} (${t.statusBayar || 'Tercatat'})</div>` : ''}
                    <div class="small text-muted">Penerima: ${t.pelanggan} (${t.alamat || '-'})</div>
                    <div class="text-end fw-bold text-danger mt-1">Total: ${formatRupiah(t.total)}</div>
                </div>
            `).join('');
        }
    }

    const modalEl = document.getElementById('modalPesananSaya');
    if (modalEl) {
        new bootstrap.Modal(modalEl).show();
    }
}

// ==================== PANEL ADMIN (8 TABEL, CRUD & LAPORAN PDF) ====================
function renderAdminDashboard() {
    let totalStok = 0, totalVarian = 0;
    KATEGORI_LIST.forEach(c => {
        const arr = storeDB[c.key] || [];
        totalVarian += arr.length;
        totalStok += arr.reduce((s, i) => s + Number(i.stok || 0), 0);
    });
    const omzet = (storeDB.transaksi || []).reduce((s, t) => s + Number(t.total || 0), 0);

    const stokEl = document.getElementById('admStokTotal');
    const varEl = document.getElementById('admVarianTotal');
    const trxEl = document.getElementById('admTrxTotal');
    const omzetEl = document.getElementById('admOmzetTotal');

    if (stokEl) stokEl.innerText = totalStok + ' Pcs';
    if (varEl) varEl.innerText = totalVarian + ' Item';
    if (trxEl) trxEl.innerText = (storeDB.transaksi || []).length;
    if (omzetEl) omzetEl.innerText = formatRupiah(omzet);

    const ctx1 = document.getElementById('admBarChart');
    if (ctx1 && typeof Chart !== 'undefined') {
        if (barChartObj) barChartObj.destroy();
        barChartObj = new Chart(ctx1, {
            type: 'bar',
            data: {
                labels: KATEGORI_LIST.map(c => c.label),
                datasets: [{
                    label: 'Stok Tersedia',
                    data: KATEGORI_LIST.map(c => (storeDB[c.key] || []).reduce((s, i) => s + Number(i.stok || 0), 0)),
                    backgroundColor: '#ee4d2d',
                    borderRadius: 6
                }]
            },
            options: { plugins: { legend: { display: false } } }
        });
    }

    const trxList = storeDB.transaksi || [];
    const codCount = trxList.filter(t => (t.metodeBayar || '').includes('COD')).length;
    const tfCount = trxList.filter(t => (t.metodeBayar || '').includes('Transfer')).length;
    const ewCount = trxList.filter(t => (t.metodeBayar || '').includes('E-Wallet')).length;
    const tunaiCount = trxList.filter(t => (t.metodeBayar || '').includes('Tunai')).length;

    const ctx2 = document.getElementById('admPayChart');
    if (ctx2 && typeof Chart !== 'undefined') {
        if (payChartObj) payChartObj.destroy();
        payChartObj = new Chart(ctx2, {
            type: 'doughnut',
            data: {
                labels: ['COD', 'Transfer Bank', 'E-Wallet (DANA/GoPay)', 'Tunai'],
                datasets: [{
                    data: [codCount, tfCount, ewCount, tunaiCount],
                    backgroundColor: ['#ee4d2d', '#16327a', '#0ea5e9', '#16a34a']
                }]
            }
        });
    }
}

function render8TabelAdmin() {
    const wadah = document.getElementById('wadah8TabelAdmin');
    if (!wadah) return;
    wadah.innerHTML = '';

    KATEGORI_LIST.forEach((cat, i) => {
        const items = storeDB[cat.key] || [];
        const rows = items.map((p, idx) => `
            <tr>
                <td>${idx + 1}</td>
                <td><b>${p.nama}</b><br><small class="text-muted">${p.kode || '-'}</small></td>
                <td>${p.ukuran}</td>
                <td>${p.bahan || '-'}</td>
                <td class="fw-bold text-success">${formatRupiah(p.harga)}</td>
                <td>${p.stok} Pcs</td>
                <td>
                    <button class="btn btn-sm btn-outline-primary me-1" onclick="bukaModalAdminProduk('${cat.key}', ${p.id})"><i class="fas fa-edit"></i></button>
                    <button class="btn btn-sm btn-outline-danger" onclick="hapusAdminProduk('${cat.key}', ${p.id})"><i class="fas fa-trash"></i></button>
                </td>
            </tr>`).join('');

        wadah.innerHTML += `
            <div class="card stat-card mb-4">
                <div class="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                    <h6 class="fw-bold text-${cat.color} mb-0">Tabel ${i + 1}: Kategori ${cat.label} (${items.length} Produk)</h6>
                    <button class="btn btn-${cat.color} btn-sm" onclick="bukaModalAdminProduk('${cat.key}')"><i class="fas fa-plus me-1"></i> Tambah ${cat.label}</button>
                </div>
                <div class="card-body table-responsive">
                    <table class="table table-sm table-hover align-middle">
                        <thead class="table-light"><tr><th>No</th><th>Kode & Nama</th><th>Ukuran</th><th>Bahan/Warna</th><th>Harga</th><th>Stok</th><th>Aksi</th></tr></thead>
                        <tbody>${rows}</tbody>
                    </table>
                </div>
            </div>`;
    });
}

function bukaModalAdminProduk(kat, id = null) {
    admEditCtx = { kategori: kat, id };
    const p = id
        ? (storeDB[kat] || []).find(x => x.id === id)
        : { kode: kat.toUpperCase().slice(0, 3) + '-' + Math.floor(100 + Math.random() * 899), nama: '', gambar: '', ukuran: 'L', bahan: '', harga: '', stok: 10 };

    document.getElementById('admModalTitle').innerText = `${id ? 'Edit / Ganti' : 'Tambah'} Produk (${kat.toUpperCase()})`;
    document.getElementById('admModalBody').innerHTML = `
        <div class="mb-2"><label class="form-label small fw-bold">Kode Produk</label><input type="text" id="aKode" class="form-control" value="${p.kode || ''}" required></div>
        <div class="mb-2"><label class="form-label small fw-bold">Nama Pakaian</label><input type="text" id="aNama" class="form-control" value="${p.nama || ''}" required></div>
        <div class="mb-2"><label class="form-label small fw-bold">Nama File / URL Gambar</label><input type="text" id="aGambar" class="form-control" value="${p.gambar || ''}" placeholder="contoh: jaket_1.jpg"></div>
        <div class="mb-2"><label class="form-label small fw-bold">Bahan & Warna</label><input type="text" id="aBahan" class="form-control" value="${p.bahan || ''}" required></div>
        <div class="row g-2">
            <div class="col-4"><label class="form-label small fw-bold">Ukuran</label><input type="text" id="aUkuran" class="form-control" value="${p.ukuran || 'L'}" required></div>
            <div class="col-4"><label class="form-label small fw-bold">Harga (Rp)</label><input type="number" id="aHarga" class="form-control" value="${p.harga || ''}" required></div>
            <div class="col-4"><label class="form-label small fw-bold">Stok</label><input type="number" id="aStok" class="form-control" value="${p.stok ?? 10}" required></div>
        </div>`;

    new bootstrap.Modal(document.getElementById('modalAdminCrud')).show();
}

function simpanAdminProduk(e) {
    e.preventDefault();
    const { kategori, id } = admEditCtx;
    const catCfg = KATEGORI_LIST.find(c => c.key === kategori) || { icon: 'fa-shirt' };
    const obj = {
        id: id || Date.now(),
        kode: document.getElementById('aKode').value.trim(),
        nama: document.getElementById('aNama').value.trim(),
        gambar: document.getElementById('aGambar').value.trim(),
        bahan: document.getElementById('aBahan').value.trim(),
        ukuran: document.getElementById('aUkuran').value.trim(),
        harga: Number(document.getElementById('aHarga').value),
        stok: Number(document.getElementById('aStok').value),
        icon: catCfg.icon,
        terjual: 0,
        rating: '4.9'
    };

    if (!Array.isArray(storeDB[kategori])) storeDB[kategori] = [];

    if (id) {
        storeDB[kategori] = storeDB[kategori].map(x => x.id === id ? { ...x, ...obj } : x);
    } else {
        storeDB[kategori].push(obj);
    }

    const modalEl = bootstrap.Modal.getInstance(document.getElementById('modalAdminCrud'));
    if (modalEl) modalEl.hide();

    saveDB();
    render8TabelAdmin();
}

function hapusAdminProduk(kat, id) {
    if (confirm('Hapus produk pakaian ini dari tabel?')) {
        storeDB[kat] = (storeDB[kat] || []).filter(x => x.id !== id);
        saveDB();
        render8TabelAdmin();
    }
}

function renderTabelAdminTransaksi() {
    const tbody = document.querySelector('#tabelAdminTransaksi tbody');
    if (!tbody) return;
    tbody.innerHTML = (storeDB.transaksi || []).map((t, idx) => `
        <tr>
            <td>${idx + 1}</td>
            <td><b>${t.noFaktur}</b><br><small class="text-muted">${t.tanggal}</small></td>
            <td><b>${t.pelanggan}</b><br><small class="text-muted">${t.alamat || '-'}</small></td>
            <td>${t.produk} <span class="badge bg-secondary">${t.kategori}</span> (${t.qty}x)</td>
            <td><span class="badge bg-info text-dark">${t.metodeBayar}</span><br><small class="text-muted">${t.detailBayar || ''}</small></td>
            <td class="fw-bold text-success">${formatRupiah(t.total)}</td>
            <td><button class="btn btn-sm btn-outline-danger" onclick="hapusTrxAdmin(${t.id})"><i class="fas fa-trash"></i></button></td>
        </tr>`).join('');
}

function hapusTrxAdmin(id) {
    if (confirm('Hapus riwayat transaksi ini?')) {
        storeDB.transaksi = (storeDB.transaksi || []).filter(t => t.id !== id);
        saveDB();
        renderTabelAdminTransaksi();
    }
}

function syncKopPDF() {
    const toko = document.getElementById('inpToko').value;
    document.getElementById('pdfNamaToko').innerText = toko;
    document.getElementById('pdfSubToko').innerText = toko;
    document.getElementById('pdfKotaTgl').innerText = document.getElementById('inpKota').value;
    document.getElementById('pdfManajerNama').innerText = document.getElementById('inpManajer').value;
    document.getElementById('pdfManajerNip').innerText = document.getElementById('inpNip').value;
}

function renderLaporanPDF() {
    let grand = 0;
    const tbody = document.getElementById('tbodyLaporanPDF');
    if (tbody) {
        tbody.innerHTML = (storeDB.transaksi || []).map((t, idx) => {
            grand += Number(t.total || 0);
            return `
                <tr>
                    <td class="text-center">${idx + 1}</td>
                    <td>${t.noFaktur}</td>
                    <td>${t.tanggal}</td>
                    <td>${t.pelanggan}</td>
                    <td>${t.produk} (${t.kategori})</td>
                    <td class="text-center">${t.qty}</td>
                    <td>${t.metodeBayar}</td>
                    <td class="text-end">${formatRupiah(t.total)}</td>
                </tr>`;
        }).join('');
    }
    const grandEl = document.getElementById('pdfGrandTotal');
    if (grandEl) grandEl.innerText = formatRupiah(grand);
}

function cetakPDFResmi() {
    if (typeof html2pdf !== 'undefined') {
        html2pdf().set({
            margin: 10,
            filename: 'Laporan_Penjualan_NusantaraShop.pdf',
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        }).from(document.getElementById('dokumenLaporanPDF')).save();
    } else {
        window.print();
    }
}

function renderSemua() {
    renderKatalogShopee();
    updateUIKeranjang();
}

document.addEventListener('DOMContentLoaded', renderSemua);