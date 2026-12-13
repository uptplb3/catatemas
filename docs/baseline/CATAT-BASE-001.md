# CATAT-BASE-001 — Consolidated Requirements Baseline

| Atribut | Nilai |
|---|---|
| Produk | CatatEmasku.id |
| Document ID | CATAT-BASE-001 |
| Versi | 1.0.0 |
| Tanggal | 11 Desember 2026 (WITA) |
| Status | Baseline kebutuhan dikonsolidasikan berdasarkan persetujuan CATAT-AUD-003; siap menjadi acuan desain |
| Baseline aplikasi | `CatatEmasku_MomenEmas_R06.html` |
| Fase | Requirements consolidation / pre-implementation |
| Tahap berikutnya | CATAT-UX-001 — UI/UX Design |

## 0. Cara menggunakan dokumen

Dokumen ini merupakan acuan kebutuhan produk untuk AI dan developer yang mengerjakan CatatEmasku. Gunakan bersama bukti source code dan spesifikasi teknis yang nanti disetujui. Dokumen ini mengonsolidasikan keputusan yang terdapat dalam sesi perencanaan, termasuk CATAT-AUD-001/002/003, CATAT-CTX-001, CATAT-UXP-001 dan CATAT-BR-001 (BR-01 s.d. BR-12). Ini bukan hasil inspeksi ulang file R06, pengujian backend, atau verifikasi ulang sumber harga/regulasi.

### 0.1 Status ketentuan

- **BASELINE**: keputusan bisnis atau penegasan audit yang sudah disetujui pengguna.
- **DESIGN PENDING**: kebutuhan sudah jelas, tetapi detail UI, skema, API, algoritme, atau metode teknis masih harus divalidasi.
- **GATE**: prasyarat yang harus dibuktikan sebelum implementasi/deployment yang relevan.
- **DEFERRED / OUT OF SCOPE / EXCLUDED**: tidak dikembangkan pada MVP tanpa change request.

Kata *harus* menyatakan persyaratan baseline, bukan klaim bahwa fungsi telah tersedia. Nomor `REQ-*`, `AC-*`, `GAP-*` dan `CR-*` di dokumen ini adalah indeks konsolidasi baru, bukan nomor keputusan historis tambahan. Referensi `BR-xx` merujuk pada topik keputusan historis; dokumen ini merangkum substansinya, tidak mereproduksi seluruh teks BRxx-nn satu per satu.

### 0.2 Precedence dan perubahan

1. Persetujuan pengguna yang lebih baru dan spesifik mengalahkan usulan lama yang bertentangan.
2. BR-06 final mengalahkan rancangan form sebelumnya yang masih meminta basis harga, pajak atau biaya.
3. BR-10 revised mengalahkan rancangan Dashboard dengan daftar Emas Saya dan panel referensi/kelengkapan.
4. CATAT-AUD-003 yang telah disetujui memperjelas prioritas penjualan, dependensi realokasi, agregasi parsial, kompatibilitas harga dan scope MVP.
5. Ketentuan yang belum terbukti secara teknis atau domain tidak boleh dipromosikan menjadi fakta implementasi.
6. Jika muncul kebutuhan baru, dokumentasikan dampak ke aturan, UX, data dan acceptance criteria; dapatkan persetujuan sebelum mengubah baseline. Jangan menambahkan fitur untuk sekadar memenuhi kemampuan teknis.

## 1. Product charter

### 1.1 Tujuan

CatatEmasku adalah aplikasi pengelolaan investasi emas pribadi untuk mencatat kepemilikan fisik dan digital, memahami modal dan keuntungan, mengikuti harga pasar, memantau tujuan investasi jika digunakan, serta memperoleh estimasi zakat emas. Aplikasi harus dapat digunakan dari HP maupun komputer tanpa membuka Spreadsheet untuk transaksi normal.

Keberhasilan produk dinilai dari kemampuan pengguna memahami kepemilikannya dan mencatat transaksi secara cepat, sederhana, dan akurat. CatatEmasku bukan ERP, aplikasi akuntansi profesional, marketplace, atau layanan administrasi zakat.

### 1.2 Pengguna dan batas keamanan

Single-user, single-tenant, multi-device untuk pemilik portofolio. Tidak ada registrasi publik, multi-user, RBAC, atau penyimpanan kredensial akun platform emas. Autentikasi dan otorisasi data privat tetap wajib. Kredensial demo R06 tidak boleh menjadi kontrol keamanan produksi.

### 1.3 Business context register

| ID | Keputusan | Implikasi |
|---|---|---|
| CTX-01 | A — Personal Portfolio Management | Satu pemilik, sinkronisasi antarperangkat |
| CTX-02 | C — Flexible Physical & Digital Gold | Emas batangan dan saldo digital; bukan perhiasan/koin |
| CTX-02A | Manual tunggal | Menggantikan opsi manual Indogold, Aneka Logam, Treasury; identitas sebenarnya tetap dicatat |
| CTX-03 | B — Essential Portfolio Transaction | SALDO AWAL, BELI, JUAL |
| CTX-04 | D — Hybrid Ownership Model | Lot fisik berdasarkan produk/varian/gramasi; akun saldo digital |
| CTX-05 | B — Digital Account Tracking Only | Akun digital bernama, tanpa pelacakan lokasi fisik/kustodian |
| CTX-06 | C — Target-Based Investment Goal | Tujuan opsional; target berat dan tanggal opsional |
| CTX-07 | D — Hybrid Valuation Model | Referensi otomatis yang kompatibel dan harga manual |

### 1.4 Baseline pasar dan integrasi privat

Keputusan GOLD-003B: pertahankan data harga publik Momen Emas dari dataset `hafidznrg/gold-price-tracker` (JSON/CSV) dengan enam sumber `logammulia`, `pegadaian`, `galeri24`, `emasku` (upstream HRTA), `ubslifestyle`, `lotusarchi`. Nama sumber tidak sama dengan identitas merek/produk. Ketersediaan, skema, lisensi/atribusi, tanggal harga, dan mapping sumber perlu diverifikasi sebelum perubahan adapter.

R06 mempertahankan arah harga publik tanpa backend privat untuk data pasar, penyajian tanggal harga sebenarnya, rentang grafik yang telah direvisi, dan garis grafik yang menghubungkan gap secara visual tanpa menciptakan data sintetis. Tab Info Harga, Katalog dan Kalkulator dipertahankan sejauh mungkin. Jangan menghidupkan kembali endpoint lama atau panel diagnostik harga tanpa keputusan baru.

Target integrasi privat: Dashboard, Riwayat Transaksi dan data kepemilikan yang digunakan Zakat menggunakan ledger di Google Spreadsheet melalui Google Apps Script. HTML/CSS/JS existing adalah baseline frontend. Hosting final, mekanisme autentikasi, kontrak API dan skema sheet belum disepakati.

## 2. CATAT-UXP-001 — Mandatory Design Principles

| ID | Prinsip | Kriteria penerimaan |
|---|---|---|
| UXP-01 | Clarity | Istilah dan angka mudah dipahami; subtotal tidak diklaim total; tidak ada status ambigu |
| UXP-02 | Simplicity | Alur normal sederhana; tidak ada pemilihan mode harga dan input tidak diperlukan |
| UXP-03 | Efficiency | Gunakan kembali data yang diketahui; otomatisasi hitungan dan default yang aman |
| UXP-04 | Integrity | Saldo, nominal, harga, alokasi dan histori valid; penyederhanaan tidak mengorbankan akurasi |
| UXP-05 | Flexibility | Manual, pilihan lot, koreksi dan realokasi tersedia bila relevan |
| UXP-06 | Separation of Concerns | Setiap tab memiliki tanggung jawab jelas, tanpa duplikasi fitur yang tidak bermanfaat |
| UXP-07 | Feature Minimalism | Tambahkan fitur hanya jika manfaatnya sepadan dengan beban pengguna |
| UXP-08 | Automatic State Handling | Sistem mendeteksi kondisi saldo, harga, modal dan konflik secara otomatis |

**Policy:** sophisticated backend, simple frontend. Integritas adalah batas minimum, bukan alasan untuk memperbanyak kontrol UI. Pengguna hanya memasukkan informasi yang tidak dapat diketahui atau dihitung secara andal oleh sistem. Default dapat diperiksa, tidak boleh menyimpan asumsi sebagai kejadian aktual. Detail bersifat progressive disclosure dan conditional disclosure. Tidak perlu menampilkan jargon FIFO, MWA, UUID, replay, version control atau mikrogram pada alur normal.

Review setiap komponen: apa tujuan pengguna, apakah diperlukan, apakah sudah tersedia di tempat lain, apakah dapat dihitung otomatis, apakah tampil hanya pada kondisi relevan, dan apakah penyederhanaan tetap menjaga integritas. Target awal pencatatan biasa 15–30 detik hanya merupakan sasaran usability yang perlu diuji, bukan SLA atau hasil pengujian. Susunan visual akhir berada di CATAT-UX-001.

## 3. Information architecture dan scope

### 3.1 Enam tab existing

| Tab | Tanggung jawab | Tidak perlu diduplikasi |
|---|---|---|
| Dashboard | Total kepemilikan, empat KPI, grafik selektif, tujuan jika digunakan | Daftar Emas Saya, detail lot, konfigurasi harga, panel kelengkapan |
| Riwayat Transaksi | SALDO AWAL/BELI/JUAL; Emas Saya; detail kepemilikan, referensi valuasi, koreksi, realokasi | Grafik pasar lengkap atau kalkulator terpisah |
| Info Harga | Monitoring harga pasar dan histori | Ledger privat |
| Katalog | Referensi produk, merek, provider, varian, gramasi | Pencatatan ulang identitas produk |
| Kalkulator | Simulasi harga, biaya dan hasil investasi | Pencatatan transaksi aktual dengan rincian biaya |
| Zakat | Estimasi zakat dari kepemilikan tercatat | Daftar aset berulang, administrasi pembayaran |

Tidak ada menu utama baru untuk setiap kemampuan. Shortcut beli dari Katalog dan jual dari detail kepemilikan menggunakan form yang sama. Penempatan shortcut Dashboard dan grafik tambahan adalah DESIGN PENDING; manfaat harus dibuktikan.

### 3.2 Scope MVP

| Disposisi | Fitur |
|---|---|
| Must Have | Saldo awal, beli, jual; emas fisik/digital; Manual; Emas Saya; modal/untung-rugi; valuasi otomatis/manual; edit/hapus terkontrol; autentikasi dan sinkronisasi; kalkulator zakat terintegrasi |
| Included, kondisional | Tujuan investasi, pemilihan lot, pemulihan catatan, realokasi, detail referensi harga |
| Design Pending | Penempatan shortcut, grafik selektif, detail alur pemulihan, penyajian informasi parsial |
| Deferred | Transaksi multi-item, OCR nota, histori nilai portofolio, return lanjutan/XIRR/TWR, administrasi pembayaran zakat, pengingat haul |
| Out of Scope | Transfer antarplatform, konversi digital–fisik, hadiah, penyesuaian umum, pembayaran zakat dalam emas sebagai jenis transaksi, multi-user/RBAC, zakat jenis lain |
| Excluded | Mode input harga per gram/per keping, rincian biaya/pajak transaksi, otomatisasi pajak, panel diagnostik/kelengkapan di Dashboard |

Satu catatan transaksi mewakili satu produk/varian/gramasi fisik atau satu akun dan produk digital. Transaksi gabungan multi-item ditunda. Jika satu nota mempunyai satu nominal gabungan tanpa rincian per produk, sistem tidak boleh membagi modal berdasarkan berat tanpa dasar yang valid. Kebutuhan multi-item dievaluasi pada UX-03; perubahan memerlukan persetujuan. Ini adalah batas MVP, bukan pernyataan bahwa nota gabungan tidak pernah terjadi.

## 4. Domain model konseptual (bukan skema database)

| Konsep | Makna |
|---|---|
| Product identity | Identitas merek, jenis/varian, dan gramasi fisik; platform/produk digital yang relevan |
| Provider | Tempat pembelian atau penjualan; bukan identitas kepemilikan fisik |
| Acquisition lot | Satu kelompok perolehan fisik dari saldo awal atau pembelian, dengan kuantitas utuh dan biaya perolehan |
| Digital account | Identitas akun bernama per platform/produk; saldo dan cost pool tersendiri |
| Transaction ledger | Sumber kebenaran kejadian efektif SALDO AWAL, BELI, JUAL; transaksi aktif dan histori koreksi |
| Sale allocation | Hubungan penjualan dengan lot fisik atau saldo akun, beserta alokasi tujuan |
| Goal allocation | Pembagian kepemilikan aktif ke tujuan atau Belum Dialokasikan; bukan aset baru |
| Valuation reference | Sumber, produk, satuan, harga, tanggal dan mode otomatis/manual yang kompatibel |
| Change history | Histori perubahan, penghapusan, pemulihan dan aktivitas alokasi |

Data transaksi menggunakan ID stabil; identitas yang memiliki histori tidak boleh dihapus permanen sehingga referensi rusak. Tidak diperlukan nomor seri setiap keping pada baseline MVP. Tidak ada pelacakan lokasi fisik. Pemilihan akun digital otomatis jika hanya satu yang valid, wajib jelas apabila lebih dari satu. Akun baru/nama akun digunakan kembali tanpa menyimpan password platform. Identitas Manual merupakan jalur input, bukan nama merek atau platform yang disimpan.

## 5. Business Rules — Consolidated Register

### BR-01 — Physical Gold Cost Basis

**Keputusan D: FIFO + Optional Specific Identification.**

- REQ-01.1: Lot fisik dibentuk oleh kelompok perolehan dengan identitas produk, varian, gramasi, tanggal dan jumlah keping. Pembelian 3 keping tidak memerlukan 3 record lot.
- REQ-01.2: Penjualan harus cocok dengan produk/varian/gramasi dan keping tersedia pada tanggal efektif. Tidak boleh menjual pecahan keping atau mengonversi gramasi secara diam-diam.
- REQ-01.3: FIFO diterapkan pada lot yang memenuhi pilihan tujuan dan prioritas BR-05/08. Pengguna boleh memilih lot tertentu secara eksplisit bila diperlukan; tidak wajib pada penjualan normal.
- REQ-01.4: Satu penjualan boleh mengambil keping dari beberapa lot kompatibel. Alokasi historis disimpan dan dipertahankan jika valid. Pembelian backdated tidak otomatis mengganti alokasi penjualan yang telah disimpan.
- REQ-01.5: Modal terjual mengikuti modal yang dialokasikan dari lot. Lot yang modalnya tidak diketahui tidak dianggap memiliki modal nol. Penghitungan sisa modal mengikuti BR-11.
- REQ-01.6: Provider pembelian dan penjualan boleh berbeda untuk produk fisik yang kompatibel. Perbedaan provider bukan alasan mencampur SKU.

### BR-02 — Digital Gold Cost Basis

**Keputusan A: Moving Weighted Average per Account.**

- REQ-02.1: Cost pool per akun dan produk digital; jangan mencampur akun/platform berbeda. Saldo dalam gram, tanpa jumlah keping.
- REQ-02.2: Jika modal lengkap, pembelian menambah berat dan modal aktual. Rata-rata = modal aktif / berat aktif. Penjualan memakai rata-rata sebelum penjualan; dana diterima tidak digunakan untuk menentukan modal terjual.
- REQ-02.3: Realokasi tujuan tidak membentuk pool modal baru. Penjualan mengurangi saldo akun dan alokasi tujuan yang sesuai.
- REQ-02.4: Bila saldo awal dengan modal tidak diketahui bercampur dengan pembelian baru, modal rata-rata seluruh pool tersebut belum dapat ditentukan. Jangan menganggap komponen pembelian baru sebagai posisi terpisah yang memiliki return lengkap setelah bercampur.
- REQ-02.5: Penjualan tetap diizinkan jika saldo cukup meskipun modal belum diketahui; keuntungan transaksi tersebut tidak dapat dipastikan. Setelah saldo habis, modal aktif pool menjadi nol. Pembelian baru setelah saldo habis membentuk basis baru yang diketahui jika nominal diketahui; keuntungan historis yang belum diketahui tetap demikian.
- REQ-02.6: Koreksi transaksi lama atau pelengkapan modal memerlukan replay kronologis yang terkendali. Jangan mengganti nominal aktual transaksi penjualan.

### BR-03 — Opening Balance Management

**Keputusan D: Flexible Opening Balance with Cost Completeness Tracking.**

- REQ-03.1: SALDO AWAL mencatat aset yang telah dimiliki sebelum pencatatan dimulai, dalam lot fisik atau pool digital; menambah kepemilikan, bukan arus kas pembelian baru dan bukan keuntungan terealisasi.
- REQ-03.2: Tanggal efektif wajib; tanggal perolehan asli opsional. Jangan mengasumsikan tanggal perolehan sama dengan tanggal pencatatan. Urutan FIFO ketika tanggal asli tidak diketahui memakai urutan administratif yang deterministik; bukan bukti tanggal pembelian asli atau haul.
- REQ-03.3: Modal perolehan total dapat diketahui atau belum diketahui (`null` secara konseptual). Kekosongan bukan Rp0. Pengguna dapat melengkapi melalui koreksi yang valid.
- REQ-03.4: Hindari double counting antara saldo awal dan transaksi historis yang dimasukkan kembali. Mekanisme deteksi/rekonsiliasi migrasi DESIGN PENDING.
- REQ-03.5: Penjualan dengan modal tidak diketahui tetap dapat dicatat apabila kepemilikan valid; hasil keuntungan diberi status belum diketahui/parsial sesuai BR-10.

### BR-04 — Purchase Transaction Rules

**Keputusan C: Hybrid Smart Purchase Entry, direkonsiliasi dengan BR-06.**

- REQ-04.1: Satu form dinamis dengan jalur katalog, aset tersimpan dan Manual. Nama merek dan provider dipisahkan. Gunakan kembali identitas yang sudah tersedia; varian yang membedakan aset harus jelas.
- REQ-04.2: Fisik: gramasi dan jumlah keping positif (default satu). Digital: berat positif dan akun yang sesuai. Tanggal default hari ini WITA, dapat dikoreksi menjadi tanggal lampau yang valid.
- REQ-04.3: Total pembayaran aktual adalah satu-satunya input nominal. Tidak ada pilihan basis harga atau rincian biaya. Harga referensi hanya bantuan pengisian yang harus diperiksa pengguna, dengan tanggal sesuai transaksi; jangan menggunakan harga hari ini sebagai fakta transaksi masa lalu.
- REQ-04.4: Pembelian fisik membentuk lot; pembelian digital menambah saldo dan modal pool. Tujuan dan catatan bersifat opsional. Informasi tambahan hanya jika relevan.
- REQ-04.5: Quick Entry dari Katalog mengisi identitas produk, bukan melakukan pembelian online. Validasi backend dan pencegahan duplikasi wajib.

### BR-05 — Sale Transaction & Allocation Rules

**Keputusan D: Hybrid Smart Sale Entry, diperjelas CATAT-AUD-003.**

- REQ-05.1: Mulai dari aset yang tersedia pada tanggal penjualan, bukan seluruh katalog. Pilih jumlah keping utuh atau berat saldo digital. Validasi histori setelah tanggal transaksi, bukan hanya saldo akhir.
- REQ-05.2: Prioritas alokasi: (1) pilihan eksplisit lot/tujuan yang valid; (2) emas Belum Dialokasikan jika tidak ada pilihan eksplisit; (3) minta pilihan tujuan hanya bila ada beberapa kemungkinan yang relevan; (4) FIFO dalam kelompok yang memenuhi syarat untuk fisik, MWA akun untuk digital. Jika seluruh alokasi terkait pasti dikonsumsi, tidak perlu meminta pilihan tambahan.
- REQ-05.3: Jika pilihan lot dan tujuan bertentangan, jangan menebak atau mengganti diam-diam; minta koreksi eksplisit. Jika saldo belum dialokasikan tidak cukup, gunakan penanganan kondisional untuk sisa penjualan. Detail UI alokasi lintas tujuan DESIGN PENDING.
- REQ-05.4: Total keping/gram yang dialokasikan harus sama dengan jumlah terjual; tidak ada saldo lot, akun atau tujuan negatif. Simpan alokasi penjualan sehingga penghitungan ulang deterministik.
- REQ-05.5: Provider penjualan fisik dapat berbeda, termasuk Manual. Digital dijual pada akun/platform terkait; tidak ada transfer dalam MVP.
- REQ-05.6: Satu input Total Dana Diterima setelah potongan; buyback referensi hanya bantuan. Tampilkan ringkasan hasil penjualan dan sisa kepemilikan secara ringkas; modal tidak diketahui tidak menghasilkan keuntungan semu.
- REQ-05.7: Backend memvalidasi ulang alokasi, saldo dan versi sebelum commit. Penyimpanan tidak boleh meninggalkan status ledger parsial yang dianggap sah.

### BR-06 — Transaction Cost & Price Basis

**Keputusan final A: Total Amount Only. Menggantikan usulan C.**

- REQ-06.1: BELI menggunakan total uang aktual yang dibayarkan, termasuk biaya langsung perolehan. JUAL menggunakan total dana aktual diterima setelah potongan. Nominal aktual dipertahankan utuh.
- REQ-06.2: Tidak ada radio mode harga, field harga per gram/per keping, pajak, administrasi atau biaya tambahan pada form transaksi. Tidak ada penambahan/pengurangan biaya otomatis. Catatan opsional tidak memengaruhi perhitungan.
- REQ-06.3: Harga efektif per gram/per keping merupakan hasil hitung dari nominal total, bukan input independen. Harga katalog tidak menjadi modal tanpa konfirmasi aktual.
- REQ-06.4: Realized P&L = penerimaan bersih aktual − modal terjual. SALDO AWAL mengikuti BR-03, bukan pembayaran baru.
- REQ-06.5: Kalkulator simulasi tetap boleh menggunakan basis harga dan biaya lebih fleksibel; tidak mengubah ledger. Biaya di luar transaksi individual belum dimodelkan.

### BR-07 — Transaction Edit, Delete & Correction

**Keputusan D: Smart Correction with Dependency Validation.**

- REQ-07.1: Pengguna dapat Edit, Hapus, Pulihkan tanpa alasan wajib, transaksi pembalik, atau persetujuan administratif.
- REQ-07.2: Perubahan aman langsung dapat disimpan; perubahan material menampilkan ringkasan dampak; perubahan yang membuat histori/saldo/alokasi invalid ditolak dengan catatan terkait dan penjelasan praktis. Kategori dampak hanya internal.
- REQ-07.3: Soft delete dengan konfirmasi; record terhapus tidak dihitung. Pulihkan hanya setelah validasi kondisi ledger terkini. Tidak ada cascade delete otomatis.
- REQ-07.4: Validasi dependensi meliputi penjualan, lot, akun dan realokasi bertanggal efektif. Koreksi tidak boleh membatalkan alokasi, mengubah histori, atau mengganti lot secara diam-diam.
- REQ-07.5: Fisik mempertahankan alokasi yang masih valid; digital replay kronologis. Koreksi modal, tanggal, jumlah, produk dan akun harus diuji terhadap seluruh kejadian yang terdampak.
- REQ-07.6: Simulasi dampak tidak menulis data; commit melakukan validasi ulang terhadap versi transaksi dan perubahan ledger terkait. Jika konflik antarperangkat, muat data terbaru dan minta pengguna memeriksa perubahan.
- REQ-07.7: Catat histori sebelum/sesudah, ID, waktu, versi dan jenis perubahan secara otomatis. UI pemulihan/detail histori berada pada fungsi tambahan Riwayat Transaksi, bukan tab utama baru.
- REQ-07.8: Kegagalan tidak boleh ditampilkan sebagai berhasil. Konsistensi lintas record dan recovery adalah GATE teknis.

### BR-08 — Investment Goal Allocation

**Keputusan D: Optional Smart Goal Allocation.**

- REQ-08.1: Tujuan sepenuhnya opsional; default Belum Dialokasikan. Pengguna hanya wajib memberi nama ketika membuat tujuan; target gram/tanggal opsional. Tidak wajib menentukan warna, ikon atau kategori.
- REQ-08.2: Satu tujuan dapat mencakup beberapa jenis emas. Satu lot dapat dibagi dalam keping utuh; satu akun digital dapat dibagi dalam gram. Tidak ada penghitungan ganda.
- REQ-08.3: Pembelian/saldo awal dapat diberi tujuan jika diperlukan. Realokasi dilakukan di luar alur transaksi normal, tidak mengubah modal, saldo, maupun catatan pembelian asli. Tidak membentuk jenis transaksi keuangan baru.
- REQ-08.4: Progres = berat aktif yang dialokasikan / target berat apabila ada target positif; jika target tercapai/terlampaui, tampilkan secara benar. Tanpa target, tampilkan berat. Progres mengikuti saldo aktif dan berkurang saat penjualan.
- REQ-08.5: Penjualan menggunakan prioritas BR-05. Jumlah alokasi seluruh tujuan termasuk Belum Dialokasikan harus tepat sama dengan kepemilikan aktif.
- REQ-08.6: Tujuan dengan histori diarsipkan, bukan dihapus permanen. Sebelum mengarsipkan tujuan dengan saldo aktif, selesaikan pemindahan alokasi. Pengubahan nama/target tidak mengubah transaksi.
- REQ-08.7: Realokasi tercatat secara internal dengan tanggal efektif dan asal kepemilikan, dapat divalidasi saat koreksi histori. Tidak memenuhi Riwayat Transaksi utama.

### BR-09 — Valuation Reference & Fallback

**Keputusan D: Smart Default with Controlled Fallback; diperketat CATAT-AUD-003.**

- REQ-09.1: Valuasi berdasarkan buyback, bukan harga jual provider kepada pembeli. Identitas fisik harus cocok pada merek, produk, varian, gramasi dan satuan; digital pada platform/produk terkait.
- REQ-09.2: Tetapkan referensi awal secara otomatis jika kompatibel, kemudian gunakan secara konsisten. Pengguna dapat mengganti referensi pada detail kepemilikan. Jangan berpindah provider hanya karena harga lebih tinggi atau sumber tidak tersedia.
- REQ-09.3: Fallback dalam mode otomatis: harga produk yang sesuai, tarif per gram yang telah terbukti berlaku, harga valid terakhir dari referensi tersebut, harga manual yang sesuai jika tersedia sebagai fallback; jika tidak ada, belum ada harga. Perubahan provider memerlukan pilihan yang jelas. Harga yang tidak terbukti kompatibel tidak boleh digunakan otomatis, meskipun diberi label estimasi.
- REQ-09.4: Harga manual dapat menjadi referensi utama (mengalahkan otomatis) atau fallback. Untuk fisik, satuan per keping sesuai gramasi; digital per gram. Simpan nominal positif dan tanggal harga; penggunaan ulang untuk produk/referensi yang benar-benar sama. Pengaturan mode harga manual ini berada pada detail valuasi, bukan form transaksi.
- REQ-09.5: Harga cache mempertahankan tanggal sumber asli, bukan tanggal fetch. Harga lama diberi keterangan; usulan ambang lebih dari tujuh hari adalah parameter DESIGN PENDING, bukan klaim ketentuan provider. Jika sumber tidak tersedia, pencatatan transaksi tetap bisa dilakukan dengan nominal aktual.
- REQ-09.6: Harga tidak tersedia = unknown, bukan nol. Harga pasar hanya memengaruhi nilai dan potensi untung/rugi; modal dan hasil penjualan tidak berubah.
- REQ-09.7: Kandidat pemetaan awal: ANTAM→Logam Mulia, UBS→UBS Lifestyle, EMASKU→HRTA/EMASKU, GALERI24→Galeri24, Lotus Archi→Lotus Archi; Pegadaian digital→produk Tabungan Emas terkait. Treasury/IndoGold dan platform tanpa sumber otomatis menggunakan Manual bila perlu. Ini bukan mapping final yang telah teruji; verifikasi produk dan satuan adalah GATE sebelum integrasi valuasi.

### BR-10 — Portfolio Metrics & Calculation

**Keputusan C: Layered Portfolio Dashboard — Revised Scope.**

- REQ-10.1: Dashboard menunjukkan total berat aktif (fisik/digital) dan empat KPI: Estimasi Nilai Emas, Total Modal Aktif, Potensi Untung/Rugi, Untung/Rugi Penjualan. Grafik hanya bila memberi manfaat tambahan; tujuan hanya jika digunakan.
- REQ-10.2: Emas Saya, detail lot, harga manual, referensi valuasi dan catatan saldo awal berada pada Riwayat Transaksi. Info Harga/Katalog untuk pasar. Tidak ada daftar kepemilikan atau panel kelengkapan/referensi/diagnostik terpisah di Dashboard.
- REQ-10.3: Simulasi kondisi data adalah alat brainstorming, bukan fitur produk. Sistem menentukan kondisi otomatis. Keterangan singkat pada KPI yang parsial, unknown atau memakai harga lama tetap wajib bila diperlukan untuk mencegah salah tafsir.
- REQ-10.4: Modal aktif hanya modal emas yang masih dimiliki; estimasi nilai menggunakan harga buyback kompatibel, bukan jaminan penerimaan bersih. Potensi untung/rugi dan realized P&L tidak dicampur tanpa penjelasan.
- REQ-10.5: Agregasi parsial mengikuti aturan pada bagian 6. Total keuntungan gabungan hanya jika kedua komponen lengkap; tidak wajib menjadi kartu tambahan. Jangan membagi total keuntungan gabungan dengan modal aktif untuk mengklaim return keseluruhan.
- REQ-10.6: Dashboard, Riwayat dan Zakat menggunakan saldo dasar yang sama; tujuan bukan aset tambahan. Grafik komparasi modal/nilai memakai himpunan aset yang sama; jika parsial diberi label atau tidak ditampilkan. Histori pertumbuhan portofolio dan return lanjutan ditunda.
- REQ-10.7: Shortcut Dashboard dan grafik detail diputuskan pada UX-06. Jangan menganggap mockup terdahulu sebagai desain visual final.

### BR-11 — Numerical Precision & Transaction Date

**Keputusan C: High Precision Storage with Smart Display.**

- REQ-11.1: Berat mendukung enam angka desimal sebagai baseline MVP, jumlah keping bilangan bulat positif. Tampilkan angka natural (5,000000 → 5; 0,012345 tetap 0,012345). Ringkasan boleh lebih ringkas jika tidak menyesatkan; detail saldo dan form penjualan harus presisi.
- REQ-11.2: Terima koma atau titik sebagai pemisah desimal berat dengan parsing yang tidak ambigu. Input melebihi presisi tidak dibulatkan diam-diam. Verifikasi presisi nyata platform sebelum menetapkan batas teknis final.
- REQ-11.3: Nominal aktual dipertahankan sebagai rupiah. Pembulatan tampilan bukan dasar hitungan berikutnya. Alokasi modal harus merekonsiliasi total modal; penjualan seluruh kepemilikan menghabiskan sisa modal terkait. Mekanisme pembagian residual harus deterministik.
- REQ-11.4: Tanggal bisnis default Asia/Makassar (WITA), tanggal efektif menentukan histori; transaksi masa depan ditolak. Tanggal perolehan asli saldo awal opsional. Timestamp pencatatan dan perubahan otomatis (dapat disimpan UTC); tanggal harga mengikuti sumber.
- REQ-11.5: Tanggal efektif + urutan stabil menentukan kronologi. Default urutan pencatatan untuk tanggal sama, tidak otomatis semua beli sebelum jual. Koreksi urutan kondisional jika diperlukan; tidak mewajibkan jam/menit pada setiap transaksi. Validasi BR-07 berlaku.
- REQ-11.6: Kandidat representasi internal: integer mikrogram dan nominal rupiah, aritmetika eksak untuk perkalian/pembagian yang diperlukan, validasi batas aman. Ini DESIGN PENDING dan harus diuji pada Apps Script/Sheets, termasuk representasi serialisasi, rounding tie-break, dan nilai besar. Tidak cukup sekadar memakai integer JavaScript.

### BR-12 — Zakat Data Consistency

**Keputusan C: Integrated Smart Zakat Calculator.**

- REQ-12.1: Gunakan saldo dari Shared Portfolio Engine, tanpa input ulang kepemilikan. Pertimbangkan emas fisik/digital yang memenuhi kriteria; emas yang telah dijual tidak termasuk saldo aktif. Tujuan tidak menyebabkan double counting.
- REQ-12.2: Referensi baseline domain yang disepakati: nisab 85 gram, haul satu tahun Hijriah, kadar 2,5%, acuan konversi rupiah buyback ANTAM (BAZNAS RI). Ketentuan dan harga acuan harus diverifikasi sebelum implementasi; dokumen ini tidak menetapkan fatwa atau tarif terbaru. Referensi yang disebut dalam pembahasan: https://baznas.go.id/zakatemas dan https://baznas.go.id/kalkulatorzakat.
- REQ-12.3: Saldo mencapai nisab tidak membuktikan haul. Haul/kelayakan aset yang belum pasti tidak dianggap terpenuhi. Tampilkan estimasi kondisional, bukan kewajiban final. Konfirmasi pengguna hanya jika relevan dan tidak menggantikan validasi domain. Saldo di bawah nisab hanya menyatakan kondisi saldo tercatat, bukan status seluruh kewajiban atau periode sebelumnya.
- REQ-12.4: Jika seluruh persyaratan dan berat eligible diketahui, estimasi zakat gram = berat eligible × 2,5%; rupiah = gram zakat × harga acuan. Jika harga belum ada, tetap dapat menunjukkan gram dengan kondisi yang jelas; nominal rupiah belum tersedia. Modal perolehan bukan dasar zakat.
- REQ-12.5: Harga acuan zakat terpisah dari valuasi produk Dashboard. Jangan mengalikan nilai Dashboard langsung dengan kadar zakat. Harga lama mempertahankan tanggal dan keterangan.
- REQ-12.6: Koreksi transaksi memperbarui saldo dasar. Menghitung zakat tidak mencatat pembayaran, tidak mengurangi saldo, dan tidak membuktikan kewajiban historis lunas. Tidak ada histori pembayaran, reminder atau administrasi zakat pada MVP.
- REQ-12.7: Metode haul untuk akumulasi bertahap, saldo turun di bawah nisab, histori tidak lengkap dan kelayakan platform digital masih GATE domain. Jika belum terselesaikan, batasi hasil pada estimasi dengan asumsi eksplisit; jangan menyatakan penilaian definitif.

## 6. Shared Portfolio Engine — Kontrak perhitungan

### 6.1 Saldo dan modal

Gunakan ledger aktif yang valid dalam urutan efektif deterministik, termasuk aktivitas realokasi yang relevan. Saldo fisik dihitung dalam keping per lot dan dikonversi ke gram; saldo digital per akun/produk. Total berat = berat saldo awal + beli − jual. Modal aktif yang lengkap = modal perolehan − modal terjual. Harga pasar tidak memengaruhi kedua nilai tersebut.

Untuk pool digital dengan modal diketahui, pada penjualan sebagian: modal terjual dihitung dari proporsi berat terjual terhadap saldo sebelum penjualan. Kurangi modal aktif sebesar modal terjual, bukan penerimaan. Ketika saldo habis, alokasikan seluruh residual. Algoritme rounding eksak dan representasi internal diuji pada desain teknis.

### 6.2 Agregasi tanpa kehilangan makna

Unit evaluasi minimal: lot fisik dan pool akun/produk digital. Jika harga satu produk fisik berlaku pada beberapa lot kompatibel, nilai masing-masing dihitung berdasarkan kuantitasnya. Jangan menganggap seluruh posisi fisik tanpa modal hanya karena sebagian lotnya unknown; sebaliknya jangan memisahkan komponen cost yang telah tercampur di pool digital unknown sebagai rata-rata yang lengkap.

Definisikan `C` = unit aktif dengan modal diketahui; `V` = unit aktif dengan valuasi valid; `P = C ∩ V`. Angka modal aktif adalah jumlah modal di C, nilai aset jumlah nilai di V. Potensi untung/rugi = jumlah (nilai − modal) di P. Persentase potensi = potensi / jumlah modal di P × 100% hanya jika denominator positif. Status lengkap bila semua unit aktif relevan tercakup. Untuk penjualan, hanya record/alokasi dengan modal terjual yang dapat dihitung dan penerimaan yang dapat dipasangkan secara benar berkontribusi ke realized P&L. Jika satu penjualan mencampur modal diketahui dan unknown tanpa dasar alokasi penerimaan yang valid, jangan mengarang keuntungan parsial dari penjualan itu; metode rincian parsial lintas lot DESIGN PENDING. Total realized yang mengecualikan penjualan unknown harus diberi label parsial.

| Kondisi | Tampilan |
|---|---|
| Semua data relevan lengkap | Nominal total normal |
| Sebagian tersedia | Nominal subtotal + label parsial/belum lengkap |
| Tidak ada nilai/modal yang diketahui padahal ada aset | — / belum diketahui, bukan Rp0 |
| Tidak ada unit aktif | Berat, modal aktif, nilai dan potensi Rp0; persentase tidak berlaku |
| Tidak ada penjualan | Realized P&L Rp0 |
| Semua penjualan memiliki modal unknown | Realized P&L —, bukan Rp0 |
| Harga lama | Tanggal/status yang relevan; bukan harga terkini |

Total keuntungan gabungan = potensi lengkap + realized lengkap, bila keduanya tersedia. Tidak ada pengukuran return tahunan atau total return dengan denominator yang keliru. Kelengkapan dihitung internal, bukan progress bar. Detail masalah berada pada catatan/aset terkait.

### 6.3 Contoh rekonsiliasi

| Aset | Modal | Nilai |
|---|---:|---:|
| ANTAM | 20.000.000 | 23.000.000 |
| UBS | unknown | 11.000.000 |
| Pegadaian | 10.000.000 | 11.500.000 |
| Total | 30.000.000 parsial | 45.500.000 |

Potensi parsial = 34.500.000 − 30.000.000 = 4.500.000 (15% dari modal pasangan). Bukan 15.500.000. Angka ilustrasi, bukan harga pasar.

## 7. System invariants (disetujui melalui CATAT-AUD-003)

| ID | Invariant |
|---|---|
| INV-01 | Saldo kepemilikan tidak negatif pada setiap urutan transaksi yang sah |
| INV-02 | Jumlah keping fisik berupa bilangan bulat |
| INV-03 | Alokasi penjualan sama dengan jumlah emas terjual |
| INV-04 | Modal yang diketahui dapat direkonsiliasi antara modal aktif dan modal terjual; pool unknown tidak dipaksakan lengkap |
| INV-05 | Modal unknown bukan nol |
| INV-06 | Harga pasar tidak mengubah modal aktual |
| INV-07 | Total alokasi tujuan termasuk Belum Dialokasikan sama dengan kepemilikan aktif |
| INV-08 | Realokasi tidak mengubah berat atau modal |
| INV-09 | Transaksi terhapus tidak dihitung dalam ledger aktif |
| INV-10 | Input dan urutan yang sama menghasilkan keluaran deterministik, dengan referensi harga yang sama bila menghitung valuasi |
| INV-11 | Retry penyimpanan tidak menggandakan transaksi |
| INV-12 | Dashboard, Riwayat dan Zakat memakai saldo dasar yang sama |
| INV-13 | Perhitungan zakat tidak mengubah kepemilikan |
| INV-14 | Perubahan gagal tidak dianggap berhasil |
| INV-15 | Data parsial tidak dinyatakan sebagai total lengkap |

## 8. CATAT-AUD-003 — Final findings and dispositions

Status audit: **APPROVED / FINALIZED (requirements review)**. Disposisi kesiapan: PASS WITH CONDITIONS. Persetujuan penegasan kebijakan tidak menutup risiko implementasi.

| Finding | Severity | Disposisi kebutuhan | Pembuktian / tahap |
|---|---|---|---|
| FIND-01 | High | Prioritas eksplisit → unallocated → pemilihan tujuan kondisional → FIFO eligible | UX-03/05, API, UAT |
| FIND-02 | High | Dependensi realokasi masuk validasi koreksi | DB/API, UAT |
| FIND-03 | High | Agregasi modal dan P&L dari unit yang sesuai | UX-06, API, UAT |
| FIND-04 | High | Tidak memakai harga otomatis tanpa kompatibilitas terbukti | Adapter qualification, API/UAT |
| FIND-05 | High | Urutan stabil tanggal sama; koreksi kondisional | DB/API, UAT |
| FIND-06 | Critical | Consistency control, retry, recovery dan konflik wajib | GATE implementasi integrasi privat |
| FIND-07 | Critical | Autentikasi dan otorisasi backend wajib | GATE penggunaan data privat |
| FIND-08 | Medium | Satu kelompok per catatan; multi-item ditunda | Review UX-03 |
| FIND-09 | Medium | Zakat estimasi kondisional; haul/kelayakan digital terbuka | GATE hasil zakat definitif |
| FIND-10 | Medium | Anti-feature-bloat review | Seluruh UX-001 |

### 8.1 Traceability Initial Application Audit

| ID | Temuan awal | Resolusi kebutuhan | Bukti penutupan teknis |
|---|---|---|---|
| F01 | Brand/provider tercampur | BR-04/05/09 | Pending |
| F02 | Form fisik/digital sama | BR-04/05 | Pending |
| F03 | Basis harga terbatas | BR-06 total only | Pending |
| F04 | Biaya tidak terakomodasi | BR-06 nominal aktual | Pending |
| F05 | Tanggal UTC/future date | BR-11 | Pending |
| F06 | Jual fisik berdasar gram saja | BR-01/05 | Pending |
| F07 | Modal antargramasi bercampur | BR-01 | Pending |
| F08 | Edit/hapus merusak dependensi | BR-07/08 | Pending |
| F09 | Daftar kepemilikan aktif belum memadai | BR-10 revised | Pending |
| F10 | Harga kosong merusak nilai keseluruhan | BR-09/10 | Pending |
| F11 | Presisi digital rendah | BR-11 | Pending |
| F12 | Auth demo tidak aman | GATE auth | Pending |
| F13 | Demo pricePerUnit/totalAmount ambigu | GATE migrasi | Pending |
| F14 | Sinkronisasi tanpa kontrol | GATE consistency | Pending |

Sebelas temuan memiliki arah solusi bisnis; tiga membutuhkan desain teknis khusus. Semua 14 masih terbuka untuk verifikasi implementasi. Jangan menyebut bug telah diperbaiki hanya karena kebutuhan disetujui.

## 9. Architecture direction & non-functional requirements

```mermaid
flowchart TD
  UI[Frontend: enam tab] --> MD[Public Market Data Adapter]
  MD --> ME[Momen Emas JSON / CSV]
  UI --> API[Google Apps Script: auth, validasi, operasi bisnis]
  API --> L[Google Spreadsheet: private ledger]
  API --> PE[Shared Portfolio Engine]
  PE --> D[Dashboard]
  PE --> R[Riwayat Transaksi]
  PE --> Z[Zakat: aturan domain tersendiri]
  MD --> V[Referensi valuasi yang kompatibel]
  V --> D
  V --> Z
```

Diagram menunjukkan pembagian tanggung jawab logis, bukan kontrak API atau keputusan tempat eksekusi adapter final. Saldo dan modal otoritatif harus berasal dari backend/ledger yang valid; valuasi publik menggunakan referensi yang tervalidasi. Jangan membuat tiga mesin saldo independen.

| ID | Persyaratan |
|---|---|
| NFR-01 | AuthN/AuthZ pemilik pada operasi baca dan tulis; tidak ada secret atau kredensial produksi di HTML publik. |
| NFR-02 | Isolasi data pasar publik dan portofolio privat; gangguan pasar tidak memblokir pencatatan nominal aktual. |
| NFR-03 | Idempotency, validasi ulang versi/ledger, concurrency control dan recovery terhadap partial failure. |
| NFR-04 | Determinisme perhitungan, presisi aman, audit trail dan histori koreksi internal. |
| NFR-05 | Responsive HP/PC, alur normal tanpa akses manual Spreadsheet. |
| NFR-06 | Error yang dapat dipahami, tidak menyatakan sukses sebelum commit sah; refresh tab terkait setelah commit. |
| NFR-07 | Pemeliharaan modular, pemisahan domain, adapter data, validasi dan presentasi; hindari duplikasi logika. |
| NFR-08 | Uji performa terhadap volume data pribadi yang realistis, batas runtime/quota dan pertumbuhan histori; belum ada target throughput terukur. |

Kandidat desain teknis, belum final: UUID, idempotency key, LockService, version/revision check, batch write, commit marker/journal dan recovery, sheet transaksi/aset/akun/alokasi/tujuan/audit/settings. Sheets tidak diasumsikan menyediakan ACID lintas operasi; lock saja tidak membuktikan atomicity. Pemilihan HTML Service atau frontend eksternal, pengaturan akses, CORS dan autentikasi adalah keputusan CATAT-API-001. Verifikasi dokumentasi platform yang berlaku saat desain teknis.

### 9.1 Migrasi dan data existing

Jangan menghubungkan ledger nyata langsung sebelum auth dan consistency control lulus. Data demo dan LocalStorage existing perlu diinventarisasi dan dibedakan dari transaksi pengguna. Audit sebelumnya mengidentifikasi potensi konflik pricePerUnit dan totalAmount; total historis tidak boleh dihitung ulang dari pricePerUnit ambigu secara buta. Pertahankan sumber asli, validasi/karantina record bermasalah, dan minta koreksi bila diperlukan. Strategi migrasi, backup, rollback, dan penghapusan kredensial demo adalah GATE. Tidak ada migrasi yang dilakukan pada tahap ini.

## 10. Risk and open design register

| ID | Risiko | Prioritas | Mitigasi yang wajib dibuktikan |
|---|---|---|---|
| R01 | Akses data privat tanpa izin | Critical | Auth/authorization, negative tests |
| R02 | Partial write atau duplicate retry | Critical | Commit consistency, conflict control, recovery tests |
| R03 | Sumber harga berubah/gangguan | High | Adapter contract, cache/fallback |
| R04 | Buyback tidak kompatibel | High | Validasi mapping dan unit |
| R05 | Migrasi nominal ambigu | High | Rekonsiliasi, karantina, backup |
| R06 | Koreksi merusak histori/alokasi | High | Dependency/replay tests |
| R07 | Selisih rounding/presisi | High | Exact arithmetic dan boundary tests |
| R08 | Kesimpulan zakat tidak tepat | High | Validasi domain; estimasi kondisional |
| R09 | Feature bloat | Medium | UX review dan scope control |
| R10 | Degradasi performa | Medium | Benchmark dan strategi replay/cache |

| Gap | Keputusan belum final / blocker | Tahap penutupan |
|---|---|---|
| GAP-01 | Hosting frontend, auth owner, deployment/access, CORS | API-001, sebelum data privat |
| GAP-02 | Struktur sheet, transaksi logis, version/retry/recovery, backup | DB/API-001, sebelum integrasi |
| GAP-03 | Identitas produk dan mapping buyback, satuan, batas stale tujuh hari | Adapter qualification / DB/API |
| GAP-04 | Presisi platform, representasi angka, deterministic rounding, urutan transaksi/realokasi tanggal sama | DB/API |
| GAP-05 | Migrasi dan deduplikasi saldo awal/data R06 | DB/API/INT |
| GAP-06 | Haul, eligibility digital, metode acuan zakat | UX-07/domain validation sebelum hasil definitif |
| GAP-07 | Multi-item nyata, penempatan shortcut, tampilan grafik, detail koreksi/alokasi | UX-001; tidak memperluas scope otomatis |
| GAP-08 | Alokasi penerimaan untuk penjualan lintas lot dengan modal sebagian unknown, definisi nilai parsial | DB/API, UX status |
| GAP-09 | Usability dan performa nyata | UX/UAT |

GAP-08 adalah penajaman spesifikasi yang dibutuhkan agar prinsip pasangan modal/nilai berlaku konsisten juga pada penjualan; bukan fitur baru. Seluruh gap terbuka. Baseline ini tidak mengklaim menyelesaikan validasi teknis.

## 11. Acceptance criteria & verification matrix

Acceptance criteria berikut dikonsolidasikan untuk pengujian mendatang. Semua berstatus NOT RUN. ID AC merupakan indeks baru yang menghubungkan kebutuhan, risiko dan invariants; bukan hasil eksekusi automated test. Siapkan fixture terisolasi dan bukti expected/actual pada tahap UAT.

| ID | Skenario | Expected result | Trace |
|---|---|---|---|
| AC-01 | Beli dua keping satu gramasi | Lot baru, saldo keping/gram dan modal aktual sesuai | BR-01/04/06 |
| AC-02 | Beli produk sama dengan gramasi berbeda | Lot tetap terpisah; tidak mencampur modal lintas gramasi | BR-01 |
| AC-03 | Jual keping tanpa pilihan lot/tujuan | FIFO pada kelompok eligible; alokasi disimpan | BR-01/05 |
| AC-04 | Lot lebih tua memiliki tujuan, lot muda belum dialokasikan mencukupi | Prioritaskan lot belum dialokasikan | BR-05/08 |
| AC-05 | Pilih lot/tujuan eksplisit yang valid | Pilihan dihormati | BR-01/05 |
| AC-06 | Jual pecahan keping, gramasi tidak dimiliki, atau saldo tidak cukup | Ditolak; tidak ada perubahan data | BR-01/05/11 |
| AC-07 | Jual fisik melalui provider berbeda | Identitas produk dan lot tetap benar | BR-05 |
| AC-08 | Beli 5 g digital Rp10 jt dan 5 g Rp12 jt pada akun sama, lalu jual 5 g Rp13 jt | Modal terjual Rp11 jt, sisa 5 g/Rp11 jt, keuntungan Rp2 jt | BR-02 |
| AC-09 | Produk digital sama pada dua akun | Saldo dan cost pool tetap independen | BR-02 |
| AC-10 | Saldo awal digital 3 g unknown + beli 2 g Rp4 jt | Saldo 5 g; modal rata-rata tidak diketahui | BR-02/03 |
| AC-11 | Jual saldo digital unknown sampai habis lalu beli lagi | Modal aktif nol saat habis; pool baru memakai modal baru; P&L historis unknown tidak berubah | BR-02/03 |
| AC-12 | SALDO AWAL tanpa tanggal perolehan dan modal | Berat valid, modal unknown, tidak ada arus kas beli/tanggal perolehan fiktif | BR-03 |
| AC-13 | Lengkapi modal saldo awal setelah penjualan | Replay sesuai aturan, update P&L terkait | BR-03/07 |
| AC-14 | Produk dari katalog, aset tersimpan, dan Manual | Identitas valid digunakan ulang; Manual tidak disimpan sebagai brand | BR-04 |
| AC-15 | Harga katalog Rp2,53 jt, total aktual Rp2,56 jt | Modal Rp2,56 jt; refresh harga tidak mengubah modal | BR-04/06/09 |
| AC-16 | Pembelian dengan total aktual sudah termasuk biaya Rp10,05 jt | Modal tepat Rp10,05 jt; tidak ada penambahan biaya lagi | BR-06 |
| AC-17 | Penjualan bersih Rp11.307.500 dengan modal terjual Rp10.050.000 | P&L Rp1.257.500 | BR-06 |
| AC-18 | Catatan normal BELI/JUAL | Satu input nominal; tidak ada mode/basis harga atau rincian biaya | BR-06/UXP |
| AC-19 | Edit catatan tambahan | Tidak mengubah perhitungan | BR-07 |
| AC-20 | Koreksi modal lot yang sudah sebagian terjual | Hitung ulang modal aktif/terjual, pertahankan alokasi valid; tampilkan dampak material | BR-07 |
| AC-21 | Hapus pembelian yang menjadi satu-satunya dasar penjualan | Ditolak dan tunjukkan catatan terkait | BR-07 |
| AC-22 | Hapus penjualan valid | Kembalikan keping sesuai lot asal atau replay pool digital; validasi tujuan | BR-07/08 |
| AC-23 | Pembelian backdated sebelum lot historis yang telah dialokasikan | Tidak mengganti alokasi penjualan lama diam-diam | BR-01/07 |
| AC-24 | Koreksi pembelian sehingga realokasi berikutnya melebihi saldo | Ditolak; tidak mengubah tujuan diam-diam | BR-07/08 |
| AC-25 | Pulihkan catatan valid / invalid | Valid berhasil; invalid ditolak; audit tercatat | BR-07 |
| AC-26 | Realokasi keping utuh atau gram digital yang tersedia | Tujuan berubah, berat dan modal total tetap | BR-08 |
| AC-27 | Realokasi pecahan keping atau melebihi saldo | Ditolak | BR-08 |
| AC-28 | Pembelian tanpa tujuan; pengguna tidak punya tujuan | Berhasil; Belum Dialokasikan; komponen tujuan Dashboard tidak tampil | BR-08/10 |
| AC-29 | Arsipkan tujuan dengan saldo aktif | Alokasi harus diselesaikan; aset tidak hilang | BR-08 |
| AC-30 | Harga buyback produk kompatibel tersedia | Valuasi sesuai kuantitas dan unit | BR-09 |
| AC-31 | Provider asal tidak menyediakan buyback | Referensi alternatif yang kompatibel dapat dipilih; tidak ada pergantian diam-diam setelah referensi ditetapkan | BR-09 |
| AC-32 | Tarif per gram tidak terbukti kompatibel | Tidak digunakan otomatis | BR-09 |
| AC-33 | Harga sumber gagal, cache valid atau harga lama tersedia | Gunakan fallback sesuai aturan, tanggal asli tetap | BR-09 |
| AC-34 | Tidak ada harga valid; pencatatan aktual tersedia | Transaksi tetap dapat dicatat; nilai aset unknown | BR-09 |
| AC-35 | Input harga manual yang valid | Valuasi diperbarui, modal/realized P&L tetap | BR-09 |
| AC-36 | Harga tersedia untuk aset dengan modal unknown | Nilai tersedia, aset tersebut dikecualikan dari pasangan P&L | BR-10 |
| AC-37 | Semua harga/modal tidak diketahui | KPI terkait —, bukan nol; tidak mengklaim total lengkap | BR-10 |
| AC-38 | Seluruh emas terjual, P&L historis diketahui | Saldo/modal/nilai aktif nol; P&L historis tetap | BR-10 |
| AC-39 | Penjualan modal unknown | Realized P&L unknown/parsial; tidak dianggap nol | BR-02/03/10 |
| AC-40 | Buka Dashboard normal | Ringkasan saja; tidak ada Emas Saya, simulasi kondisi data, atau panel diagnostik | BR-10 revised/UXP |
| AC-41 | Input 0,012345 g dengan koma atau titik | Saldo tersimpan utuh | BR-11 |
| AC-42 | Input melebihi presisi yang didukung | Validasi jelas; tidak membulatkan diam-diam | BR-11 |
| AC-43 | Beli 3 keping total Rp7 jt, jual semuanya bertahap | Jumlah modal terjual tepat Rp7 jt, sisa nol | BR-11 |
| AC-44 | Input pukul 00.30 WITA saat UTC masih kemarin | Default tanggal bisnis benar; future date ditolak | BR-11 |
| AC-45 | Urutan beli/jual tanggal sama dipertukarkan secara sah | Replay sesuai urutan aktual; modal/hasil berbeda bila relevan | BR-11 |
| AC-46 | Saldo tercatat 25 g / tepat 85 g | Status nisab berbeda sesuai berat; haul tidak diasumsikan | BR-12 |
| AC-47 | 100 g eligible dan memenuhi syarat zakat | Estimasi 2,5 g, rupiah sesuai acuan | BR-12 |
| AC-48 | Haul belum diketahui, harga zakat belum tersedia | Estimasi kondisional, nominal rupiah unknown | BR-12 |
| AC-49 | Realokasi/koreksi/penjualan memengaruhi saldo | Saldo dasar Dashboard, Riwayat dan Zakat konsisten | BR-08/10/12 |
| AC-50 | Hitung zakat tanpa pembayaran | Ledger tidak berubah | BR-12 |
| AC-51 | Retry identik setelah respons jaringan hilang | Satu transaksi sah, tidak ada duplikasi | INV-11/GATE |
| AC-52 | Dua perangkat menjual saldo yang sama | Tidak ada oversell; konflik terdeteksi dan ditangani | INV-01/NFR-03 |
| AC-53 | Kegagalan di antara operasi penyimpanan terkait | Tidak ada ledger parsial dianggap sah; recovery/rollback terbukti | INV-14/GATE |
| AC-54 | Baca/tulis tanpa otorisasi pemilik | Ditolak tanpa kebocoran data | NFR-01/GATE |
| AC-55 | Migrasi record pricePerUnit ambigu | Tidak diam-diam mengubah totalAmount; rekonsiliasi/karantina | F13/GAP-05 |
| AC-56 | Alur biasa di HP/PC | Dapat mencatat tanpa membuka Spreadsheet; ukur beban dan waktu aktual | UXP/NFR-05 |
| AC-57 | Bandingkan hasil perhitungan dengan input dan urutan identik | Output deterministik; referensi harga/as-of juga identik | INV-10 |
| AC-58 | Penjualan dari dua lot, salah satunya modal unknown | Jangan menghitung keuntungan parsial tanpa dasar alokasi penerimaan yang valid | GAP-08/INV-15 |

### 11.1 Reference fixture — end-to-end arithmetic (manual)

Contoh CATAT-AUD-003, tanpa pembatasan tujuan, dengan data ilustratif:

| Urutan | Transaksi | Berat | Nominal |
|---|---|---:|---:|
| 1 | SALDO AWAL ANTAM 2 × 5 g | 10 g | 18.000.000 |
| 2 | BELI ANTAM 1 × 5 g | 5 g | 11.000.000 |
| 3 | BELI Pegadaian digital | 3 g | 6.000.000 |
| 4 | BELI Pegadaian digital | 2 g | 4.500.000 |
| 5 | JUAL ANTAM 1 × 5 g | 5 g | 11.500.000 |
| 6 | JUAL Pegadaian digital | 2 g | 4.600.000 |

Modal awal/perolehan total Rp39.500.000; saldo awal sebelum penjualan 20 g. FIFO mengalokasikan Rp9.000.000 untuk penjualan fisik. MWA mengalokasikan Rp4.200.000 untuk penjualan digital. Hasil: saldo 13 g (fisik 10 g/digital 3 g), modal terjual Rp13.200.000, modal aktif Rp26.300.000, penerimaan Rp16.100.000, realized P&L Rp2.900.000. Dengan asumsi tarif buyback yang sesuai Rp2.300.000/g untuk fisik dan Rp2.250.000/g digital, nilai Rp29.750.000, potensi Rp3.450.000 (13,12%), keuntungan gabungan Rp6.350.000. Saldo dasar zakat 13 g; nisab saldo tercatat belum tercapai. Ini expected fixture, bukan bukti eksekusi program.

## 12. Roadmap, stage gates dan Definition of Done

| Work package | Status | Deliverable / exit criteria |
|---|---|---|
| CATAT-AUD-001 | Completed, historical | Initial findings register |
| CATAT-CTX-001 | Completed | 7 keputusan + CTX-02A |
| CATAT-AUD-002 | Completed, historical | Context consolidation |
| CATAT-UXP-001 | Finalized | 8 prinsip |
| CATAT-BR-001 | Completed | 12/12 keputusan |
| CATAT-AUD-003 | Approved / Finalized | Audit, scope, invariants dan gap register disetujui |
| CATAT-BASE-001 | Produced | Dokumen kebutuhan konsolidasi tersedia; acuan desain, bukan persetujuan implementasi |
| CATAT-UX-001 | Ready to start | Alur, IA, prototype, acceptance criteria UX, review pengguna |
| CATAT-DB-001 | Pending | Model data, keys, relasi, presisi, ledger semantics, migration plan |
| CATAT-API-001 | Pending | Kontrak API, security model, consistency/recovery proof, perhitungan otoritatif |
| CATAT-INT-001 | Pending | Integrasi frontend setelah gate teknis yang relevan lulus; migrasi terkontrol |
| CATAT-UAT-001 | Pending | Bukti acceptance, keamanan, recovery, konsistensi, usability dan performa |

### 12.1 Agenda CATAT-UX-001

| Subtahap | Fokus | Output |
|---|---|---|
| UX-01 | Information Architecture | Enam tab, pembagian fungsi, navigasi, entry points, daftar komponen yang dipertahankan/dihapus |
| UX-02 | Riwayat Transaksi dan Emas Saya | Tampilan histori vs kepemilikan, detail, filter yang benar-benar perlu |
| UX-03 | Form Tambah Catatan Emas | Alur fisik/digital/saldo awal, katalog/aset tersimpan/Manual, satu nominal, penjualan, validasi multi-item scope |
| UX-04 | Edit, hapus, pulihkan | Konfirmasi kondisional, dampak, error yang dapat ditindaklanjuti |
| UX-05 | Tujuan investasi | Buat/ubah/realokasi, penjualan kondisional, tanpa beban alur biasa |
| UX-06 | Dashboard | Ringkasan dan KPI, grafik/shortcut selektif, label parsial tanpa panel diagnostik |
| UX-07 | Zakat | Estimasi terintegrasi dan status domain; batasan haul/eligibility |
| UX-08 | Cross-Tab Consistency | Review duplikasi, bahasa, jumlah langkah, mobile/desktop dan skenario usability |

Mulai UX-01 sebelum mengubah HTML R06. Tidak perlu menggambar ulang semua tab existing apabila tidak ada kebutuhan. Gunakan mockup yang dibedakan secara eksplisit dari alat simulasi validasi; jangan memasukkan kontrol test ke aplikasi.

### 12.2 Gate sebelum implementasi dan deployment privat

- GATE-AUTH: desain dan bukti pembatasan baca/tulis pemilik; tidak ada akses anonim ke ledger privat atau kredensial demo sebagai kontrol produksi.
- GATE-CONSISTENCY: bukti idempotency, konflik, recovery, validasi dependensi dan commit konsisten pada platform yang dipilih.
- GATE-NUMERIC: presisi input, batas angka, alokasi residual, determinisme replay terbukti.
- GATE-MIGRATION: sumber data lama terinventarisasi, nominal direkonsiliasi, backup dan rollback tersedia.
- GATE-VALUATION: mapping produk, satuan dan kebijakan fallback diverifikasi; tanpa mapping valid, gunakan status unknown/manual yang sesuai.
- GATE-ZAKAT: acuan dan metode domain diverifikasi sebelum hasil definitif; jika belum, hanya estimasi kondisional dengan batasan jelas.
- GATE-UAT: jalankan skenario relevan, dokumentasikan hasil, perbaiki temuan yang memblokir release, dan minta persetujuan integrasi/deployment.

### 12.3 Disposisi akhir

- Business Rules: **12/12 confirmed**.
- Mandatory Design Principles: **8/8 confirmed**.
- CATAT-AUD-003: **approved and finalized**, sepuluh temuan dengan mitigasi dan tanggung jawab tahap penutupan.
- CATAT-BASE-001: **produced as consolidated baseline**. Dokumen ini mengisi kebutuhan artefak pada Definition of Done tahap Business Rules.
- Kesiapan UI/UX: **READY** pada tingkat kebutuhan; belum usability-tested.
- Kesiapan implementasi: **NOT READY**, khususnya keamanan akses dan konsistensi penyimpanan.

## 13. Change log dan sumber keputusan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 1.0.0 | 2026-12-11 | Konsolidasi CATAT-CTX, CATAT-UXP, CATAT-BR-01–12, rekonsiliasi BR-06/10/11, persetujuan CATAT-AUD-003, invariants, scope, risiko, acceptance matrix dan roadmap |

Sumber utama: persetujuan dan pembahasan dalam sesi perencanaan CatatEmasku (termasuk ringkasan historis CATAT-AUD-001/002 dan GOLD-003B yang tersedia dalam konteks). Tidak dilakukan inspeksi ulang source R06, repository, dataset live, atau konfigurasi Google Spreadsheet/Apps Script. Tidak ada source code, spreadsheet, konfigurasi deployment atau data pengguna yang diubah. Status persetujuan mengacu pada persetujuan pengguna di sesi perencanaan; rincian teknis yang ditandai pending tidak otomatis disetujui sebagai implementasi.

**Next authorized planning scope:** CATAT-UX-001 / UX-01 — Information Architecture & Tab Responsibility. Jangan melompati gate atau mengimplementasikan aplikasi hanya berdasarkan baseline ini.
