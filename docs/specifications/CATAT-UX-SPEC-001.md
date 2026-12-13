# CATAT-UX-SPEC-001 — Consolidated UI/UX Design Specification

| Atribut | Nilai |
|---|---|
| Produk | CatatEmasku.id |
| Document ID | CATAT-UX-SPEC-001 |
| Versi | 1.0.0 |
| Tanggal | 11 Desember 2026 (WITA) |
| Status | APPROVED DESIGN BASELINE — konsolidasi keputusan UX-01–08 |
| Prasyarat | CATAT-BASE-001 v1.0.0, CATAT-UXP-001 |
| Baseline frontend | CatatEmasku_MomenEmas_R06.html |
| Disposisi CATAT-UX-001 | Approved & Finalized (desain konseptual) |
| Tahap berikutnya yang direkomendasikan | CATAT-DB-001 — Database Design, setelah review dokumen |

## 0. Mandat dan cara menggunakan spesifikasi

Dokumen ini menerjemahkan kebutuhan bisnis menjadi arsitektur informasi, kontrak perilaku UI, alur interaksi, dan acceptance criteria. Gunakan bersama CATAT-BASE-001; tidak menggantikan aturan bisnis, system invariants, atau stage gates di baseline tersebut. Dokumen ini mengonsolidasikan persetujuan eksplisit pengguna pada UX-01 sampai UX-08, termasuk sepuluh rekomendasi audit UX-F01–10. Tidak mengotorisasi penulisan kode, migrasi, deployment, atau perubahan data.

**Precedence:** persetujuan pengguna terbaru dan spesifik mengalahkan usulan terdahulu. CATAT-BASE-001 tetap otoritatif untuk semantik data dan bisnis; spesifikasi ini otoritatif untuk keputusan UX yang disetujui. Jika ditemukan konflik baru, laporkan dan minta keputusan; jangan mengubah aturan secara diam-diam. Wireframe sebelumnya adalah ilustrasi struktur, bukan desain piksel final atau bukti fungsi. ID `UXS-*` dan `UXV-*` di sini adalah indeks konsolidasi, bukan keputusan historis baru.

Status: **CONFIRMED** = keputusan desain disetujui; **DESIGN PENDING** = detail belum final; **GATE** = pembuktian wajib sebelum implementasi/release terkait; **NOT RUN** = belum diuji; **DEFERRED/EXCLUDED** = tidak dikembangkan dalam MVP. Kata “harus” mendeskripsikan hasil yang diharapkan, bukan klaim bahwa R06 telah diubah.

## 1. Product experience dan mandatory design principles

CatatEmasku adalah aplikasi personal gold portfolio management, single-user dan multi-device, untuk emas batangan fisik serta emas digital. Bukan ERP, aplikasi akuntansi profesional, marketplace, atau pengelola administrasi zakat. Pengguna mencatat kejadian aktual SALDO AWAL, BELI dan JUAL melalui HP/PC tanpa mengakses Spreadsheet dalam alur normal. Fokus UX: mudah memahami catatan emas, mudah mencatat, dan tidak memberatkan.

| ID | Prinsip | Kontrak UX |
|---|---|---|
| UXP-01 | Clarity | Istilah manusiawi, saldo dan nominal jelas; subtotal bukan total; estimasi bukan fakta aktual |
| UXP-02 | Simplicity | Enam tab; satu form dinamis; satu nominal aktual; tanpa wizard wajib |
| UXP-03 | Efficiency | Identitas digunakan kembali, default aman, perhitungan otomatis |
| UXP-04 | Integrity | Perubahan tidak mengorbankan saldo, modal, presisi, histori, dan keamanan |
| UXP-05 | Flexibility | Manual, akun, pilihan lot, koreksi, tujuan dan pemulihan tersedia bila relevan |
| UXP-06 | Separation of Concerns | Satu pemilik fungsi; beberapa entry point boleh memakai implementasi yang sama |
| UXP-07 | Feature Minimalism | Hapus redundansi; fitur baru harus menjawab kebutuhan nyata |
| UXP-08 | Automatic State Handling | Sistem menentukan kondisi harga, modal, saldo, konflik dan visibilitas otomatis |

**Default design policy:** sophisticated backend, simple frontend. Gunakan progressive disclosure untuk detail dan conditional disclosure untuk pengecualian. Jangan meminta pengguna memilih algoritme, mengisi data yang sudah diketahui, atau memeriksa status infrastruktur. Default bukan fakta sampai pengguna menyimpan informasi yang benar. Keamanan bukan fitur opsional meskipun aplikasi personal.

## 2. Decision register

| ID | Keputusan final | Implikasi |
|---|---|---|
| UX-01 | B — Refined Existing Architecture | Pertahankan enam tab; Riwayat pindah ke posisi kedua |
| UX-02 | B — Dual View | Emas Saya dan Histori dalam Riwayat; Emas Saya default |
| UX-03 | C — Context-Aware Dynamic Form | Satu form, pemilih produk, Total Amount Only |
| UX-04 | C — Smart Contextual Correction | Edit/hapus/pulihkan dengan validasi dan konfirmasi kondisional |
| UX-05 | C — Embedded Optional Goals | Tujuan opsional, realokasi melalui Emas Saya |
| UX-06 | B — Selective Portfolio Dashboard | Total gram, empat KPI, satu grafik kondisional, satu shortcut |
| UX-07 | C — Contextual Zakat Estimator | Estimasi otomatis, asumsi haul/eligibility eksplisit |
| UX-08 | A — Approve & Consolidate | Sepuluh penajaman audit disetujui; konsolidasi spesifikasi |

## 3. UX-01 — Information architecture dan navigasi

### 3.1 Struktur enam tab (urutan final)

| Urutan | Tab | Fungsi utama | Tidak boleh menjadi |
|---|---|---|---|
| 1 | Dashboard | Monitoring kepemilikan, modal, valuasi, untung/rugi, komposisi dan tujuan kondisional | Halaman pengelolaan aset atau diagnostik |
| 2 | Riwayat Transaksi | Emas Saya, Histori, pencatatan, koreksi, referensi valuasi, tujuan dan akun | Duplikat Dashboard atau pasar |
| 3 | Info Harga | Harga pasar, spread, perubahan, histori | Ledger privat |
| 4 | Katalog | Referensi produk, varian, gramasi, harga per provider | Form pencatatan tersendiri |
| 5 | Kalkulator | Simulasi hasil investasi, buyback, biaya dan impas | Ledger transaksi aktual |
| 6 | Zakat | Estimasi zakat emas dari saldo tercatat | Administrasi pembayaran atau daftar aset baru |

Dashboard menjadi halaman awal. Pertahankan identitas visual dan navigasi horizontal R06; enam tab langsung dapat diakses, termasuk melalui scroll horizontal pada smartphone. Uji keterlihatan tab aktif, discoverability, area sentuh dan keyboard. Jangan menambahkan sidebar, hamburger atau bottom navigation tanpa hasil pengujian yang membenarkan perubahan desain. Pengelompokan Portofolio Pribadi / Informasi Pasar / Alat Bantu hanya konsep IA, bukan menu bertingkat.

### 3.2 Entry point dan tujuan kembali (UX-F05)

| Titik masuk | Tujuan | Setelah commit berhasil |
|---|---|---|
| Dashboard — Tambah Catatan | Form UX-03 | Dashboard diperbarui |
| Riwayat — Tambah | Form UX-03 | Tampilan asal Emas Saya/Histori diperbarui |
| Katalog — Catat Pembelian | Form UX-03 dengan konteks produk | Katalog |
| Katalog — Simulasi | Kalkulator dengan konteks produk | Tidak mengubah ledger |
| Emas Saya — Catat Penjualan | Form UX-03 dengan konteks aset | Detail aset atau Emas Saya jika habis |
| Histori — Edit/Hapus | UX-04 | Histori, pertahankan filter jika relevan |
| Histori — Catatan Terhapus | Pulihkan | Tampilan asal diperbarui |
| Emas Saya — detail aset | Referensi Harga / Ubah Tujuan | Detail aset |
| Dashboard — Lihat tujuan investasi | Pengelolaan tujuan di Emas Saya | Tanpa membuat tab baru |

Gunakan satu implementasi form dan perhitungan, meskipun ada beberapa entry point. Pertahankan pencarian/filter yang relevan dan hindari perpindahan halaman otomatis yang tidak diminta. Pembaruan terjadi setelah commit berhasil, bukan ketika pengguna baru membuka form.

### 3.3 Komponen global dan data publik

- Pertahankan akses logout dengan autentikasi pemilik yang aman; tidak ada registrasi publik/RBAC atau kredensial akun emas tersimpan. Desain akses final masih GATE-AUTH.
- Tombol Refresh Data R06 mengacu pada data pasar, bukan otomatis sinkronisasi ledger. Jika dipertahankan, perjelas fungsi; sinkronisasi privat otomatis. Jangan menambahkan tombol Sinkronisasi Spreadsheet, status API atau panel server.
- Info Harga mempertahankan enam sumber Momen Emas sesuai GOLD-003B, harga beli/buyback, perubahan, spread, tanggal harga asli, dan rentang histori R06. Garis yang menghubungkan gap hanya visual, bukan pembuatan data sintetis. Tidak menghidupkan endpoint lama/panel diagnostik.
- Katalog mempertahankan pencarian, filter provider, harga produk, pemisahan fisik dan Tabungan Emas Pegadaian, tanggal harga dan Simulasi; tambah Catat Pembelian sesuai REQ-04.5. Harga katalog bukan bukti pembayaran.
- Kalkulator mempertahankan simulasi harga katalog/historis/manual, biaya, tujuan buyback, estimasi keuntungan, harga impas dan grafik buyback R06. BR-06 Total Amount Only hanya berlaku pada ledger, bukan simulasi. Perhitungan dan ketentuan biaya simulasi yang berlaku perlu verifikasi jika diubah; tidak ada auto-posting ke ledger.

Trace: CATAT-BASE-001 §1.4, §3, REQ-04.5, REQ-06.5, REQ-10.2, NFR-01/02/05/07.

## 4. UX-02 — Riwayat Transaksi & Emas Saya

### 4.1 Struktur halaman

Satu tab utama Riwayat Transaksi dengan pemilih internal `Emas Saya | Histori`. Emas Saya default. Satu tombol utama Tambah di header (jangan menggandakan CTA pada empty state). Detail dibuka secara kondisional. Tidak ada kartu KPI Dashboard berulang. Tampilan desktop dan mobile memakai data/aksi yang sama, bukan dua aturan bisnis berbeda.

| Tampilan | Informasi utama | Informasi detail |
|---|---|---|
| Emas Saya — Fisik | Merek, produk, varian, gramasi, keping, total gram, estimasi nilai | Modal aktif, potensi untung/rugi, sisa kelompok pembelian, harga/satuan/tanggal/referensi, tujuan |
| Emas Saya — Digital | Platform, produk, akun, saldo gram, estimasi nilai | Modal aktif, modal rata-rata/g, potensi untung/rugi, referensi, tujuan |
| Histori | Tanggal, jenis, emas, berat, nominal, aksi | Informasi aktual transaksi, harga efektif terhitung bila relevan, modal terjual/untung-rugi, tujuan/catatan jika ada |

Kelompok fisik berdasarkan identitas produk/varian/gramasi yang sama; jangan campur gramasi atau produk hanya karena merek sama. Kelompok digital berdasarkan platform/produk/akun; akun berbeda tidak digabung. Provider tempat transaksi berbeda dari identitas fisik. Manual bukan merek. Aset dengan saldo nol tidak tampil pada Emas Saya; histori tetap ada. Tidak ada pengelolaan saldo aset independen di UI.

### 4.2 Histori dan filter

Desktop: enam kolom — Tanggal | Jenis | Emas | Berat | Nominal | Aksi. Mobile: baris/kartu ringkas yang tidak membutuhkan scroll horizontal untuk informasi penting. Default terbaru ke terlama, termasuk urutan stabil pada tanggal sama. Pengurutan visual tidak mengubah replay ledger. Tanda +/− pada berat; nominal diberi makna oleh jenis (beli = pembayaran, jual = penerimaan bersih, saldo awal = modal sebelumnya), bukan tanda arus kas yang menyesatkan.

Pencarian teks mencakup identitas produk, provider, akun, tujuan dan catatan yang relevan. Filter jenis: Semua, Beli, Jual, Saldo Awal. Tidak ada dropdown merek/provider statis, filter tujuan terpisah atau panel filter lanjutan default. Filter tanggal/urutan tambahan hanya jika kebutuhan teruji (DESIGN PENDING, bukan kewajiban). Filter tidak mengubah kepemilikan.

### 4.3 Detail dan tindakan

| Konteks | Aksi yang tersedia |
|---|---|
| Header Riwayat | Tambah |
| Detail kepemilikan | Catat Penjualan, Ubah Referensi, Ubah Tujuan; detail kelompok pembelian fisik |
| Histori / menu tiga titik | Edit catatan, Hapus catatan |
| Menu tambahan Histori | Catatan Terhapus jika ada; Pulihkan |
| Emas Saya | Akses sekunder pengelolaan tujuan |
| Detail akun/pemilih akun | Kelola nama/arsip akun digital sesuai aturan |

UX-F08: akun digital menggunakan ID stabil; nama dapat dikoreksi tanpa mengganti identitas historis. Akun dengan saldo aktif tidak diarsipkan sebelum saldo diselesaikan secara sah. Akun berhistori tidak dihapus permanen. Akun kosong yang tidak tampil di Emas Saya tetap harus dapat dijangkau lewat pemilih akun/pengelolaan kontekstual; penempatan kontrol persisnya masih DESIGN PENDING, bukan tab baru. Jangan meminta password platform atau lokasi fisik.

### 4.4 Empty state

Belum pernah mencatat: “Belum ada emas yang dicatat”, arahkan ke Tambah yang sudah ada. Semua emas telah terjual: “Tidak ada kepemilikan emas aktif”, Histori dan P&L penjualan tetap tersedia. Histori tanpa hasil filter: “Tidak ada catatan yang sesuai”, reset filter bila diperlukan. Loading atau gagal memuat bukan empty state. Demo fixture tidak boleh muncul sebagai kepemilikan pengguna.

Trace: REQ-01.1–6, REQ-02.1–5, REQ-03.1–5, REQ-09, REQ-10.2, REQ-11; UX-F01/04/08/09.

## 5. UX-03 — Context-Aware Dynamic Form

### 5.1 Kontrak form

Satu form `Tambah Catatan Emas` untuk SALDO AWAL, BELI, JUAL. Tambah biasa default Beli; tanggal default hari ini WITA, tidak boleh masa depan. Entry point kontekstual mengisi jenis/identitas produk yang diketahui. Form Edit menggunakan komponen sama, tetapi semua nilai awal berasal dari record tersimpan, bukan default baru. Jangan menampilkan mode harga, harga per gram/per keping sebagai input, pajak, administrasi atau biaya terpisah. Nominal aktual satu-satunya input uang; harga efektif merupakan hasil hitung internal.

Smart Product Selector untuk Beli/Saldo Awal menyediakan emas yang pernah dicatat, produk Katalog dan satu jalur Manual. Pilihan katalog membawa identitas produk dan konteks provider; pengguna memastikan tempat transaksi sebenarnya. Gunakan kembali identitas, bukan mengasumsikan tempat pembelian terakhir atau harga pasar sebagai pembayaran aktual. Identitas yang belum diketahui diisi hanya pada jalur yang relevan; tidak wajib melewati rangkaian dropdown jika data tersedia. Manual menyimpan merek/produk/varian/gramasi fisik atau platform/produk/akun digital yang sebenarnya dan dapat digunakan kembali. Akun otomatis jika hanya satu valid, pilih jelas jika beberapa. Nama akun baru hanya jika diperlukan. Jangan mengumpulkan kredensial platform.

### 5.2 Field matrix

| Field | Beli Fisik | Beli Digital | Jual Fisik | Jual Digital | Saldo Awal Fisik | Saldo Awal Digital |
|---|---|---|---|---|---|---|
| Jenis dan tanggal efektif | W | W | W | W | W | W |
| Emas/identitas produk | W | W | W | W | W | W |
| Identitas baru via Manual | K | K | — | — | K | K |
| Tempat transaksi | W | A | W | A | K | K |
| Gramasi per keping | A/K | — | A | — | A/K | — |
| Jumlah keping | W | — | W | — | W | — |
| Berat digital (gram) | — | W | — | W | — | W |
| Akun | — | A/K | — | A/K | — | A/K |
| Total pembayaran aktual | W | W | — | — | — | — |
| Total dana diterima bersih | — | — | W | W | — | — |
| Total modal perolehan awal | — | — | — | — | O | O |
| Tanggal perolehan asli | — | — | — | — | O | O |
| Tujuan investasi | O | O | K | K | O | O |
| Pemilihan lot tertentu | — | — | K | — | — | — |
| Catatan | O | O | O | O | O | O |

W = diperlukan (dapat terisi dari konteks, tidak selalu input ulang); A = otomatis; K = kondisional; O = opsional; — = tidak tampil. Tempat perolehan saldo awal hanya bila relevan/diketahui. Field yang otomatis ditentukan tetap dapat diverifikasi ketika merupakan fakta transaksi. `Informasi tambahan` menampung data opsional, bukan menyembunyikan field wajib atau menambah mode.

### 5.3 Pembelian dan saldo awal

- Beli fisik: pilih produk, tempat pembelian aktual, jumlah keping positif (default 1), total pembayaran. Gramasi produk diketahui tidak perlu diketik ulang; total berat terhitung. Satu kelompok produk per catatan. Beli digital: pilih produk/akun, berat gram positif, total pembayaran. Tidak ada keping.
- Label “Total pembayaran (Rp)” dengan penjelasan nominal aktual termasuk biaya langsung. Tidak menghitung biaya lagi. Harga referensi jika dipakai sebagai bantuan harus sesuai tanggal/produk dan dikonfirmasi; tidak otomatis dianggap aktual.
- Saldo Awal: emas yang telah dimiliki sebelum pencatatan; tanggal efektif wajib, tanggal perolehan asli opsional melalui Informasi tambahan. Modal perolehan opsional, kosong = unknown, bukan Rp0. Jangan menggantinya dengan nilai pasar. Saldo awal bukan pembelian/arus kas baru. Hindari duplikasi antara histori lama dan saldo awal.
- Tujuan investasi opsional, default Belum Dialokasikan; hanya ditawarkan ketika tujuan tersedia. Tidak perlu membuat tujuan pada form pembelian. Satu tujuan per catatan pembelian normal; pembagian melalui Ubah Tujuan sesudahnya. Catatan opsional tidak memengaruhi hitungan.
- Nota beberapa produk berbeda tetap dicatat per kelompok jika nominal per kelompok diketahui. Nota dengan satu nominal gabungan tanpa dasar alokasi tidak dapat dicatat akurat dengan membagi berdasarkan berat secara otomatis. Multi-item tetap deferred.

### 5.4 Penjualan

Penjualan dimulai dari aset yang tersedia pada tanggal dan urutan efektif, bukan katalog atau hanya saldo hari ini. Perubahan tanggal memperbarui kandidat dan saldo, termasuk aset yang telah habis saat ini tetapi tersedia secara historis. Shortcut dari Emas Saya memuat konteks yang dapat diverifikasi. Jika tanggal berubah dan pilihan menjadi invalid, minta pengguna memilih ulang yang valid; jangan mengganti aset diam-diam. Validasi juga semua kejadian setelah penjualan.

Fisik: pilih produk dan gramasi yang tepat, jumlah keping utuh, tempat penjualan (boleh berbeda dari tempat pembelian jika kompatibel), total dana diterima bersih. Pilihan lot tertentu hanya jika alternatif yang sah tersedia. Digital: pilih akun/produk, berat gram, total dana diterima bersih; `Jual semua` mengisi saldo presisi pada tanggal dan urutan yang dipilih. Tidak ada transfer antarplatform. Label nominal menjelaskan bahwa potongan sudah tercakup.

Ringkasan sebelum Simpan: modal terjual, untung/rugi penjualan, sisa kepemilikan; tidak boleh membuat angka keuntungan ketika modal tidak diketahui. Untuk transaksi historis, bedakan sisa pada tanggal penjualan dari saldo sekarang bila berbeda (penajaman interpretasi UX-F03; label persis diuji). Penghitungan internal mengikuti REQ-01/02/05/06. Prioritas tujuan mengacu §7.3 spesifikasi ini. Tidak ada pemilihan FIFO/MWA.

### 5.5 Validasi dan siklus penyimpanan

| Kondisi | Respons UX |
|---|---|
| Keping/gram melebihi saldo | Tampilkan jumlah tersedia pada tanggal tersebut; cegah simpan |
| Tanggal masa depan | Tanggal transaksi tidak boleh melebihi hari ini |
| Presisi melebihi batas | Jelaskan maksimum enam desimal baseline; jangan bulatkan diam-diam |
| Nominal aktual kosong | Minta total pembayaran/penerimaan sesuai jenis; saldo awal boleh kosong |
| Harga pasar tidak tersedia | Pencatatan aktual tetap dapat dilakukan |
| Modal terjual unknown | Penjualan valid boleh dicatat; keuntungan belum dapat dihitung |
| Histori setelah transaksi invalid | Jelaskan catatan terkait dan perbaikan yang diperlukan |
| Simpan sedang berlangsung | Cegah pengiriman ganda; jangan klaim sukses |
| Commit sukses | Notifikasi singkat, tutup form, perbarui tampilan asal |
| Gagal/konflik/status belum pasti | Pertahankan input; lihat §6.4 |

Tidak ada dialog tambahan untuk transaksi normal yang valid. Backend memvalidasi ulang sebelum commit. Jangan menghitung atau menampilkan transaksi belum tersimpan sebagai bagian saldo sah. Target pencatatan biasa 15–30 detik adalah sasaran usability, bukan hasil pengukuran.

Trace: REQ-01–06, REQ-08, REQ-11, INV-01/02/03/05/11/14; UX-F01/03/04/05/07.

## 6. UX-04 — Smart Contextual Correction

### 6.1 Edit

Edit/Hapus tersedia dari menu aksi atau detail transaksi Histori. Edit membuka form UX-03 dalam mode `Edit Catatan Emas`, dengan record asli, tombol Simpan Perubahan, dan ID stabil. Jangan mengganti tanggal, nominal, tujuan atau identitas dengan default terkini. Perubahan catatan tambahan yang tidak berdampak pada perhitungan dapat disimpan langsung setelah validasi.

| Klasifikasi internal | Perilaku yang dilihat pengguna |
|---|---|
| Aman dan valid | Simpan langsung, notifikasi ringkas |
| Material dan valid | Ringkasan perubahan sebelum/sesudah pada indikator terdampak, satu konfirmasi |
| Tidak valid | Tolak, jelaskan penyebab, akses catatan terkait |

Jangan meminta pengguna memilih klasifikasi. Preview tidak menulis data. Konfirmasi dampak hanya memuat informasi relevan (misalnya perubahan modal aktif dan hasil penjualan), bukan seluruh Dashboard. Commit harus memvalidasi ulang versi record dan ledger terkait. Fisik mempertahankan alokasi historis yang valid; digital replay kronologis. Tidak ada cascade, silent reassignment, atau penghapusan otomatis. Koreksi tanggal/urutan hari yang sama tersedia secara kondisional; tidak ada jam/menit wajib. Koreksi alokasi historis harus sesuai kejadian aktual dan tetap valid. Detail kontrol pengurutan spesifik masih DESIGN PENDING.

### 6.2 Hapus

Soft Delete, bukan penghapusan fisik record. Validasi dahulu; jika valid, satu dialog `Hapus Catatan Emas?` berisi identitas transaksi, dampak yang relevan dan keterangan dapat dipulihkan jika valid. Tidak perlu dua dialog. Jika invalid, jangan menampilkan tindakan konfirmasi hapus yang dapat menerobos validasi. Hapus beli/saldo awal mengeluarkan berat/modal terkait; hapus jual mengembalikan keping lot asal atau menghitung ulang pool digital dan alokasi. Tindakan Hapus tidak berarti menjual emas di dunia nyata; hanya memperbaiki catatan salah/duplikat.

### 6.3 Pulihkan

Menu tambahan `Catatan Terhapus` pada Histori tersedia apabila ada record terhapus. Daftar ringkas menampilkan jenis, identitas, tanggal efektif, berat, nominal, tanggal penghapusan, dan tindakan Pulihkan. Pemulihan memakai tanggal/identitas catatan yang dipulihkan; validasi seluruh histori terkini sebelum konfirmasi dan commit. Jika valid, satu konfirmasi termasuk dampak material; jika invalid, tolak dengan catatan terkait. Tidak ada Hapus Permanen, hapus massal, atau rollback versi umum di MVP. Histori perubahan internal tidak sama dengan fungsi Pulihkan.

### 6.4 Konflik, recovery dan histori perubahan

| Kondisi | Pesan/aksi yang diharapkan |
|---|---|
| Record/ledger berubah dari perangkat lain | “Data telah berubah. Periksa data terbaru sebelum menyimpan kembali.” Muat ulang konteks, pertahankan draft sejauh aman, minta pemeriksaan ulang |
| Gagal diketahui belum commit | “Perubahan belum tersimpan.” Pertahankan input, izinkan retry aman |
| Hasil commit belum dapat dipastikan | “Status penyimpanan belum dapat dipastikan.” Periksa hasil operasi melalui backend sebelum retry; jangan menganggap gagal atau sukses tanpa bukti |
| Berhasil terkonfirmasi | Notifikasi singkat; perbarui semua tampilan terkait berdasarkan data sah |

Catat sebelum/sesudah, ID, timestamp, versi, jenis operasi dan alokasi yang berubah secara internal. Alasan koreksi tidak wajib. Riwayat perubahan hanya detail tambahan jika diperlukan; tidak ada tab Audit Log, persetujuan administratif atau transaksi pembalik wajib. Konsistensi penyimpanan, idempotency, concurrency control, recovery dan audit trail adalah persyaratan teknis yang belum terbukti.

**Contoh review:** beli 2 × 5 g Rp20 juta, jual 1 × 5 g Rp11,5 juta. Koreksi total beli menjadi Rp21 juta menghasilkan modal aktif Rp10,5 juta (sebelumnya Rp10 juta), untung penjualan Rp1 juta (sebelumnya Rp1,5 juta), berat tetap 5 g. Hapus pembelian yang menjadi dasar penjualan ditolak. Ini expected result, bukan hasil pengujian.

Trace: REQ-07.1–8, REQ-01.4, REQ-02.6, REQ-08.7, REQ-11.4–5, INV-09/10/11/14; UX04-01–14; UX-F03/04/05/07.

## 7. UX-05 — Embedded Optional Goals

### 7.1 Pengelolaan

Tujuan bukan jenis aset, akun, transaksi atau saldo tambahan. Pengguna yang tidak menggunakan tujuan tidak melihat field tujuan pada alur normal dan tidak melihat kartu tujuan pada Dashboard. Akses sekunder pengelolaan tersedia pada Emas Saya agar fitur dapat ditemukan pertama kali. Buat tujuan dengan nama wajib; target gram positif dan tanggal opsional. Tidak ada warna, ikon, kategori wajib atau target rupiah. Daftar pengelolaan memuat nama, berat aktif, target/progres jika ada, serta tindakan kontekstual. Belum Dialokasikan adalah kondisi bawaan, bukan goal yang dibuat/dihapus pengguna. Nama/target dapat diubah tanpa mengubah histori transaksi. Tujuan dengan histori diarsipkan; alokasi aktif harus diselesaikan dulu melalui pemindahan yang dikonfirmasi. Tujuan yang belum pernah digunakan dapat dihapus sesuai validasi. Tidak ada tab utama tambahan.

### 7.2 Ubah Tujuan

Dari detail kepemilikan pilih Ubah Tujuan. Tampilkan identitas aset, asal tujuan (otomatis jika konteks tunggal), jumlah keping fisik atau gram digital yang tersedia, dan tujuan baru termasuk Belum Dialokasikan. Validasi tidak melebihi alokasi asal dan tidak memecah keping. Jika lot fisik lebih dari satu, pemilihan deterministik dan pilihan eksplisit yang valid sesuai keputusan UX-05; algoritme default spesifik realokasi serta aturan tanggal efektif masih DESIGN PENDING (DB/API). Jangan menciptakan pool modal baru pada akun digital. Setelah simpan, berat total, modal, valuasi dan P&L tidak berubah hanya karena realokasi. Catat aktivitas bertanggal efektif dan asal kepemilikan secara internal, tidak di Histori utama.

### 7.3 Alokasi penjualan (UX-F07)

Prioritas BR-05/08: pilihan eksplisit valid → Belum Dialokasikan → pilihan tujuan bila ambigu → FIFO pada kelompok fisik yang eligible; digital MWA per akun/produk. Jika tidak menggunakan tujuan, jangan tampilkan field. Jika unallocated cukup, otomatis. Jika hanya satu pilihan valid atau seluruh alokasi pasti dikonsumsi, otomatis. Jika beberapa kemungkinan valid, minta tujuan sisa yang dijual; tampilkan saldo relevan dan jumlah yang perlu dialokasikan. Pilihan “Bagi ke beberapa tujuan” hanya jika diperlukan atau diinginkan, jumlah akhir wajib persis sama dengan berat/keping terjual. Jika lot dan tujuan eksplisit bertentangan, minta koreksi; tidak memilih diam-diam. Jangan salah menafsirkan penjualan seluruh saldo historis sebagai penghapusan seluruh alokasi saat ini; replay harus tetap sah.

Contoh: digital 10 g = 2 g unallocated + 5 g pensiun + 3 g pendidikan. Jual 4 g tanpa pilihan eksplisit: 2 g unallocated otomatis, pengguna menentukan sisa 2 g jika beberapa pilihan valid. Memilih pendidikan menghasilkan saldo pensiun 5 g, pendidikan 1 g, total 6 g. Modal tetap mengikuti MWA akun, bukan per tujuan.

### 7.4 Monitoring progres

Dashboard menampilkan ringkasan tujuan aktif hanya jika digunakan. Progres = berat aktif yang dialokasikan / target gram positif × 100%; tanpa target, tampilkan berat. Target tercapai/terlampaui bukan status permanen: penjualan atau realokasi dapat mengurangi progres. Progress bar maksimal panjang 100%, angka dapat lebih dari 100%. Tanggal target ditampilkan bila relevan; tidak ada countdown, rekomendasi pembelian berkala, proyeksi waktu, pengingat atau modul financial planning. Pengelolaan tetap di Emas Saya.

Trace: REQ-05.2–4, REQ-08.1–7, REQ-10.1/6, INV-07/08; UX05-01–16; UX-F07.

## 8. Detail valuasi — penyempurnaan UX-02/06, UX-F02

Akses `Ubah Referensi` hanya pada detail kepemilikan. Dialog `Referensi Harga` memuat identitas produk/akun, referensi sekarang, harga buyback dengan satuan dan tanggal sumber, serta pilihan referensi kompatibel jika tersedia. `Tetapkan harga manual` membuka nominal positif dan tanggal harga yang tidak di masa depan, dengan satuan otomatis (fisik per keping sesuai gramasi, digital per gram). Pengguna menentukan harga manual sebagai referensi utama atau cadangan jika relevan; pilihan ini berbeda dari mode harga transaksi yang dilarang BR-06. Jika belum ada referensi otomatis yang valid, UI tidak menampilkan kandidat yang tidak terbukti kompatibel seolah-olah sudah benar.

Ikuti REQ-09.1–7: default otomatis yang kompatibel, tetap pada referensi yang ditetapkan; harga tepat atau tarif per gram yang terbukti berlaku, harga valid terakhir sumber tersebut, fallback manual yang telah disetujui, lalu unknown. Manual utama mengalahkan otomatis. Tidak ada silent switching provider. Tanggal cache mempertahankan tanggal sumber asli. Ambang stale >7 hari hanya kandidat DESIGN PENDING. Harga manual dipakai ulang hanya pada identitas/referensi yang benar-benar sesuai. Simpan pengaturan memperbarui valuasi dan potensi P&L, bukan nominal aktual transaksi, modal, realized P&L atau saldo. Manual produk tidak otomatis berarti manual valuasi.

Mapping merek/provider, varian, gramasi, satuan dan kompatibilitas tarif harus dikualifikasi sebelum integrasi; daftar kandidat CATAT-BASE-001 bukan mapping final. Gangguan harga tidak menghalangi pencatatan aktual. Pengaturan tidak tersedia di Dashboard/form transaksi. Info Harga tetap untuk data pasar publik.

## 9. UX-06 — Selective Portfolio Dashboard

### 9.1 Hierarki dan komponen

Dashboard adalah halaman awal. Header memiliki satu shortcut `Tambah Catatan` yang membuka form UX-03. Total Kepemilikan Emas menjadi indikator dominan dengan rincian fisik/digital. Empat KPI tetap ditampilkan. Satu grafik komposisi kondisional, ringkasan tujuan kondisional. Tidak ada daftar Emas Saya, detail lot, referensi harga tersendiri, panel kelengkapan/diagnostik, simulasi kondisi, pengaturan grafik atau kartu total keuntungan gabungan. Grafik modal vs nilai pasar dihapus pada To-Be. Tidak ada histori pertumbuhan portofolio atau return lanjutan di MVP.

| KPI | Semantik dan penyajian |
|---|---|
| Total Kepemilikan Emas | Saldo aktif gram, fisik + digital; tidak memasukkan emas terjual atau menghitung tujuan lagi |
| Estimasi Nilai Emas | Buyback yang kompatibel; bukan jaminan dana bersih yang diterima jika dijual |
| Total Modal Aktif | Modal emas yang belum terjual; bukan total seluruh pembelian |
| Potensi Untung/Rugi | Valuasi dikurangi modal pada himpunan yang sama; persentase hanya jika lengkap dan denominator positif |
| Untung/Rugi Penjualan | Penerimaan bersih aktual dikurangi modal terjual; termasuk histori penjualan sah |

KPI dipasangkan dengan status data yang relevan (lihat §11). Basis perhitungan sepenuhnya mengikuti CATAT-BASE-001 §6, bukan kalkulasi ulang independen di tiap halaman. Persentase parsial tidak tampil sesuai UX-06. Tidak membagi realized + unrealized dengan modal aktif untuk mengklaim return keseluruhan.

### 9.2 Grafik selektif

Komposisi berat aktif, bukan rupiah: fisik menurut merek, digital menurut platform (jaga pembeda fisik/digital jika nama sama). Identitas Manual sebenarnya ditampilkan. Jika kelompok aktif nol atau satu, sembunyikan grafik. Jika lebih dari satu, tampilkan satu grafik komposisi dengan legenda berat dan proporsi; tidak bergantung pada kelengkapan harga. Tidak ada pemilih basis/filter periode/jenis chart. Jangan menggambar nilai persentase yang tidak bisa direkonsiliasi dengan berat; rounding visual tidak mengubah saldo. Grafik komposisi tujuan terpisah dan grafik fisik/digital yang mengulang rincian berat tidak dikembangkan.

### 9.3 Pembaruan dan responsive

Perubahan ledger sah memperbarui saldo, modal, valuasi, hasil penjualan dan tujuan terkait. Refresh pasar hanya memperbarui estimasi nilai dan potensi P&L. Realokasi memperbarui tujuan tanpa mengubah total. Semua komponen menggunakan versi ledger yang konsisten. Desktop: empat KPI sejajar bila ruang cukup; mobile: dua atau satu kolom sesuai keterbacaan nominal. Grafik/legenda menyesuaikan ruang, daftar tujuan vertikal. Tidak memaksa ukuran teks kecil atau memotong nominal.

Trace: REQ-09, REQ-10.1–7, REQ-11, INV-05/06/12/15; UX06-01–16; UX-F04/05/09.

## 10. UX-07 — Contextual Zakat Estimator

### 10.1 Tampilan dan semantik

Tab Zakat membaca saldo dasar yang sama dengan Dashboard/Emas Saya, tanpa menginput ulang berat, harga, atau menekan Hitung. Pertahankan dua bagian utama: kepemilikan/status nisab, dan hasil estimasi kondisional jika relevan. Referensi baseline dari REQ-12.2: nisab 85 g, haul satu tahun Hijriah, kadar 2,5%, konversi rupiah dengan buyback ANTAM (rujukan BAZNAS RI). Parameter ini adalah baseline kebutuhan yang harus divalidasi sebelum implementasi, bukan fatwa baru. Gunakan https://baznas.go.id/zakatemas dan https://baznas.go.id/kalkulatorzakat sebagai referensi awal sesuai CATAT-BASE-001. Tidak dilakukan verifikasi domain ulang dalam konsolidasi ini.

| Kondisi | Tampilan utama |
|---|---|
| Saldo aktif benar-benar nol | Belum ada kepemilikan aktif; bukan pernyataan kewajiban historis lunas |
| Saldo tercatat di bawah 85 g | Belum mencapai nisab saldo tercatat; tanpa kartu estimasi/harga/haul tambahan |
| Saldo tercatat ≥85 g; syarat belum pasti | “Estimasi Zakat jika Syarat Terpenuhi”; jelaskan asumsi bahwa berat yang dihitung memenuhi syarat kepemilikan dan haul |
| Berat eligible diketahui dan memenuhi persyaratan | Gunakan berat eligible, bukan otomatis seluruh saldo; perhitungan sesuai ketentuan yang tervalidasi |
| Harga acuan tersedia | Estimasi gram dan rupiah, kadar, harga/g, tanggal asli, acuan |
| Harga lama | Gunakan hanya menurut kebijakan acuan, beri tanggal/status, bukan harga terkini |
| Harga acuan tidak tersedia | Estimasi gram jika dasar berat sah/bersyarat jelas; rupiah —, bukan Rp0 |
| Haul/eligibility belum dapat dipastikan | Tidak menyatakan “Wajib Zakat”; konfirmasi pengguna hanya jika relevan, bukan verifikasi independen |
| Ledger belum tersedia | Loading/error, tidak mengklaim saldo nol atau status nisab |

Total tercatat dan berat eligible berbeda konsep. Nisab saldo tercatat memakai presisi penuh; 84,999999 g tidak dianggap 85 g. Zakat hanya untuk emas tercatat dalam lingkup aplikasi, tidak menyimpulkan seluruh zakat mal pengguna maupun kewajiban periode sebelumnya. Metode haul untuk akumulasi bertahap/saldo turun di bawah nisab, eligibility digital, dan cara menangani sebagian berat eligible masih memerlukan validasi domain (GAP-06). Selama belum terbukti, tampilkan estimasi kondisional atas asumsi yang jelas, bukan hasil definitif. Detail mekanisme konfirmasi pengguna bukan persyaratan input wajib; tetap DESIGN PENDING sejauh aturan domain belum diselesaikan. Tidak menganggap tanggal pencatatan saldo awal sebagai tanggal perolehan asli.

### 10.2 Perhitungan dan batas fitur

Jika 100 g memenuhi persyaratan, estimasi 2,5 g; dengan harga acuan ilustratif Rp2.300.000/g, Rp5.750.000. Harga acuan zakat berbeda dari nilai buyback semua produk pada Dashboard. Tidak ada substitusi sembarang provider, modal perolehan bukan dasar zakat. Realokasi tujuan tidak menambah berat, koreksi ledger memperbarui saldo dasar. Hasil tidak membentuk transaksi/pembayaran dan tidak mengurangi saldo. Tidak ada progress bar nisab, ajakan mencapai nisab sebagai target investasi, daftar aset, konfigurasi nisab/kadar, grafik, kalender haul, reminder, histori pembayaran atau pembayaran zakat; zakat jenis lain di luar scope.

Trace: REQ-12.1–7, REQ-11.1–2, INV-12/13; UX07-01–16; UX-F04/10; GATE-ZAKAT.

## 11. UX-08 — Cross-tab interaction dan state contract

### 11.1 Definisi nilai dan penanganan otomatis (UX-F04)

| State | Penyajian | Aksi pengguna |
|---|---|---|
| Complete | Nominal dan berat normal | Tidak ada tambahan |
| Partial | “Subtotal · Belum lengkap” pada KPI terdampak | Buka detail aset/catatan jika diperlukan |
| Unknown cost | “— · Modal belum diketahui” | Koreksi modal asal bila diketahui |
| Missing quote | “— · Belum ada harga” | Referensi Harga pada detail jika perlu |
| Stale quote | Nilai + tanggal/status harga lama | Tidak perlu konfigurasi pada Dashboard |
| Zero yang sah | Rp0 / 0 g sesuai konteks | Tidak dianggap missing |
| Loading | Indikator memuat, jangan menampilkan nol palsu | Tunggu respons |
| Load error | “Data belum tersedia” atau snapshot sah terakhir dengan keterangan waktu | Retry sesuai konteks |
| Saving | Cegah submit ganda, pertahankan input | Tidak menganggap commit berhasil |
| Conflict/uncertain commit | Penjelasan praktis dan pemeriksaan data terbaru | Periksa ulang, retry aman |
| Empty/filter no result | Pesan sesuai penyebab | Tambah atau reset filter sesuai konteks |

Kelengkapan dievaluasi di level lot fisik dan pool digital sesuai §6 CATAT-BASE-001. Jumlahkan modal dari unit dengan modal diketahui; nilai dari unit dengan harga valid; potensi P&L hanya irisan keduanya. Jika tidak ada pasangan tetapi ada aset, tampilkan —. Jika tidak ada aset aktif, berat/modal/nilai/potensi nol dan persentase tidak berlaku. Jika tidak ada penjualan, realized Rp0; jika semua penjualan unknown, realized —. Bila hanya sebagian penjualan dapat dihitung, beri label subtotal. Penjualan lintas lot dengan modal sebagian unknown tidak menghasilkan keuntungan parsial tanpa pembagian penerimaan yang sah; sementara GAP-08 terbuka, tampilkan P&L transaksi tersebut belum dapat dihitung. Pool digital yang bercampur modal unknown tidak boleh dipecah menjadi basis rata-rata lengkap palsu.

**Fixture parsial:** ANTAM modal Rp20 jt, nilai Rp23 jt; UBS modal unknown, nilai Rp11 jt; Pegadaian modal Rp10 jt, nilai Rp11,5 jt. Total nilai Rp45,5 jt lengkap; subtotal modal Rp30 jt; potensi subtotal Rp4,5 jt (bukan Rp15,5 jt); persentase parsial disembunyikan. Tidak perlu panel kelengkapan.

### 11.2 Bahasa, format, dan aksesibilitas

| Konsep | Standar UI |
|---|---|
| Unrealized P&L | Potensi Untung/Rugi |
| Realized P&L | Untung/Rugi Penjualan |
| Cost basis / lot | Modal / Kelompok Pembelian |
| Reallocation | Ubah Tujuan |
| Soft Delete / Restore | Hapus / Pulihkan |
| Provider | Penyedia / tempat transaksi (bedakan dari merek) |
| Amount | Rp12.500.000; nominal aktual utuh |
| Weight | 5 g; 0,012345 g; tidak sembunyikan saldo kecil nonzero |
| Date | 11 Des 2026; tanggal bisnis WITA; tanggal harga asli |
| Percent | 17,19%; hanya jika bermakna |
| Profit/loss/zero | Hijau +, merah −, nol netral; tanda dan teks tidak bergantung warna |

Pertahankan dark theme dan amber/gold R06, hierarki visual, satu tindakan dominan per konteks, tindakan destruktif berbeda jelas. Tidak tampilkan istilah FIFO, MWA, UUID, replay, microgram, record version, Apps Script atau audit log pada alur biasa. Terima koma atau titik sebagai desimal berat jika tidak ambigu. Maksimum enam desimal baseline; jangan bulatkan input berlebih diam-diam. Jumlah keping integer positif. Tanggal efektif, tanggal perolehan asli, timestamp dan tanggal harga berbeda makna. Pengujian kontras, focus state, keyboard, touch target, teks besar, overflow, breakpoint, dan discoverability navigasi masih NOT RUN; tidak ada klaim aksesibilitas teruji.

### 11.3 Sepuluh temuan audit UX-08 dan disposisi

| ID | Severity | Penegasan disetujui | Lokasi |
|---|---|---|---|
| UX-F01 | High | Identitas produk/provider/referensi terpisah; default tidak menciptakan fakta transaksi | §4–5, §8 |
| UX-F02 | High | Dialog Referensi Harga; manual utama/cadangan, satuan dan tanggal sesuai | §8 |
| UX-F03 | High | Kandidat penjualan dan Jual semua mengikuti tanggal/urutan efektif, validasi histori | §5–6 |
| UX-F04 | High | State parsial, unknown, stale, loading dan zero berbeda; P&L mixed unknown tidak direkayasa | §11.1 |
| UX-F05 | Medium | Kembali ke konteks asal setelah commit; filter relevan dipertahankan | §3.2 |
| UX-F06 | Medium | Standar istilah Indonesia dan format konsisten | §11.2 |
| UX-F07 | Medium | Alokasi penjualan kondisional; konflik pilihan lot/tujuan tidak ditebak | §7.3 |
| UX-F08 | Medium | Kelola akun digital secara kontekstual; jangan arsipkan saldo aktif | §4.3 |
| UX-F09 | Medium | Empty state benar; demo bukan portofolio; uji mobile | §3–4, §9 |
| UX-F10 | Medium | Label estimasi kondisional dominan; konfirmasi bukan verifikasi independen | §10 |

Status: seluruh rekomendasi disetujui pada tingkat desain. Pembuktian teknis, usability, dan domain masih terbuka. Nol Critical pada temuan UX tidak menutup dua risiko Critical backend CATAT-AUD-003.

## 12. Scope guard dan traceability

| Disposisi | Cakupan |
|---|---|
| Retain | Enam tab, dark/gold R06, Info Harga, Katalog, Kalkulator, KPI inti |
| Refine | Urutan tab, tampilan Histori, form, status harga, Zakat, navigasi mobile |
| Include wajib | Emas Saya, Manual, Saldo Awal, form aktual, valuasi, edit/hapus, Zakat terintegrasi, autentikasi dan sinkronisasi |
| Include kondisional | Tujuan, pilihan lot, detail referensi, pemulihan, pemilihan/pengelolaan akun dan grafik komposisi; satu shortcut Dashboard |
| Remove dari To-Be | Input harga/gram transaksi, tujuan tetap wajib/default palsu, grafik modal vs nilai, progress bar nisab, kesimpulan wajib zakat hanya dari berat |
| Excluded | Panel diagnostik/kelengkapan/simulasi kondisi, tab Audit Log/tujuan/akun, wizard, rincian biaya ledger, pengaturan presisi, sync manual Spreadsheet, penghapusan permanen/massal |
| Deferred | Multi-item, OCR, histori nilai portofolio, XIRR/TWR, rollback versi, perencanaan finansial, administrasi/pengingat zakat |
| Out of scope | Transfer, konversi, hadiah/adjustment, zakat-in-kind sebagai jenis transaksi, multi-user/RBAC, zakat jenis lain |

Yang kondisional adalah kemunculan field/aksi berdasarkan kebutuhan, bukan integritas fungsi inti. Tidak ada perubahan scope MVP selain penegasan desain yang disetujui.

| Business rule | Bagian spesifikasi | Fokus |
|---|---|---|
| BR-01 | §4–6, §7 | Keping, lot dan alokasi sah |
| BR-02 | §4–7 | Akun digital dan modal rata-rata |
| BR-03 | §5–6, §11 | Saldo awal dan modal unknown |
| BR-04 | §3–5 | Pembelian, identitas, quick entry |
| BR-05 | §5–7 | Penjualan efektif, tujuan dan lot |
| BR-06 | §3, §5 | Total Amount Only; simulasi terpisah |
| BR-07 | §6, §11 | Edit/hapus/pulihkan, dampak dan konflik |
| BR-08 | §7 | Tujuan dan realokasi |
| BR-09 | §8–9, §11 | Referensi valuasi dan fallback |
| BR-10 | §4, §9, §11 | KPI dan penyajian parsial |
| BR-11 | §5–6, §10–11 | Presisi, tanggal dan urutan |
| BR-12 | §10 | Zakat estimasi kondisional |

Semua 12 BR tercakup pada rancangan; status bukan PASS eksekusi. Seluruh 15 invariants CATAT-BASE-001 tetap berlaku. Untuk desain data, gunakan requirement asli sebagai otoritas; tidak membuat satu sheet per tab hanya karena struktur navigasi memiliki enam tab.

## 13. Verification matrix — NOT RUN

Kriteria di bawah mengonsolidasikan acceptance scenarios UX-01–07 dan review UX-08. ID baru UXV tidak menghapus 58 AC baseline bisnis; uji keduanya melalui fixture yang konsisten. Semua status NOT RUN sampai bukti actual vs expected tersedia. Contoh arithmetic walkthrough manual tidak sama dengan automated test atau usability testing.

| ID | Skenario | Expected result | Trace |
|---|---|---|---|
| UXV-01 | Buka aplikasi | Dashboard awal; enam tab urutan final | UX-01 |
| UXV-02 | Navigasi HP/PC | Semua tab ditemukan, kontrol penting terbaca dan terjangkau | UX-01/08 |
| UXV-03 | Pindah Emas Saya/Histori | Kepemilikan aktif berbeda dari histori | UX-02 |
| UXV-04 | Beberapa lot produk/gramasi sama | Agregat fisik tepat; detail lot tersedia | UX-02/BR-01 |
| UXV-05 | Gramasi/varian berbeda | Tidak tercampur | BR-01 |
| UXV-06 | Akun digital berbeda | Saldo, MWA, identitas terpisah | BR-02/CTX-05 |
| UXV-07 | Seluruh aset terjual | Hilang dari Emas Saya, histori dan P&L tetap | UX-02/06 |
| UXV-08 | Filter histori | Hanya mengubah tampilan; saldo tetap | UX-02 |
| UXV-09 | Histori mobile | Informasi utama tidak perlu scroll horizontal | UX-02 |
| UXV-10 | Beli fisik dari aset tersimpan | Gramasi digunakan kembali; nominal aktual tunggal | UX-03 |
| UXV-11 | Beli digital | Tidak ada keping; akun tepat | UX-03 |
| UXV-12 | Manual produk baru dan pembelian ulang | Identitas sebenarnya tersimpan dan dapat dipilih kembali | UX-03/F01 |
| UXV-13 | Catat Pembelian dari Katalog | Form sama, identitas terisi; nominal aktual dikonfirmasi | UX-03 |
| UXV-14 | Tambah dari Dashboard | Form sama, kembali ke Dashboard setelah commit | UX-06/F05 |
| UXV-15 | Saldo awal tanpa modal/tanggal asli | Saldo sah, modal unknown, tidak ada arus kas baru | BR-03 |
| UXV-16 | Nota multi-item tanpa rincian | Tidak mengalokasikan modal arbitrer | GAP-07 |
| UXV-17 | Jual fisik normal | Keping utuh; alokasi otomatis valid; modal dan sisa relevan | BR-05 |
| UXV-18 | Jual semua digital | Berat presisi penuh sesuai tanggal/urutan | F03 |
| UXV-19 | Penjualan historis | Kandidat dan saldo pada tanggal efektif; kejadian berikut divalidasi | F03 |
| UXV-20 | Pilihan lot/tujuan bertentangan | Minta perbaikan eksplisit | F07 |
| UXV-21 | Jual melebihi saldo atau presisi | Ditolak dengan pesan praktis | BR-05/11 |
| UXV-22 | Harga pasar tidak tersedia saat transaksi | Nominal aktual tetap dapat dicatat | BR-09 |
| UXV-23 | Edit catatan tambahan | Tidak ada konfirmasi dampak berlebihan | UX-04 |
| UXV-24 | Koreksi modal lot terjual sebagian | Ringkasan dampak, alokasi sah dipertahankan | BR-07 |
| UXV-25 | Hapus pembelian yang mendasari penjualan | Ditolak, catatan terkait tersedia | BR-07 |
| UXV-26 | Hapus penjualan valid | Satu konfirmasi; saldo, modal, tujuan direkonsiliasi | BR-07 |
| UXV-27 | Pulihkan valid/invalid | Valid kembali aktif; invalid ditolak | UX-04 |
| UXV-28 | Koreksi tanggal/urutan/realokasi | Histori tetap valid; tidak silent reassignment | BR-07/08/11 |
| UXV-29 | Pengguna tanpa tujuan | Tidak ada field/kartu tujuan yang mengganggu; akses sekunder tersedia | UX-05 |
| UXV-30 | Buat tujuan tanpa target | Hanya nama wajib, berat tampil | UX-05 |
| UXV-31 | Realokasi fisik/digital | Saldo, modal, P&L tidak berubah; bukan transaksi Histori | BR-08 |
| UXV-32 | Realokasi pecahan keping/melebihi saldo | Ditolak | BR-08 |
| UXV-33 | Jual dengan unallocated cukup | Tidak meminta tujuan | F07 |
| UXV-34 | Jual ambigu/lintas tujuan | Pilihan hanya bila perlu; alokasi tepat | F07 |
| UXV-35 | Seluruh alokasi pasti dikonsumsi | Tidak meminta pilihan tambahan | F07 |
| UXV-36 | Progres 125% lalu penjualan | Persentase aktual; progres berkurang; bar tidak overflow | UX-05 |
| UXV-37 | Arsip tujuan/akun dengan saldo | Saldo harus diselesaikan; histori tidak hilang | BR-08/F08 |
| UXV-38 | Referensi otomatis/manual | Satuan dan tanggal benar; fallback sesuai persetujuan | F02/BR-09 |
| UXV-39 | Sumber tidak kompatibel atau stale | Tidak silent switch; tanggal asli/status relevan | BR-09 |
| UXV-40 | Dashboard lengkap | Total gram + empat KPI benar | UX-06 |
| UXV-41 | Satu kelompok vs beberapa kelompok | Grafik komposisi tersembunyi/tampil sesuai kondisi | UX-06 |
| UXV-42 | Data parsial | Subtotal jelas, persentase parsial tidak tampil | F04 |
| UXV-43 | Semua modal/harga unknown | —, bukan nol | F04 |
| UXV-44 | Penjualan mixed unknown | Tidak mengarang profit parsial | GAP-08 |
| UXV-45 | Refresh pasar | Modal dan realized tidak berubah | BR-09/10 |
| UXV-46 | Zakat 25 / 84,999999 / 85 g | Status saldo tercatat sesuai berat eksak | UX-07 |
| UXV-47 | Zakat 100 g eligible | Estimasi 2,5 g; rupiah sesuai acuan | BR-12 |
| UXV-48 | Haul/eligibility unknown | Label kondisional dominan; bukan penetapan wajib | F10 |
| UXV-49 | Harga acuan zakat tidak tersedia | Gram kondisional tetap jika dasar sah; rupiah — | UX-07 |
| UXV-50 | Hitung zakat/simulasi kalkulator | Tidak mengubah ledger | BR-06/12 |
| UXV-51 | Loading/error/empty | Tidak tampil saldo nol palsu atau demo | F04/F09 |
| UXV-52 | Gagal simpan | Input tetap tersedia, tidak ada sukses palsu | UX-03/04 |
| UXV-53 | Retry atau konflik dua perangkat | Tidak duplikasi/oversell/overwrite diam-diam | GATE-CONSISTENCY |
| UXV-54 | Commit sukses dari setiap entry point | Kembali konteks asal, data konsisten | F05 |
| UXV-55 | Baca/tulis privat tanpa izin | Ditolak, tidak bocor | GATE-AUTH |
| UXV-56 | Input koma/titik; saldo enam desimal | Tidak kehilangan presisi, tanggal WITA benar | BR-11 |
| UXV-57 | Rupiah panjang dan keyboard/touch | Terbaca, fokus/aksi dapat digunakan tanpa kontrol terpotong | UX-08 |
| UXV-58 | Pengguna baru membaca label KPI dan zakat | Memahami modal aktif vs realized, subtotal vs total, estimasi vs kewajiban | UXP-01 |
| UXV-59 | Pencatatan normal berulang | Ukur waktu dan langkah; target 15–30 detik, satu nominal, tanpa wizard | UXP-02/03 |
| UXV-60 | Review seluruh tampilan | Tidak ada fitur excluded/duplikasi; enam tab | UXP-06/07 |

### 13.1 Reference fixture lintas tab (manual expected)

Gunakan fixture CATAT-BASE-001 §11.1: saldo awal ANTAM 2 × 5 g Rp18 jt; beli ANTAM 1 × 5 g Rp11 jt; beli Pegadaian 3 g Rp6 jt; beli 2 g Rp4,5 jt; jual ANTAM 1 × 5 g Rp11,5 jt; jual Pegadaian 2 g Rp4,6 jt. Tanpa tujuan yang membatasi FIFO, tarif ilustratif yang diasumsikan kompatibel Rp2,3 jt/g fisik dan Rp2,25 jt/g digital.

| Output | Expected |
|---|---:|
| Emas Saya ANTAM | 2 keping, 10 g, modal Rp20 jt, nilai Rp23 jt |
| Emas Saya Pegadaian | 3 g, modal Rp6,3 jt, nilai Rp6,75 jt |
| Dashboard total | 13 g (10 g fisik, 3 g digital) |
| Dashboard modal aktif | Rp26.300.000 |
| Dashboard estimasi nilai | Rp29.750.000 |
| Dashboard potensi untung | Rp3.450.000 (13,12%) |
| Dashboard realized P&L | Rp2.900.000 |
| Grafik komposisi | 10/13 dan 3/13 berat aktif |
| Histori | Enam catatan aktif dengan jenis dan nominal asli |
| Zakat | Saldo dasar 13 g, di bawah nisab saldo tercatat |

Catatan: contoh ini adalah rekonsiliasi aritmetika manual historis pada UX-08; belum diuji pada software. Harga tidak mewakili pasar aktual.

## 14. Open design register dan technical handoff

| Gap baseline | Status / hal yang diperlukan | Penanggung jawab tahap |
|---|---|---|
| GAP-01 | Hosting, autentikasi pemilik, otorisasi, CORS dan deployment belum final | API-001 / GATE-AUTH |
| GAP-02 | Skema data, commit konsisten, retry, recovery, backup dan konflik | DB/API / GATE-CONSISTENCY |
| GAP-03 | Identitas produk, unit, mapping buyback, stale threshold dan fallback teruji | Adapter qualification / DB/API |
| GAP-04 | Presisi platform, aritmetika, rounding, tie-break, urutan realokasi, tanggal efektif | DB/API / GATE-NUMERIC |
| GAP-05 | Inventarisasi LocalStorage/demo, duplikasi saldo awal, nominal ambigu, backup/rollback | DB/INT / GATE-MIGRATION |
| GAP-06 | Haul, berat eligible, digital, metode acuan; estimasi kondisional saja bila belum terverifikasi | Domain validation / GATE-ZAKAT |
| GAP-07 | Shortcut, grafik, koreksi/alokasi dan multi-item telah memperoleh arah final; detail kontrol urutan, akun kosong dan breakpoint masih perlu desain/pengujian | UX/DB/API/UAT |
| GAP-08 | Penjualan mixed unknown dan pembagian penerimaan sah | DB/API, GATE-NUMERIC |
| GAP-09 | Usability dan performa nyata, responsive/accessibility | Prototype/UAT |

Penajaman dokumen ini (bukan persetujuan fitur baru): akses akun kosong melalui konteks pemilih akun agar aturan pengelolaan tetap dapat dilakukan; label sisa penjualan historis harus jelas terhadap tanggal efektif; pemisahan konteks fisik/digital pada nama komposisi yang sama; perincian state commit yang belum pasti. Detail kontrol/teks persis dan implementasi tetap menunggu desain teknis dan pengujian. Ketentuan ini diturunkan dari keputusan UX-F03/F04/F08 dan baseline, bukan perubahan scope. Tidak mengklaim GAP-07 tertutup sepenuhnya.

### 14.1 Input desain database berikutnya

DB-001 harus menurunkan model dari kejadian dan relasi domain, bukan dari tab. Pertimbangkan transaksi dengan ID/tanggal/urutan stabil, identitas produk dan provider, lot fisik, akun digital, alokasi penjualan, tujuan/realokasi, referensi harga, histori perubahan, pengaturan dan metadata consistency. Ini adalah daftar kebutuhan informasi, bukan nama sheet/skema final. Saldo, modal, KPI dan progres adalah hasil turunan dari sumber yang sah; strategi materialisasi/cache jika ada harus direkonsiliasi. Tidak perlu penyimpanan saldo zakat terpisah. Jaga pemisahan data publik Momen Emas dan ledger privat. Validasi angka, transaksi logis, dependensi, retry, keamanan, migrasi dan kapasitas Sheets/GAS sebelum integrasi. Tidak mengasumsikan ACID atau bahwa lock saja cukup.

### 14.2 Stage gates dan disposisi

| Work package | Status |
|---|---|
| CATAT-AUD-001/CTX-001/AUD-002/UXP-001/BR-001/AUD-003 | Completed / Finalized historis |
| CATAT-BASE-001 | Produced v1.0.0, baseline kebutuhan |
| CATAT-UX-001 (UX-01–08) | 8/8 confirmed, review konseptual finalized |
| CATAT-UX-SPEC-001 | Produced v1.0.0, siap review artefak |
| CATAT-DB-001 | Next recommended design stage, belum dikerjakan |
| CATAT-API-001 | Pending |
| CATAT-INT-001 | Pending, gated |
| CATAT-UAT-001 | Pending |

Definition of Done desain konseptual: IA, tanggung jawab tab, alur transaksi, koreksi, tujuan, Dashboard, Zakat, review lintas tab, sepuluh penyempurnaan dan kriteria acceptance disetujui/dikonsolidasikan. Desain detail/implementasi dan pengujian belum selesai. Disposisi audit UX-08 PASS WITH REFINEMENTS; refinements disetujui. Enam prinsip lulus review konseptual; Integrity dan Automatic State Handling conditional sampai pembuktian. Readiness DB design: ready with conditions; implementasi: NOT READY. GATE-AUTH, GATE-CONSISTENCY, GATE-NUMERIC, GATE-MIGRATION, GATE-VALUATION, GATE-ZAKAT, GATE-UAT tetap berlaku sebagaimana §12.2 CATAT-BASE-001. Jangan mempromosikan hasil UX menjadi izin deployment atau bukti perbaikan 14 bug awal.

## 15. Change log dan provenance

| Versi | Tanggal | Isi |
|---|---|---|
| 1.0.0 | 2026-12-11 | Konsolidasi UX-01–08, sepuluh UX-F, matriks state, traceability, verification matrix dan handoff DB |

Sumber: CATAT-BASE-001 v1.0.0 (file dibaca kembali), seluruh pembahasan dan konfirmasi pengguna UX-01 sampai UX-08 dalam sesi perencanaan, termasuk audit inspeksi R06 terdahulu. Baseline R06 dipertahankan; tidak dilakukan inspeksi ulang source secara menyeluruh, verifikasi harga live atau domain zakat dalam penyusunan dokumen ini. Tidak ada browser/usability test, automated test, perubahan R06, perubahan CATAT-BASE-001, Google Spreadsheet, Apps Script, repository, konfigurasi atau data pengguna. Tidak ada kode implementasi. Dokumen ini tidak menyimpan data portofolio nyata; seluruh angka fixture ilustratif.

**Next recommended planning scope:** CATAT-DB-001 — Database Design; mulai hanya setelah pengguna mengotorisasi tahap berikutnya. Gunakan CATAT-BASE-001 dan CATAT-UX-SPEC-001 bersama-sama; pertahankan scope dan stage gates.
