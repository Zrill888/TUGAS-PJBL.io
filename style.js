const inputJumlah = document.getElementById("jumlah");
const tombolTambah = document.getElementById("tambah");
const tombolKurangi = document.getElementById("kurangi");

function perbaruiJumlah(perubahan) {
    if (!inputJumlah || !tombolKurangi) return;
    const jumlahSekarang = Number(inputJumlah.value) || 1;
    const jumlahBaru = Math.max(1, jumlahSekarang + perubahan);

    inputJumlah.value = jumlahBaru;
    tombolKurangi.disabled = jumlahBaru === 1;
}

if (inputJumlah && tombolTambah && tombolKurangi) {
    tombolTambah.addEventListener("click", function () {
        perbaruiJumlah(1);
    });

    tombolKurangi.addEventListener("click", function () {
        perbaruiJumlah(-1);
    });
}

// Filter ulasan pembeli berdasarkan rating bintang
const tombolFilterUlasan = document.querySelectorAll(".review-filters .pill");
const daftarUlasan = document.querySelectorAll("#daftar-ulasan .review");
const statusUlasan = document.getElementById("status-ulasan");

if (tombolFilterUlasan.length && daftarUlasan.length) {
    tombolFilterUlasan.forEach(function (tombol) {
        tombol.addEventListener("click", function () {
            const filter = tombol.dataset.filter;

            tombolFilterUlasan.forEach(function (item) {
                item.classList.remove("is-active");
            });
            tombol.classList.add("is-active");

            let jumlahTampil = 0;
            daftarUlasan.forEach(function (ulasan) {
                const cocok = filter === "all" || ulasan.dataset.rating === filter;
                ulasan.hidden = !cocok;
                if (cocok) jumlahTampil += 1;
            });

            if (statusUlasan) {
                if (filter === "all") {
                    statusUlasan.textContent = "Menampilkan " + jumlahTampil + " ulasan terbaru dari pembeli terverifikasi";
                } else {
                    statusUlasan.textContent = "Menampilkan " + jumlahTampil + " ulasan dengan rating " + filter + " bintang";
                }
            }
        });
    });
}

// Tombol "Membantu" pada kartu ulasan
const tombolMembantu = document.querySelectorAll(".helpful-btn");
tombolMembantu.forEach(function (tombol) {
    tombol.addEventListener("click", function () {
        const aktif = tombol.classList.toggle("is-active");
        const jumlahAwal = Number(tombol.dataset.count) || 0;
        const jumlahBaru = aktif ? jumlahAwal + 1 : jumlahAwal;
        tombol.setAttribute("aria-pressed", aktif ? "true" : "false");
        tombol.textContent = "Membantu (" + jumlahBaru + ")";
    });
});

// Simulasi Status Login (localStorage) untuk Navbar & Tombol Auth
(function () {
    const isLogin = localStorage.getItem("sambal_is_login") === "true";

    // Update elemen tombol Masuk di semua halaman
    const navLinksContainers = document.querySelectorAll(".nav-links");
    navLinksContainers.forEach(function (nav) {
        const btnMasuk = nav.querySelector('a[href="login.html"], a.nav-avatar');
        if (btnMasuk) {
            if (isLogin) {
                const savedAvatar = localStorage.getItem("sambal_user_avatar") || "img/avatar.jpg";
                const avatarLink = document.createElement("a");
                avatarLink.href = "profil.html";
                avatarLink.className = "nav-avatar";
                avatarLink.title = "Kelola Profil";
                avatarLink.setAttribute("aria-label", "Kelola Profil");
                avatarLink.innerHTML = '<img src="' + savedAvatar + '" alt="Profil">';
                btnMasuk.replaceWith(avatarLink);
            } else {
                const loginLink = document.createElement("a");
                loginLink.href = "login.html";
                loginLink.className = "btn btn-outline";
                loginLink.textContent = "Masuk";
                // Only replace if it's not already a login link to avoid redundant operations
                if (btnMasuk.className !== "btn btn-outline") {
                    btnMasuk.replaceWith(loginLink);
                }
            }
        }
    });

    // Tangkap aksi tombol Masuk / Daftar pada halaman login.html dan registrasi.html
    const authForm = document.querySelector(".auth-form");
    if (authForm) {
        const authButtons = authForm.querySelectorAll('a.btn.btn-block');
        authButtons.forEach(function (btn) {
            btn.addEventListener("click", function (e) {
                e.preventDefault();
                localStorage.setItem("sambal_is_login", "true");
                window.location.href = "index.html";
            });
        });

        authForm.addEventListener("submit", function (e) {
            e.preventDefault();
            localStorage.setItem("sambal_is_login", "true");
            window.location.href = "index.html";
        });
    }

    // Tangkap aksi tombol Keluar di menu samping (profil / riwayat pesanan)
    const menuKeluar = document.querySelectorAll('a[href="login.html"]');
    menuKeluar.forEach(function (link) {
        if (link.textContent.trim().toLowerCase() === "keluar") {
            link.addEventListener("click", function (e) {
                e.preventDefault();
                localStorage.removeItem("sambal_is_login");
                window.location.href = "index.html";
            });
        }
    });

    // Logika ganti foto profil di halaman profil.html
    const imgProfileAvatar = document.getElementById("img-profile-avatar");
    const inputUploadAvatar = document.getElementById("input-upload-avatar");
    const btnSimpanProfil = document.querySelector(".profile-form form .btn");

    if (imgProfileAvatar && inputUploadAvatar) {
        const savedAvatar = localStorage.getItem("sambal_user_avatar");
        if (savedAvatar) {
            imgProfileAvatar.src = savedAvatar;
        }

        inputUploadAvatar.addEventListener("change", function (e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function (event) {
                    const base64String = event.target.result;
                    imgProfileAvatar.src = base64String;
                    localStorage.setItem("sambal_user_avatar", base64String);
                };
                reader.readAsDataURL(file);
            }
        });

        if (btnSimpanProfil) {
            btnSimpanProfil.addEventListener("click", function (e) {
                e.preventDefault();
                alert("Perubahan profil berhasil disimpan!");
                window.location.href = "riwayat-pesanan.html";
            });
        }
    }
})();

// Fitur Lacak Pesanan
const formLacak = document.getElementById("form-lacak");
const inputNoPesanan = document.getElementById("input-no-pesanan");
const trackError = document.getElementById("track-error");
const trackResult = document.getElementById("track-result");

const trackOrderId = document.getElementById("track-order-id");
const trackCourier = document.getElementById("track-courier");
const trackStatus = document.getElementById("track-status");
const trackTimeline = document.getElementById("track-timeline");
const trackRecipient = document.getElementById("track-recipient");
const trackEta = document.getElementById("track-eta");

// Mock database data pesanan
const dataPesanan = {
    "SN-20931": {
        kurir: "Kurir JNE REG · Resi JNE00999999",
        statusText: "Dalam pengiriman",
        statusClass: "dikirim",
        penerima: "Dewi Anggraini<br>Jl. Raya Darmo No. 12, Surabaya",
        eta: "7 Oktober 2026",
        timeline: [
            { active: true, title: "5 Okt, 14:20 · Tiba di gudang transit Surabaya", desc: "Paket sedang disortir" },
            { active: false, title: "4 Okt, 19:05 · Paket diserahkan ke kurir", desc: "" },
            { active: false, title: "3 Okt, 10:30 · Pesanan dikemas", desc: "" },
            { active: false, title: "2 Okt, 09:12 · Pembayaran diterima", desc: "" }
        ]
    },
    "SN-20744": {
        kurir: "Kurir J&T Express · Resi JP888123456",
        statusText: "Selesai",
        statusClass: "selesai",
        penerima: "Dewi Anggraini<br>Jl. Tanimbar No. 22, Malang",
        eta: "20 September 2026 (Tiba pukul 14:15)",
        timeline: [
            { active: false, title: "20 Sep, 14:15 · Paket telah diterima oleh Dewi Anggraini", desc: "Selesai" },
            { active: false, title: "19 Sep, 08:30 · Kurir keluar untuk pengiriman", desc: "" },
            { active: false, title: "18 Sep, 15:00 · Pesanan dikemas dan diserahkan ke ekspedisi", desc: "" }
        ]
    },
    "SN-20488": {
        kurir: "Kurir SiCepat Halu · Resi 0021938472",
        statusText: "Diproses",
        statusClass: "diproses",
        penerima: "Dewi Anggraini<br>Jl. Tanimbar No. 22, Malang",
        eta: "Menunggu penyerahan kurir",
        timeline: [
            { active: true, title: "24 Agu, 11:00 · Pesanan sedang dikemas oleh penjual", desc: "Diproses" },
            { active: false, title: "24 Agu, 09:30 · Pembayaran terkonfirmasi", desc: "" }
        ]
    }
};

if (formLacak && inputNoPesanan && trackResult) {
    formLacak.addEventListener("submit", function (e) {
        e.preventDefault();
        const nomor = inputNoPesanan.value.trim().toUpperCase();

        if (!nomor) {
            trackError.textContent = "Mohon masukkan nomor pesanan terlebih dahulu.";
            trackError.classList.add("is-visible");
            inputNoPesanan.focus();
            return;
        }

        const info = dataPesanan[nomor];
        if (!info) {
            trackError.textContent = "Nomor pesanan \"" + nomor + "\" tidak ditemukan. Coba gunakan: SN-20931, SN-20744, atau SN-20488.";
            trackError.classList.add("is-visible");
            trackResult.style.display = "none";
            inputNoPesanan.focus();
            return;
        }

        trackError.classList.remove("is-visible");
        trackError.textContent = "";
        trackResult.style.display = "grid";

        trackOrderId.textContent = "Pesanan " + nomor;
        trackCourier.textContent = info.kurir;
        trackStatus.textContent = info.statusText;
        trackStatus.className = "badge-ship " + info.statusClass;
        trackRecipient.innerHTML = info.penerima;
        trackEta.textContent = info.eta;

        let timelineHTML = "";
        info.timeline.forEach(function (item) {
            const cls = item.active ? ' class="is-now"' : '';
            const desc = item.desc ? '<small>' + item.desc + '</small>' : '';
            timelineHTML += '<li' + cls + '><strong>' + item.title + '</strong>' + desc + '</li>';
        });
        trackTimeline.innerHTML = timelineHTML;
    });
}

// Fitur Filter Katalog Produk
const filterPedas = document.querySelectorAll(".filter-pedas");
const filterKategori = document.querySelectorAll(".filter-kategori");
const productCards = document.querySelectorAll(".catalog-grid .product-card");
const catalogFoot = document.querySelector(".catalog-foot .page-sub");

function jalankanFilter() {
    if (!productCards.length) return;

    const pedasTerpilih = Array.from(filterPedas)
        .filter(function (i) { return i.checked; })
        .map(function (i) { return i.value.toLowerCase().trim(); });

    const kategoriTerpilih = Array.from(filterKategori)
        .filter(function (i) { return i.checked; })
        .map(function (i) { return i.value.toLowerCase().trim(); });

    let jumlahTampil = 0;

    productCards.forEach(function (card) {
        const pedas = (card.getAttribute("data-pedas") || "").toLowerCase().trim();
        const kategori = (card.getAttribute("data-kategori") || "").toLowerCase().trim();

        const cocokPedas = pedasTerpilih.length === 0 || pedasTerpilih.includes(pedas);
        const cocokKategori = kategoriTerpilih.length === 0 || kategoriTerpilih.includes(kategori);

        if (cocokPedas && cocokKategori) {
            card.style.display = "flex";
            jumlahTampil++;
        } else {
            card.style.display = "none";
        }
    });

    if (catalogFoot) {
        catalogFoot.textContent = "Menampilkan " + jumlahTampil + " dari " + productCards.length + " produk";
    }
}

if (filterPedas.length > 0 || filterKategori.length > 0) {
    filterPedas.forEach(function (i) {
        i.addEventListener("change", jalankanFilter);
    });
    filterKategori.forEach(function (i) {
        i.addEventListener("change", jalankanFilter);
    });
    jalankanFilter();
}
