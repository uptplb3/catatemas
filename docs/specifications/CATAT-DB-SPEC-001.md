# CATAT-DB-SPEC-001 — Consolidated Database Specification

CatatEmasku.id · Technical Design · 13 Desember 2026 (WITA)

| Atribut | Nilai |
|---|---|
| Document ID | CATAT-DB-SPEC-001 |
| Version | 1.0.0 |
| Work package | CATAT-DB-001 — Database Design |
| Status | Consolidated design baseline; DB-01–07 approved; technical verification pending |
| Database | Satu Google Spreadsheet privat (target, belum dibuat dalam WP ini) |
| Backend | Google Apps Script (deployment dan API contract pending) |
| Frontend baseline | CatatEmasku_UX_Prototype_R06_R03.html |
| Schema version | 1.0.0 (rancangan awal; belum diinisialisasi) |
| Disposisi review | PASS WITH CONDITIONS — desain, bukan implementasi |
| Next work package | CATAT-API-001 — API Design |

## Daftar isi

0. Mandat dan sumber; 1. Product boundary; 2. Decision history; 3. Domain/ownership; 4. Transaction & portfolio; 5. Goal & valuation; 6. Integrity & precision; 7. Physical schema (13 data dictionaries); 8. Commit/recovery; 9. Migration; 10. Traceability/requirements/AC; 11. Invariants/fixtures; 12. Audit/gates/handoff; 13. Change log.

## 0. Mandat, status dan cara menggunakan spesifikasi

Dokumen ini merupakan sumber konteks desain database otoritatif bagi developer/AI coding agent setelah keputusan DB-01 sampai DB-07 dikonfirmasi. Gunakan bersama CATAT-BASE-001 v1.0.0 dan CATAT-UX-SPEC-001 v1.0.0. Jangan mengulang discovery yang telah diselesaikan atau menganggap perilaku prototipe sebagai business rule. Dokumen tidak mengotorisasi pembuatan sheet, deployment, migrasi, akses data nyata, ataupun implementasi. Persetujuan opsi C pada setiap tahap adalah persetujuan model desain, bukan bukti kelulusan pengujian.

**Precedence:** keputusan pengguna terbaru yang spesifik > CATAT-BASE-001 (bisnis, invariants, batas scope) > CATAT-UX-SPEC-001 dan UX-R01–12 yang disetujui (perilaku) > CATAT-DB-SPEC-001 (kontrak database) > R06-R03 (bukti prototipe) > register historis (traceability). Jika terjadi konflik lintas kontrak, ajukan perubahan eksplisit; jangan diam-diam mengubah aturan. BR-06 final A menggantikan usulan C; BR-10 revised dan UX-06 membatasi Dashboard; CATAT-AUD-003 memperketat penjualan, dependensi, agregasi parsial dan kompatibilitas.

**Status:** CONFIRMED = keputusan desain disetujui; DESIGN RESOLVED / VERIFICATION PENDING = solusi desain tersedia, bukti belum ada; CANDIDATE = metode teknis masih perlu qualification; OPEN = prasyarat/gap belum terpenuhi; NOT RUN = belum dieksekusi pada implementasi. MATCH pada reference fixture hanya rekonsiliasi manual, bukan runtime test. Tidak ada gate dibuka oleh dokumen ini.

### 0.1 Source register dan provenance

| Ref | Sumber yang diperiksa | Peran |
|---|---|---|
| SRC-01 | CATAT-BASE-001.md v1.0.0, 11 Des 2026 | Business context, BR, REQ, UXP, invariants, risks, gaps, acceptance dan gate |
| SRC-02 | CATAT-UX-SPEC-001.md v1.0.0, 11 Des 2026 | UX-01–08, UX-F01–10, state/flow contracts dan acceptance |
| SRC-03 | CATAT-UXP-001 sebagaimana dikonsolidasikan dalam SRC-01 §2 dan SRC-02 §1 | Delapan prinsip wajib; artefak standalone tidak berhasil diperoleh sebagai dokumen terpisah |
| SRC-04 | Pasted text.txt — pembahasan asli CATAT-DB-001/DB-01 | Entity register, DBF-01–10, UX-R01–12, DB01-01–15, DB01-AC-01–14 |
| SRC-05 | Pasted text(1).txt — pembahasan asli DB-01 approval/DB-02 | REL-01–16, data ownership, DB02-01–18, DB02-AC-01–15 |
| SRC-06 | Pembahasan asli DB-03 §1–22 yang diberikan pengguna; kelanjutan §22–35 pada sesi ini dan persetujuan C | DB03-01–33, DB03-AC-01–40; checkpoint dipulihkan melalui CATAT-REC-001 |
| SRC-07 | Pembahasan DB-04 dan persetujuan C dalam sesi ini | DB04-01–40, DB04-AC-01–38 |
| SRC-08 | Pembahasan DB-05 dan persetujuan C dalam sesi ini | DB05-01–45, DB05-AC-01–42 |
| SRC-09 | Pembahasan DB-06 dan persetujuan C dalam sesi ini | DB06-01–38, DB06-AC-01–30; data dictionary 13 sheet/149 kolom |
| SRC-10 | Pembahasan DB-07 dan persetujuan C (pesan terakhir pengguna) | DB07-01–30, DB07-AC-01–26; migration dan audit |
| SRC-11 | CatatEmasku_UX_Prototype_R06_R03.html | Current frontend baseline, bukan production schema |
| SRC-12 | CatatEmasku_MomenEmas_R06.html | Referensi historis/legacy LocalStorage dan pasar |

Fingerprint SHA-256 dihitung ulang atas bytes file yang tersedia pada konsolidasi ini:

| File | SHA-256 |
|---|---|
| CATAT-BASE-001.md | be62121ed19c90d589429e72481256d19ef3c4e202fb350565380148dbaf71bb |
| CATAT-UX-SPEC-001.md | ff32a145eb02d31c09328f2846f730b505c33a0ca24b290811119e47f575332c |
| CatatEmasku_UX_Prototype_R06_R03.html | 9e3931524ed40dee161f21ab3e0cd3ba633e918e882275fe206eab4033569b28 |
| CatatEmasku_MomenEmas_R06.html | 5a41907a63edac1b62fc906dad73e4d47827d24162abab9f081e80a42f66cb8d |

Hash R06-R03 cocok dengan fingerprint yang ditetapkan pada DB-01. File BASE dan UX-SPEC diperiksa kembali; persetujuan DB-03–07 berasal dari percakapan aktual, bukan klaim bahwa seluruh transkrip chat lama berhasil dipulihkan. Register DB03–07 dikonsolidasikan secara semantik dengan ID asli; bukan transkripsi kata demi kata. Tidak ada data pengguna nyata yang diinventarisasi dari browser.

## 1. Product boundary dan prinsip desain

CatatEmasku adalah personal gold portfolio management, single-user/single-tenant/multi-device. Aplikasi harus dapat digunakan HP/PC tanpa membuka Spreadsheet untuk pencatatan biasa. Tidak ada registrasi publik, RBAC, kredensial platform emas, lokasi kustodian, nomor seri keping, marketplace, ERP atau akuntansi perusahaan. AuthN dan AuthZ pemilik wajib untuk baca/tulis privat. Enam tab tetap Dashboard, Riwayat Transaksi (Emas Saya dan Histori), Info Harga, Katalog, Kalkulator, Zakat. Dashboard memuat berat aktif, empat KPI, komposisi selektif dan tujuan bila digunakan; tidak menduplikasi Emas Saya, pengaturan harga atau panel diagnostik.

Scope: SALDO AWAL/BELI/JUAL; fisik batangan dan digital; satu kelompok produk/varian/gramasi atau satu akun produk per transaksi; Manual tunggal (identitas nyata tetap dicatat); koreksi/restore tervalidasi; alokasi tujuan opsional; valuasi otomatis/manual; estimator zakat. Deferred: multi-item dengan nominal gabungan, transfer antarplatform, konversi digital-fisik, hadiah/penyesuaian umum, OCR, return lanjutan, snapshot harian, administrasi/pembayaran zakat, pengingat haul. Tidak menambah field nominal per unit, biaya/pajak atau mode harga pada transaksi. Kalkulator simulasi terpisah.

Data pasar publik dari `hafidznrg/gold-price-tracker` JSON/CSV: `logammulia`, `pegadaian`, `galeri24`, `emasku` (HRTA), `ubslifestyle`, `lotusarchi` (GOLD-003B). Tidak menghidupkan endpoint lama. Ketersediaan, schema, lisensi/atribusi dan mapping produk/satuan tetap perlu qualification. Gangguan pasar tidak menghalangi pencatatan nominal aktual.

### 1.1 Mandatory Design Principles (CATAT-UXP-001)

| ID | Prinsip | Implementasi desain |
|---|---|---|
| UXP-01 | Clarity | Nominal aktual, modal, valuasi, hasil penjualan, state lengkap/parsial/unknown/invalid jelas |
| UXP-02 | Simplicity | Input kondisional, total amount only, tanpa kontrol teknis pada UI normal |
| UXP-03 | Efficiency | Master data reuse, default yang terbukti valid, batch access |
| UXP-04 | Integrity | Relasi, replay, exact arithmetic, commit dan audit; tidak mengorbankan akurasi |
| UXP-05 | Flexibility | Manual, lot tertentu, koreksi, realokasi, manual reference bila relevan |
| UXP-06 | Separation of Concerns | Ledger privat terpisah dari pasar, valuasi, kalkulator dan metode zakat |
| UXP-07 | Feature Minimalism | Tidak ada ledger saldo kedua, akun/role ERP, snapshot harian atau fitur teknis tambahan |
| UXP-08 | Automatic State Handling | Sistem mendeteksi saldo, harga, modal, konflik dan status commit |

Policy: sophisticated backend, simple frontend; progressive/conditional disclosure. Target 15–30 detik pencatatan biasa hanya sasaran usability, bukan SLA terukur. UI menyembunyikan jargon FIFO, MWA, UUID, mikrogram, revision, lock, replay; tetap menampilkan informasi relevan untuk keputusan pengguna.

## 2. Decision history dan architecture register

| Tahap | Opsi yang dipilih pengguna | Status | Hasil utama |
|---|---|---|---|
| DB-01 | C — Lean Ledger-Centric Domain Model | CONFIRMED | 9 business entities, 3 supporting concepts, stored vs derived |
| DB-02 | C — Selective Relational Model | CONFIRMED | REL-01–16, data ownership, no cascade |
| DB-03 | C — Deterministic Ledger Replay with Persisted Allocation | CONFIRMED | FIFO fisik, MWA digital, proportional remaining cost, conservative P&L |
| DB-04 | C — Derived Goal Allocation with Controlled Valuation Reference | CONFIRMED | Eligible FIFO realocation, persisted detail, owner-scoped valuation, stale >7 hari warning |
| DB-05 | C — Exact Arithmetic with Controlled Transactional Integrity | CONFIRMED | Fixed-point microgram, integer rupiah, half-up residual, version, single writer, durable intent/barrier |
| DB-06 | C — Selective Relational Spreadsheet with Controlled Atomic Commit | CONFIRMED | Satu Spreadsheet privat, 13 sheet/149 kolom, canonical text, UUID, immutable sets |
| DB-07 | C — Verified Selective Migration with Clean-Start Option | CONFIRMED | Selective migration/clean start, manifest, quarantine, isolated restore, generation boundary |

Alternatif ditolak: balance-centric, full event sourcing, saldo persisten independen, embedded goal/price sebagai saldo, Spreadsheet-native validation saja, sequential write yang tidak atomik, single sheet/fully normalized berlebihan/JSON seluruh ledger, direct legacy import dan dual-system sync. Controlled atomic batch adalah kandidat utama yang dipilih secara desain, bukan teknologi yang sudah terbukti pada deployment aktual. DB-01–02 berasal dari pembahasan asli; DB-03 semula terhenti di §22, diteruskan menggunakan fixture asli; DB-04–07 dirancang dan disetujui pada sesi kelanjutan ini. Tidak ada tanggal persetujuan historis yang ditebak.

### 2.1 Architecture overview

```mermaid
flowchart TD
  UI[Frontend R06-R03] --> API[Apps Script: Auth, Validation, Controlled Writer]
  API --> S[Private Spreadsheet: business facts and metadata]
  API --> PE[Shared Portfolio Engine: deterministic replay]
  S --> PE
  PE --> F[Physical FIFO / Specific ID]
  PE --> D[Digital MWA by account]
  PE --> G[Goal allocation]
  PE --> V[Valuation Engine]
  M[Public Momen Emas JSON/CSV] --> A[Qualified Market Adapter]
  A --> V
  PE --> O[Portfolio output: weight, active cost, realized P&L]
  V --> O
  O --> UI
  PE --> Z[Separate Zakat Domain Calculation]
  Z --> UI
```

Lokasi eksekusi adapter final dan deployment/auth/CORS belum diputuskan. Shared Portfolio Engine backend adalah otoritas saldo/modal, tidak ada kalkulasi otoritatif independen per tab. Frontend boleh preview saja. Valuasi terpisah dari replay; Zakat memakai saldo dasar yang sama tetapi harga/acuan dan metode domain sendiri.

## 3. Domain model, data ownership dan lifecycle

| ID | Konsep | Representasi fisik |
|---|---|---|
| ENT-01 | Gold Product | products |
| ENT-02 | Provider | providers |
| ENT-03 | Digital Account | digital_accounts |
| ENT-04 | Transaction | transactions |
| ENT-05 | Physical Acquisition Lot | identitas transaksi perolehan fisik (tanpa sheet sendiri) |
| ENT-06 | Sale Allocation | sale_allocations |
| ENT-07 | Investment Goal | investment_goals |
| ENT-08 | Goal Reallocation | goal_reallocations + goal_reallocation_details |
| ENT-09 | Valuation Reference | valuation_references |
| SUP-01 | Change History | change_history |
| SUP-02 | Operation Metadata | operations + app_settings revision |
| SUP-03 | Application Settings | app_settings |
| Technical data | Latest qualified observation | price_cache (bukan entitas bisnis tambahan) |

### 3.1 Relationship Register (DB-02, REL-01–16)

| ID | Relasi | Cardinality / syarat |
|---|---|---|
| REL-01 | Gold Product → Transaction | 1 : 0..N; setiap transaksi tepat satu produk |
| REL-02 | Provider → Transaction | 1 : 0..N; arah balik opsional 0..1 untuk Saldo Awal fisik |
| REL-03 | Gold Product digital → Digital Account | 1 : 0..N |
| REL-04 | Provider platform → Digital Account | 1 : 0..N |
| REL-05 | Digital Account → Transaction digital | 1 : 0..N; wajib akun yang kompatibel |
| REL-06 | Investment Goal → Transaction perolehan | 1 : 0..N; arah balik 0..1 |
| REL-07 | Transaction perolehan fisik → Physical Lot | 1 : 1 hanya BUY/OPENING_BALANCE fisik |
| REL-08 | Transaction penjualan → Sale Allocation | 1 : 1..N pada set aktif; versi historis dapat lebih banyak |
| REL-09 | Physical Lot → Sale Allocation fisik | 1 : 0..N |
| REL-10 | Digital Account → Sale Allocation digital | 1 : 0..N |
| REL-11 | Investment Goal → Sale Allocation | 1 : 0..N; arah balik 0..1 |
| REL-12 | Physical Lot/Digital Account → Goal Reallocation | 1 : 0..N rincian |
| REL-13 | Investment Goal → Goal Reallocation asal/tujuan | 1 : 0..N; asal/tujuan masing-masing nullable, tidak boleh sama |
| REL-14 | Gold Product fisik → Valuation Reference aktif | 1 : 0..1 |
| REL-15 | Digital Account → Valuation Reference aktif | 1 : 0..1 |
| REL-16 | Gold Product → kandidat identitas pasar kompatibel | 1 : 0..N; relasi eksternal, bukan entitas bisnis ke-10 |

### 3.2 Data Ownership Matrix

| Informasi | Pemilik otoritatif | Konsumen |
|---|---|---|
| Identitas produk privat | Product master | Transaksi, Emas Saya |
| Penyedia | Provider master | Form, histori |
| Akun digital | Digital Account | Ledger, Emas Saya |
| Nominal aktual dan kuantitas perolehan | Transaction | Portfolio Engine |
| Sumber dan tujuan penjualan | Sale Allocation | Portfolio Engine |
| Nama dan target tujuan | Investment Goal | Dashboard, Emas Saya |
| Perubahan alokasi | Goal Reallocation | Portfolio Engine |
| Referensi harga terpilih | Valuation Reference | Valuation Engine |
| Harga publik | Momen Emas | Market Data Adapter |
| Saldo dan modal | Shared Portfolio Engine (derived) | Dashboard, Riwayat, Zakat |
| Estimasi zakat | Zakat Calculation Logic (derived) | Zakat |
| Histori perubahan | Change History | Koreksi, pemulihan |
| Status operasi | Operation Metadata | Backend |

Persisted: identitas produk/provider/akun, transaksi, pilihan awal tujuan, sale allocation, reallocation, goal master, valuation policy/manual price/date, change history, operation metadata/settings. Derived: sisa keping/gram, modal tersisa/terjual, MWA, P&L, saldo/progres tujuan, total portofolio, status zakat. Public external: katalog dan histori pasar penuh, harga terbaru, spread. Cache portfolio harus disposable/rebuildable; observasi harga terakhir merupakan data eksternal, tidak selalu dapat dibangun dari ledger jika sumber hilang (beda kelas cache).

### 3.3 Lifecycle dan identitas

UUID stabil; bukan nomor baris, nama atau timestamp sebagai satu-satunya identitas. Gold Product fisik dibedakan merek, produk, varian relevan, gramasi; provider transaksi independen. Produk digital dibedakan platform/produk; account bernama per platform/produk, cost pool independen. Jika satu akun valid, pilih otomatis; jika banyak, harus jelas. Manual adalah jalur input, bukan merek/provider fiktif. Identitas yang menentukan kompatibilitas/cost basis tidak boleh berubah bebas setelah berhistori; koreksi material wajib validasi dependensi. Nama/deskripsi dapat diperbaiki dengan ID tetap. Produk/provider berhistori tidak dihapus permanen; akun diarsipkan setelah saldo diselesaikan. Goal terarsip tetap dirujuk histori, tidak menerima alokasi baru; jika koreksi menghidupkan saldo aktif, selesaikan secara eksplisit (mis. reaktivasi), tanpa silent reassignment. Tujuan belum pernah dipakai dapat dihapus secara logis. Transaksi/reallocation soft delete; alokasi mengikuti pointer induk dan statusnya; tidak ada cascade delete. Change History append-only pada alur normal.

## 4. Transaction Ledger & Portfolio Model

### 4.1 Transaction contract

| Informasi | OPENING_BALANCE | BUY | SELL |
|---|---|---|---|
| ID, effective date/order, product | wajib | wajib | wajib |
| Account (digital) | wajib | wajib | wajib |
| Provider fisik | opsional | wajib | wajib |
| Provider digital | konteks akun | otomatis | otomatis |
| Quantity | keping fisik atau gram digital | sama | sama |
| Amount IDR | opsional (unknown atau nonnegatif) | positif | positif |
| Initial goal | opsional | opsional | tidak berlaku |
| Allocation set | tidak berlaku | tidak berlaku | wajib, minimal satu detail |
| Original acquisition date | opsional, tidak setelah tanggal efektif | tidak berlaku | tidak berlaku |
| Note | opsional | opsional | opsional |

SALDO AWAL menambah kepemilikan/modal jika diketahui, bukan arus kas BELI atau keuntungan. BELI menambah kuantitas/modal aktual. JUAL mengurangi kuantitas dan **modal terjual**, bukan sebesar dana diterima. Nominal BUY = total uang aktual dibayar termasuk biaya langsung; SELL = total net aktual diterima. Harga efektif/unit turunan saja. Tidak menggunakan harga pasar untuk cost basis. Jenis transaksi yang tidak mempunyai pembayaran/penerimaan normal bukan scope MVP; unknown nominal BUY/SELL tidak boleh disamakan dengan unknown cost SALDO AWAL.

### 4.2 Physical acquisition and allocation

Satu perolehan fisik membentuk satu lot dengan ID transaksi perolehan. Kuantitas utama keping integer, berat = keping × gramasi produk. Saldo lot = keping perolehan − total keping terjual. Goal bucket merupakan distribusi kuantitas, tidak memecah lot/cost basis. FIFO berlaku **di dalam kelompok eligible**, bukan global. Urutan penjualan: validasi identitas/kuantitas pada posisi efektif; hormati lot/tujuan eksplisit yang valid; gunakan unallocated untuk kuantitas tanpa pilihan eksplisit; minta pilihan hanya jika beberapa kemungkinan valid masih ada; jika seluruh/ satu pilihan pasti konsumsi, otomatis; FIFO dalam kelompok eligible. Pilihan lot dan tujuan bertentangan harus dikoreksi, bukan diganti. Persist sumber lot, kuantitas, goal per allocation set.

FIFO order: BUY menggunakan tanggal efektif; OPENING_BALANCE menggunakan tanggal perolehan asli valid jika ada, selain itu tanggal efektif sebagai fallback administratif, tie-break urutan stabil dan ID. Lot tidak tersedia sebelum posisi efektif OPENING_BALANCE meskipun tanggal asli lebih lama. Fallback bukan bukti haul. Pembelian backdated tidak mengganti alokasi penjualan/realokasi historis valid; perubahan alokasi memerlukan koreksi eksplisit.

Modal per lot jika diketahui: `cost_sold = HalfUp(remaining_cost × sold_pieces / remaining_pieces)`. Untuk satu transaksi, agregasi jumlah keping dari lot sama sebelum menghitung modal, walau tujuan berbeda. Jika seluruh sisa lot dijual, alokasikan seluruh residual. `remaining_cost_after = remaining_cost_before - cost_sold`. Modal terjual antar-lot dapat dijumlah bila diketahui. Tidak menyimpan modal per goal sebagai fakta baru.

### 4.3 Digital cost pool

Per product-scoped account, simpan fakta perolehan; tidak ada lot digital untuk modal. `Q_new=Q_old+Q_buy`, `C_new=C_old+C_buy` jika seluruh modal known. MWA = C/Q sebagai rasio eksak. SELL `cost_sold=HalfUp(C_before × Q_sold / Q_before)`; jika seluruh saldo habis, seluruh residual known cost dialokasikan. `C_after=C_before-cost_sold`; `Q_after=Q_before-Q_sold`. Tujuan tidak membuat pool baru. Set allocation digital mempertahankan sumber akun, goal, gram terjual. Pembelian/koreksi backdated dapat mengubah MWA historis secara sah, bukan nominal penerimaan/akun/alokasi historis tanpa koreksi eksplisit.

### 4.4 Unknown cost dan P&L

Unknown bukan nol. Lot fisik unknown independen dari lot known. Pool digital yang mengandung SALDO AWAL unknown tidak dapat menghasilkan average cost seluruh saldo, termasuk setelah pembelian known tercampur; penjualan sah tetap dapat dicatat. Saat pool habis, modal aktif menjadi zero, tetapi penjualan historis unknown tetap unknown. Pembelian baru membentuk basis known bila modal diketahui. Pelengkapan SALDO AWAL memerlukan replay. GAP-08 diputuskan: **Transaction-Level Conservative P&L** — jika sebagian modal dari transaksi penjualan unknown, realized P&L seluruh transaksi unknown; jangan membagi penerimaan antar-lot secara arbitrer; modal known tetap dikurangi dari lot asal. Agregasi realized hanya subtotal transaksi yang modalnya lengkap, diberi label parsial bila ada lainnya. No sales = realized 0; all sales unknown = unknown, bukan 0.

### 4.5 Chronological replay dan koreksi

Input: fakta committed yang sah, referensi identitas, set allocation/detail yang dipilih parent, tanggal/urutan efektif bersama, kebijakan perhitungan yang berlaku. Sort ascending berdasarkan effective date/order, bukan created_at atau nomor baris. Replay transaksi dan realokasi bersama; validasi setiap kejadian (bukan hanya saldo akhir). Abaikan record soft-deleted dan versi historis yang bukan active pointer; jangan melewati record aktif invalid seolah-olah valid. Preview candidate ledger tidak menulis record. Edit/hapus/restore: perubahan aman boleh langsung, material tampilkan dampak, invalid tolak dengan dependensi yang relevan. Simpan input jika aman, revalidate versi/revisi sebelum commit. Soft delete tidak menghapus allocation set; restore menggunakan set semula jika valid, bukan mencari pengganti diam-diam. Tidak ada reversal transaction atau alasan wajib pada UX. Audit before/after otomatis.

### 4.6 Portfolio output dan completeness

Output: Physical Portfolio State (lot, pcs, gram, sisa modal), Digital Portfolio State (saldo, pool, MWA), Sale Results (modal terjual/realized), Goal Allocation State, Portfolio Summary, Valuation Summary, Validation Results. Per indikator gunakan COMPLETE/PARTIAL/UNKNOWN/EMPTY; INVALID adalah kegagalan integritas, bukan missing data. Zero known berbeda dari unknown. Harga stale, loading, failure dan completeness bukan satu status global. Definisikan C = unit aktif modal known, V = unit aktif valuasi valid, P = C ∩ V. Total modal = subtotal C dengan label jika parsial; nilai = subtotal V; unrealized = Σ(nilai-modal) pada P saja. Persentase hanya jika lengkap dan denominator positif, tidak ada percent parsial; empty holdings menghasilkan saldo/modal/valuasi 0. Total gabungan realized + unrealized hanya jika lengkap, bukan KPI wajib, tidak dibagi modal aktif sebagai return keseluruhan. Realized historis tetap ada setelah saldo habis. Harga berubah tidak mengubah saldo, modal, realized. Zakat membaca saldo yang sama; kelayakan/haul, metode dan harga domain tetap gate tersendiri.

## 5. Goal Allocation & Valuation Model

### 5.1 Goals dan reallocation

Goal: ID, nama wajib, target berat positif opsional, target date opsional, lifecycle. Belum Dialokasikan = null goal ID, bukan master record. Per lot/akun, jumlah semua bucket termasuk null tepat sama dengan kepemilikan pada setiap posisi sah. Perolehan menambah initial goal; realokasi mengurangi bucket asal/menambah bucket tujuan; penjualan mengurangi goal dalam allocation set. Fisik alokasi keping utuh, digital mikrogram. Realokasi header-detail, satu produk fisik atau akun, satu asal/tujuan per tindakan; detail persisten berisi sumber dan kuantitas. Default FIFO eligible pada goal asal dengan optional specific identification; replay tidak mengulang pemilihan sumber lama. Tidak memecah modal/menambah pool. Asal dan tujuan berbeda, qty positif, tidak melebihi alokasi asal, sumber kompatibel. Realokasi normal tanggal bisnis WITA saat tindakan, urutan bersama; koreksi historis kondisional dengan dependency validation; tanggal masa depan tidak diizinkan. Tidak tampil sebagai transaksi finansial di Histori utama. Progress = active allocated grams / target ×100%; tanpa target tampilkan berat; angka boleh >100%, bar visual maksimum 100%; target tercapai bukan status permanen. Tidak ada target rupiah/kategori/warna/countdown/rekomendasi baru.

### 5.2 Valuation ownership dan compatibility

Kebijakan per Gold Product fisik atau Product-Scoped Digital Account, maksimal satu aktif per owner. Lot mengikuti produk, goal tidak punya policy independen. Pisahkan private product identity, valuation reference, external market identity dan price observation. Auto mapping hanya QUALIFIED; UNQUALIFIED/INCOMPATIBLE tidak digunakan otomatis. Cocok jenis aset, merek/platform, produk, varian, gramasi/cakupan tarif, unit, buyback (bukan harga jual provider), identitas sumber. Fisik provider transaksi boleh beda provider valuasi yang benar-benar kompatibel. Digital harus cocok platform/produk, jangan mencampur Pegadaian fisik dan Tabungan Emas. Kandidat awal: ANTAM/Logam Mulia, UBS/UBS Lifestyle, EMASKU/HRTA, Galeri24, Lotus Archi, Pegadaian digital/Tabungan Emas yang relevan. Tidak ada mapping qualified yang diklaim dari daftar ini; Treasury/IndoGold/manual product dapat memakai harga manual atau kandidat qualified jika ada. Market Adapter mengelola mapping version; perubahan external ID tidak mengubah histori privat.

Default awal: satu kandidat qualified atau default yang sudah qualified → otomatis; beberapa tanpa default jelas → pilihan di detail aset; tidak ada → unknown/manual. Pertahankan pilihan sampai perubahan eksplisit. Satu effective quote per owner/as-of. **AUTO:** exact product → compatible per-gram rate dalam referensi yang sama → last valid quote dari referensi yang sama → manual fallback yang kompatibel → unknown. Tidak silent provider switching. **MANUAL_PRIMARY:** quote manual valid mengalahkan otomatis; jika manual tidak valid/tidak tersedia, jangan diam-diam mengubah mode. Manual positive integer rupiah per keping fisik/per gram digital, tanggal wajib tidak masa depan, scope kompatibel; tidak dipakai ulang pada produk berbeda tanpa qualification. Perubahan reference/manual quote hanya mengubah valuasi/unrealized.

### 5.3 Price observation, freshness dan arithmetic

Price Date asli sumber ≠ Retrieved At ≠ last successful fetch ≠ valuation as-of. Price date tidak diganti tanggal fetch. Transparent Last Valid Price: >7 hari WITA = peringatan stale, **bukan expiry**; harga historis valid tetap mendahului manual fallback sampai user mengganti mode. Harga invalid/incompatible langsung dikeluarkan. Jika semua quotes tidak tersedia, unknown; ledger tetap usable. Price cache terakhir per qualified mapping/version/source/series/kind/unit; pertahankan tanggal asli; jangan timpa observasi lebih baru dengan observasi lebih lama karena fetch lebih baru. Cache tidak menaikkan revision; penulisannya dikoordinasikan. Price freshness berbeda dari valuation completeness.

Fisik `V=pieces × buyback_per_piece`; tarif per gram hanya dikonversi dengan gramasi bila qualified. Digital `V=grams × buyback_per_gram`. Preserve exact rational/decimal intermediate, aggregate before display rounding; adapter boleh menerima pecahan rupiah valid dari sumber. Valuation output: asset, qty, effective buyback/source/unit/date, estimated value, cost/valuation completeness, freshness, unrealized. Tidak menyimpan valuation summary sebagai fakta independen. Cache last-valid tidak sama dengan salinan seluruh histori; rebuild bila data tersedia, pertahankan observasi saat sumber hilang bila masih qualified.

## 6. Data Integrity & Precision Contract

### 6.1 Constraints

| ID | Constraint desain DB-05 |
|---|---|
| C-01 | ID unik/stabil |
| C-02 | ID tidak bergantung pada row |
| C-03 | Tepat satu product per transaction |
| C-04 | Akun digital kompatibel product/platform |
| C-05 | Transaksi fisik tidak punya account |
| C-06 | Sale Allocation merujuk SELL dan sumber valid |
| C-07 | Reallocation merujuk sumber/asal/tujuan sah |
| C-08 | Tepat satu owner Valuation Reference |
| C-09 | Maksimal satu active reference per owner |
| C-10 | No cascade delete historical references |

Backend menegakkan entity/domain/referential/temporal/quantitative/financial/lifecycle/operational integrity. Client validation hanya membantu UX. Sheet protection/data validation bukan pengganti backend. Integer positif keping, gramasi dan berat; maksimal 6 desimal gram. Field conditional sesuai §4.1. Tidak negatif pada setiap posisi efektif; Σ sale allocations = qty jual; Σ goal buckets = qty aktif; cocok asset type, product/account, sumber/goal dan parent set. Validate aggregate detail (termasuk duplikasi sumber). Date valid, no future, original date <= effective date. Metadata yang diwajibkan harus ada. Invalid data jangan dipetakan ke unknown.

### 6.2 Exact numerical representation

1 g = 1.000.000 µg. Parse string berat dengan koma atau titik secara tidak ambigu, reject >6 desimal tanpa silent rounding. 0,012345 g = 12345 µg; 0,000001 g = 1 µg. 0,1+0,2 = 300000 µg. Physical qty integer pieces; gramasi integer µg. Nominal aktual integer IDR; unknown opening cost null, known zero `0`. Nominal BUY/SELL normal positif. Operasi intermediate exact integer/rational/decimal; `Number` safe integer tidak cukup (1 miliar ×10 juta = 10^16). BigInt atau mekanisme exact setara hanya kandidat hingga Apps Script, serializer, API, cell round-trip dan batas nilai diuji. Canonical text (lihat §7) menghindari locale/precision conversion namun bukan bukti correctness parser/engine. Batas maksimum record/aggregate/intermediate dan runtime belum ditetapkan dari pengujian. Tidak boleh silent overflow.

Round Half Up untuk cost allocation nonnegatif: tepat setengah dibulatkan ke rupiah berikutnya. Final residual allocation menghabiskan modal ketika qty habis. Contoh 3 keping Rp7.000.000: jual satu → 2.333.333, jual satu → 2.333.334, jual terakhir → 2.333.333; total tepat 7.000.000. Jual dua dalam satu transaksi = 4.666.667, termasuk bila dari dua goals; tidak round per bucket. Digital sama dalam µg. Average cost hanya dibulatkan untuk display; tidak digunakan ulang sebagai basis hitung. Signed display tie simetris menjauhi nol. Valuasi/percent/progress/composition aggregate dari nilai eksak sebelum display rounding; dua nilai 2,4 masing-masing tampil 2 tetapi total tampil 5 (display rounding, bukan selisih ledger). Realized P&L sudah integer selisih. Pembulatan per transaksi dapat berbeda menurut urutan sah; determinisme dan conservation adalah syarat.

### 6.3 Temporal integrity

Effective date = calendar ISO YYYY-MM-DD WITA (Asia/Makassar); timestamps UTC ISO. Original acquisition date untuk provenance/FIFO, bukan availability; Price Date asli sumber. Effective order integer positif stabil per date, lintas transactions dan goal_reallocations. Default append setelah kejadian pada tanggal sama; backdated pun default append pada tanggal terpilih. Edit nominal/note preserve order; perubahan date/order memerlukan replay/preview material; restore posisi historis jika valid. Jangan mengurutkan otomatis semua BUY sebelum SELL. Nomor row, UUID dan timestamps bukan urutan bisnis. Deleted order tetap dicadangkan bila reuse mengganggu restore; controlled resequencing jika diperlukan dalam satu operasi yang tervalidasi dan diaudit. Format teknis/batas ukuran resequencing harus diuji.

### 6.4 Versioning dan history

Record Version awal 1, bertambah tiap perubahan bisnis; immutable details mempunyai versi implisit 1. Global Ledger Revision mencakup perubahan privat ledger/master/goal/reference, bertambah sekali per commit lintas record. Preview, rejection, cache refresh public tidak menaikkan. Record version dan expected revision diperiksa sebelum commit; konflik termasuk dua perangkat menjual saldo sama. Global coarse revision mungkin memicu konflik yang tidak langsung terkait; trade-off diterima untuk single-user. Change History before/after, operation ID, entity ID, action, version, timestamp, actor, committed revision; audit dan data bisnis satu logical commit. Enum DELETE pada dictionary berarti soft delete, bukan hard delete. Pembacaan memakai snapshot committed yang konsisten.

## 7. Physical Spreadsheet Schema & Complete Data Dictionary

### 7.1 Inventory dan encoding

Satu file privat, semua record business/metadata yang harus atomik berada pada file yang sama. Nama snake_case. Semua cell business dan metadata menggunakan canonical literal text; type logic di backend. ID UUID; INT string integer canonical; DECIMAL string desimal canonical; ENUM string; DATE calendar ISO; UTC timestamp ISO UTC; BOOL true/false; JSON canonical structured; NULL blank. Penulisan tidak menginterpretasi formula (literal string), termasuk input yang tampak formula. Blank hanya null pada field nullable/conditional, field wajib blank invalid; unknown opening vs known zero terpisah. Tipe cell, batas maksimum, parser, JSON size, actual read/write round-trip wajib diuji. No formula portfolio, no direct Spreadsheet entry, no credentials. Nomor baris alamat teknis sementara; batch read dan ID index dalam memori; pemindahan baris tidak mengubah ID/urutan. Header dilindungi; protection/hiding bukan security boundary.

| ID | Sheet | Kolom | Pattern |
|---|---|---:|---|
| S01 | products | 12 | Versioned |
| S02 | providers | 7 | Versioned |
| S03 | digital_accounts | 9 | Versioned |
| S04 | investment_goals | 9 | Versioned |
| S05 | transactions | 20 | Versioned |
| S06 | sale_allocations | 10 | Immutable set |
| S07 | goal_reallocations | 14 | Versioned header |
| S08 | goal_reallocation_details | 9 | Immutable set |
| S09 | valuation_references | 17 | Versioned |
| S10 | change_history | 12 | Append-only |
| S11 | operations | 14 | State-managed |
| S12 | app_settings | 5 | Controlled update |
| S13 | price_cache | 11 | Controlled upsert |
| **Total** | **13 sheets** | **149** | |

No physical_lots, digital_balances, portfolio_summary, goal_balances, sale_profits, daily_portfolio_history, market_catalog/history, zakat_records, users/roles. No extra permanent migration_records sheet. Notation R=required, O=optional, C=conditional, S=system managed; PK/FK logical, enforced by backend. Default fields not explicitly specified are unset until system/user valid input; no fabricated defaults. Common metadata expanded explicitly below to preserve all 149 columns.

### S01 — `products` (12 columns)

| Field | Type / key | Required | Contract / default |
|---|---|---|---|
| `product_id` | ID/PK | R/S | UUID stabil |
| `asset_type` | ENUM | R | PHYSICAL / DIGITAL |
| `brand_name` | TEXT | C | Wajib fisik; merek nyata |
| `product_name` | TEXT | R | Nama produk sebenarnya |
| `variant_name` | TEXT | O | Varian pembeda |
| `denomination_ug` | INT | C | Wajib positif fisik; kosong digital |
| `platform_provider_id` | ID/FK | C | providers.provider_id; wajib digital; kosong fisik |
| `status` | ENUM | R | ACTIVE (default) / ARCHIVED |
| `record_version` | INT | R/S | 1 saat create; increment tiap perubahan bisnis |
| `created_at` | UTC | R/S | Waktu record dibuat |
| `updated_at` | UTC | R/S | Waktu perubahan terakhir |
| `last_operation_id` | ID/FK | R/S | operations.operation_id; operasi terakhir |

**Constraints:** Identitas fisik berdasarkan brand/product/variant/denomination; digital berdasarkan platform/product. Jangan menggabung SKU berdasarkan kemiripan nama. Identitas berhistori hanya dikoreksi dengan validasi dependensi.

### S02 — `providers` (7 columns)

| Field | Type / key | Required | Contract / default |
|---|---|---|---|
| `provider_id` | ID/PK | R/S | UUID stabil |
| `provider_name` | TEXT | R | Nama penyedia sebenarnya |
| `status` | ENUM | R | ACTIVE (default) / ARCHIVED |
| `record_version` | INT | R/S | 1 saat create; increment tiap perubahan bisnis |
| `created_at` | UTC | R/S | Waktu record dibuat |
| `updated_at` | UTC | R/S | Waktu perubahan terakhir |
| `last_operation_id` | ID/FK | R/S | operations.operation_id; operasi terakhir |

**Constraints:** Provider terpisah dari produk dan sumber valuasi. Manual bukan nama provider. Referensi historis tetap dipertahankan.

### S03 — `digital_accounts` (9 columns)

| Field | Type / key | Required | Contract / default |
|---|---|---|---|
| `account_id` | ID/PK | R/S | UUID stabil |
| `product_id` | ID/FK | R | products.product_id; DIGITAL |
| `platform_provider_id` | ID/FK | R | providers.provider_id; harus sama dengan platform produk |
| `account_name` | TEXT | R | Nama akun yang dikenali pemilik |
| `status` | ENUM | R | ACTIVE (default) / ARCHIVED |
| `record_version` | INT | R/S | 1 saat create; increment tiap perubahan bisnis |
| `created_at` | UTC | R/S | Waktu record dibuat |
| `updated_at` | UTC | R/S | Waktu perubahan terakhir |
| `last_operation_id` | ID/FK | R/S | operations.operation_id; operasi terakhir |

**Constraints:** Redundansi platform dibatasi oleh constraint equality; akun tidak berpindah platform/produk secara bebas jika berhistori. Arsip setelah saldo selesai. Tanpa balance, MWA, PIN/token/kredensial.

### S04 — `investment_goals` (9 columns)

| Field | Type / key | Required | Contract / default |
|---|---|---|---|
| `goal_id` | ID/PK | R/S | UUID stabil |
| `goal_name` | TEXT | R | Nama nonempty setelah normalisasi |
| `target_weight_ug` | INT | O | Target positif jika tersedia |
| `target_date` | DATE | O | Tanggal target |
| `status` | ENUM | R | ACTIVE (default) / ARCHIVED / DELETED |
| `record_version` | INT | R/S | 1 saat create; increment tiap perubahan bisnis |
| `created_at` | UTC | R/S | Waktu record dibuat |
| `updated_at` | UTC | R/S | Waktu perubahan terakhir |
| `last_operation_id` | ID/FK | R/S | operations.operation_id; operasi terakhir |

**Constraints:** DELETED untuk goal tanpa histori yang dihapus secara logis. Goal berhistori diarsipkan setelah saldo aktif diselesaikan. Unallocated adalah null goal reference. Tidak menyimpan current_weight/progress/completed.

### S05 — `transactions` (20 columns)

| Field | Type / key | Required | Contract / default |
|---|---|---|---|
| `transaction_id` | ID/PK | R/S | UUID stabil; lot identity untuk perolehan fisik |
| `transaction_type` | ENUM | R | OPENING_BALANCE / BUY / SELL |
| `effective_date` | DATE | R | Tanggal bisnis WITA |
| `effective_order` | INT | R/S | Positif; ruang urutan bersama realokasi |
| `product_id` | ID/FK | R | products.product_id |
| `account_id` | ID/FK | C | digital_accounts.account_id; wajib digital, kosong fisik |
| `provider_id` | ID/FK | C | providers.provider_id; opsional opening fisik; wajib beli/jual fisik; digital konteks platform akun |
| `quantity_pcs` | INT | C | Positif integer fisik; kosong digital |
| `quantity_ug` | INT | C | Positif µg digital; kosong fisik |
| `amount_idr` | INT | C | Nominal aktual; opening nullable, nonnegatif bila known; BUY/SELL positif |
| `initial_goal_id` | ID/FK | C | investment_goals.goal_id; opsional perolehan; kosong SELL |
| `original_acquisition_date` | DATE | C | Opsional hanya OPENING_BALANCE |
| `sale_allocation_set_id` | ID | C/S | Pointer ke set aktif; wajib SELL, kosong perolehan |
| `note` | TEXT | O | Catatan opsional |
| `status` | ENUM | R | ACTIVE (default) / DELETED |
| `deleted_at` | UTC | C/S | Waktu soft delete aktif; kosong saat active |
| `record_version` | INT | R/S | 1 saat create; increment tiap perubahan bisnis |
| `created_at` | UTC | R/S | Waktu record dibuat |
| `updated_at` | UTC | R/S | Waktu perubahan terakhir |
| `last_operation_id` | ID/FK | R/S | operations.operation_id; operasi terakhir |

**Constraints:** Conditional matrix §4.1. Physical lot identity = transaction_id perolehan; tidak ada field lot_id independen. Total gram fisik turunan. Set pointer tetap saat edit nonmaterial, set baru bila alokasi berubah secara sah. Delete preserve pointer; restore setelah validasi.

### S06 — `sale_allocations` (10 columns)

| Field | Type / key | Required | Contract / default |
|---|---|---|---|
| `allocation_id` | ID/PK | R/S | UUID detail |
| `allocation_set_id` | ID | R/S | UUID kelompok immutable |
| `sale_transaction_id` | ID/FK | R | transactions.transaction_id; SELL induk |
| `source_lot_id` | ID/FK | C | transactions.transaction_id perolehan fisik |
| `source_account_id` | ID/FK | C | digital_accounts.account_id digital |
| `goal_id` | ID/FK | O | investment_goals.goal_id; null unallocated |
| `quantity_pcs` | INT | C | Keping fisik positif |
| `quantity_ug` | INT | C | Berat digital positif |
| `created_at` | UTC | R/S | Waktu pembentukan detail |
| `operation_id` | ID/FK | R/S | operations.operation_id pembentuk detail |

**Constraints:** Tepat satu jenis source dan qty. Set hanya dimiliki satu parent SELL; setiap detail cocok product/account, goal, posisi efektif; sum qty persis sesuai transaksi. Semua set immutable; parent menentukan aktif. Tidak menyimpan modal terjual. Set lama bukan transaksi aktif.

### S07 — `goal_reallocations` (14 columns)

| Field | Type / key | Required | Contract / default |
|---|---|---|---|
| `reallocation_id` | ID/PK | R/S | UUID header |
| `effective_date` | DATE | R/S | WITA default saat tindakan; koreksi kondisional |
| `effective_order` | INT | R/S | Ruang urutan bersama transactions |
| `product_id` | ID/FK | R | products.product_id |
| `account_id` | ID/FK | C | digital_accounts.account_id; wajib digital, kosong fisik |
| `from_goal_id` | ID/FK | O | investment_goals.goal_id; null unallocated |
| `to_goal_id` | ID/FK | O | investment_goals.goal_id; null unallocated |
| `detail_set_id` | ID | R/S | Pointer ke kelompok detail aktif |
| `status` | ENUM | R | ACTIVE (default) / DELETED |
| `deleted_at` | UTC | C/S | Waktu soft delete aktif |
| `record_version` | INT | R/S | 1 saat create; increment tiap perubahan bisnis |
| `created_at` | UTC | R/S | Waktu record dibuat |
| `updated_at` | UTC | R/S | Waktu perubahan terakhir |
| `last_operation_id` | ID/FK | R/S | operations.operation_id; operasi terakhir |

**Constraints:** Satu konteks product/account dan satu asal/tujuan per tindakan. Asal dan tujuan berbeda. Minimal satu detail sah. Koreksi header yang mengubah makna sumber/tujuan/kuantitas harus membentuk set baru dan mempertahankan before/after header.

### S08 — `goal_reallocation_details` (9 columns)

| Field | Type / key | Required | Contract / default |
|---|---|---|---|
| `detail_id` | ID/PK | R/S | UUID detail |
| `detail_set_id` | ID | R/S | UUID kelompok immutable |
| `reallocation_id` | ID/FK | R | goal_reallocations.reallocation_id |
| `source_lot_id` | ID/FK | C | transactions.transaction_id perolehan fisik |
| `source_account_id` | ID/FK | C | digital_accounts.account_id digital |
| `quantity_pcs` | INT | C | Keping positif fisik |
| `quantity_ug` | INT | C | µg positif digital |
| `created_at` | UTC | R/S | Waktu pembentukan |
| `operation_id` | ID/FK | R/S | operations.operation_id |

**Constraints:** Asal/tujuan diwarisi header versi yang relevan; set historis harus ditelusuri bersama snapshot header pada Change History, bukan konteks header terbaru. Tepat satu jenis sumber/qty; set tidak boleh dimiliki lebih dari satu header; tidak memecah modal.

### S09 — `valuation_references` (17 columns)

| Field | Type / key | Required | Contract / default |
|---|---|---|---|
| `reference_id` | ID/PK | R/S | UUID policy |
| `owner_type` | ENUM | R | PRODUCT / ACCOUNT |
| `product_id` | ID/FK | C | products.product_id; hanya fisik owner PRODUCT |
| `account_id` | ID/FK | C | digital_accounts.account_id; hanya owner ACCOUNT |
| `valuation_mode` | ENUM | R | AUTO / MANUAL_PRIMARY |
| `auto_mapping_id` | TEXT | C | ID qualified mapping adapter, jika ditetapkan |
| `auto_mapping_version` | TEXT | C | Versi mapping yang dipilih; wajib bila mapping ada |
| `manual_price_idr` | INT | O | Harga manual positif |
| `manual_price_date` | DATE | C | Wajib jika manual price ada |
| `manual_price_unit` | ENUM | C | PER_PIECE / PER_GRAM; sesuai owner |
| `manual_price_role` | ENUM | C | PRIMARY / FALLBACK; sesuai mode dan quote |
| `manual_scope_key` | TEXT | C | Identitas cakupan kompatibilitas manual |
| `status` | ENUM | R | ACTIVE (default) / ARCHIVED |
| `record_version` | INT | R/S | 1 saat create; increment tiap perubahan bisnis |
| `created_at` | UTC | R/S | Waktu record dibuat |
| `updated_at` | UTC | R/S | Waktu perubahan terakhir |
| `last_operation_id` | ID/FK | R/S | operations.operation_id; operasi terakhir |

**Constraints:** Tepat satu owner; maksimal satu active policy. AUTO tanpa qualified mapping boleh unresolved; optional manual fallback valid. MANUAL_PRIMARY mewajibkan harga, date, unit, role, scope valid. Mapping berubah harus dikualifikasi ulang, tidak silent switch.

### S10 — `change_history` (12 columns)

| Field | Type / key | Required | Contract / default |
|---|---|---|---|
| `change_id` | ID/PK | R/S | UUID perubahan |
| `operation_id` | ID/FK | R/S | operations.operation_id |
| `entity_type` | ENUM | R/S | Jenis entitas terdampak |
| `entity_id` | ID | R/S | ID record yang berubah |
| `action` | ENUM | R/S | CREATE / UPDATE / DELETE / RESTORE / ARCHIVE / REACTIVATE |
| `previous_version` | INT | C/S | Versi sebelumnya; null untuk create |
| `new_version` | INT | R/S | Versi baru; immutable detail create versi implisit 1 |
| `before_json` | JSON | C/S | Snapshot sebelumnya jika relevan |
| `after_json` | JSON | R/S | Snapshot sesudah perubahan |
| `changed_at` | UTC | R/S | Timestamp perubahan |
| `actor_id` | TEXT | R/S | Identitas pemilik terautentikasi |
| `committed_revision` | INT | R/S | Revision hasil operasi |

**Constraints:** Append-only. DELETE = soft delete. Perubahan induk merekam pointer lama/baru; konteks header lama dipertahankan. Tidak mencatat tiap refresh cache. Business changes dan history satu logical commit.

### S11 — `operations` (14 columns)

| Field | Type / key | Required | Contract / default |
|---|---|---|---|
| `operation_id` | ID/PK | R/S | Identitas idempotency stabil saat retry |
| `actor_id` | TEXT | R/S | Pemilik terautentikasi |
| `operation_type` | ENUM | R/S | Jenis operasi bisnis |
| `request_hash` | TEXT | R/S | Fingerprint payload kanonis termasuk konteks instance |
| `request_json` | JSON | R/S | Request bisnis kanonis; instance dan expected revision |
| `expected_revision` | INT | R/S | Revision dasar |
| `target_revision` | INT | C/S | Revision tujuan apabila commit |
| `plan_json` | JSON | C/S | Manifest perubahan, record IDs, versi, sets, history, instance, target fisik; wajib intent siap sebelum kirim batch |
| `status` | ENUM | R/S | PREPARED / COMMITTED / REJECTED / FAILED_CONFIRMED / UNCERTAIN |
| `prepared_at` | UTC | R/S | Waktu persiapan |
| `updated_at` | UTC | R/S | Perubahan status terakhir |
| `committed_at` | UTC | C/S | Waktu commit yang dipertahankan bersama batch; konfirmasi keberhasilan terpisah |
| `result_json` | JSON | C/S | Referensi hasil operasi committed |
| `failure_code` | TEXT | O/S | Kategori kegagalan yang diketahui |

**Constraints:** Operation type kandidat: CREATE_TRANSACTION, UPDATE_TRANSACTION, DELETE_TRANSACTION, RESTORE_TRANSACTION, CREATE_REALLOCATION, CORRECT_REALLOCATION, UPDATE_MASTER_DATA, UPDATE_GOAL, UPDATE_VALUATION_REFERENCE. Final enum pada API contract. Request/plan/result JSON bounded; kandidat 16.000 karakter masing-masing, belum teruji. PREPARED yang belum terkonfirmasi juga barrier; tidak overwrite COMMITTED dengan UNCERTAIN. Tidak ada secret.

### S12 — `app_settings` (5 columns)

| Field | Type / key | Required | Contract / default |
|---|---|---|---|
| `setting_key` | TEXT/PK | R | Nama key unik |
| `value_type` | ENUM | R | TEXT / INT / BOOL / JSON |
| `setting_value` | TEXT | R | Nilai kanonis sesuai type |
| `updated_at` | UTC | R/S | Timestamp perubahan |
| `last_operation_id` | ID/FK | C/S | operations.operation_id; boleh null saat bootstrap |

**Constraints:** Controlled update, bukan UI settings bebas. Tidak menyimpan secret. Perubahan schema/calculation rules melalui change control.

### S13 — `price_cache` (11 columns)

| Field | Type / key | Required | Contract / default |
|---|---|---|---|
| `cache_key` | TEXT/PK | R/S | Deterministik berdasarkan mapping/source/series/version/kind/unit |
| `mapping_id` | TEXT | R | Mapping kompatibilitas |
| `mapping_version` | TEXT | R | Versi mapping |
| `source_key` | TEXT | R | Sumber publik |
| `series_key` | TEXT | R | Identitas series |
| `quote_kind` | ENUM | R | EXACT_PRODUCT / COMPATIBLE_RATE |
| `price_unit` | ENUM | R | PER_PIECE / PER_GRAM |
| `price_idr` | DECIMAL | R | Harga observasi valid positif |
| `price_date` | DATE | R | Tanggal observasi asli |
| `retrieved_at` | UTC | R | Waktu fetch |
| `status` | ENUM | R | VALID / INVALIDATED |

**Constraints:** Last valid observation, bukan salinan histori. Invalidated mapping tidak boleh dipakai. Jangan timpa observasi valid baru dengan tanggal lebih lama. Cache key mencakup mapping_id agar scope yang berbeda tidak bercampur. Penulisan terkontrol, tanpa revisi bisnis.

### 7.2 Initial application settings (rows, not columns)

| Key | Value type | Initial value / disposition |
|---|---|---|
| database_instance_id | TEXT | UUID per active database generation |
| schema_version | TEXT | 1.0.0 candidate initial |
| ledger_revision | INT | 0 before business data initialization |
| business_timezone | TEXT | Asia/Makassar |
| weight_precision | INT | 6 |
| currency_code | TEXT | IDR |
| rounding_policy | TEXT | HALF_UP_RESIDUAL |
| stale_price_warning_days | INT | 7 |
| database_state | TEXT | INITIALIZING (initial state; activation contract pending) |
| calculation_policy_version | TEXT | Required; initial version naming/value to be finalized during technical qualification, not an invented historical value |

Added key is confirmed by DB-07; 13 sheets/149 columns remain. Use value types, not locale formatting. Changing precision, rounding or policy versions may require migration; do not reinterpret history silently.

### 7.3 Physical relationship and access contract

FK targets are enumerated in dictionary. `sale_allocation_set_id` and `detail_set_id` are logical group references, not independent sheet PKs; verify membership and ownership, minimal nonempty details, exactly one selected set per valid parent, no reuse across parents. Referential validation covers historical as well as active records. No direct FK between sale allocation and reallocation; common source, goal and effective order connect them. Historical immutable detail is interpreted with relevant parent snapshot. Backend batch reads canonical values, indexes IDs and group IDs, validates type/relationship/revision, replays, paginates Histori. Row position is transient; pending plan must be reconciled if layout changes. No cross-file atomicity assumption. No direct writes outside controlled writer. Data not yet migrated or initialized.

Capacity illustration retained from DB-06: 20 transactions/month × 60 months = 1.200 transactions; 0,6 sale details, 0,1 reallocation header, 0,15 reallocation detail, 2,5 changes, 1,5 operations per transaction gives 95.700 data cells across six sheets, excluding headers/master/grid allocation/payload size/overhead. Assumptions only; benchmark realistic volumes, history and quota. No sharding/partitioning/snapshot by default.

## 8. Persistence, Commit & Recovery Contract

### 8.1 Authority and prerequisites

Single Controlled Writer, owner authentication/authorization for every private read/write. Frontend cannot commit, write directly or assert success from preview. Apps Script lock candidate `getScriptLock()` protects only participating code, not arbitrary Spreadsheet editors. All private writers and coordinated readers must obey the same boundary; no external scripts/manual writes. One Sheets API `spreadsheets.batchUpdate` is the primary candidate for atomic business writes within one file; do not assume cross-file ACID, rollback from `flush()`, or conditional revision compare-and-swap in Sheets. The prior design review referenced Google documentation (see §12.5); runtime qualification still mandatory.

### 8.2 Operation protocol (design, not implementation)

1. Authenticate/authorize owner. Validate database instance identity and request shape. Operation ID is stable per request across retry; canonical payload hash includes business payload and expected context. Reject same ID with different payload. Committed retry returns prior result (after auth and generation checks), not a fresh transaction. Identical business values with different IDs are not necessarily duplicates.
2. Acquire common writer lock. Check unresolved durable intents/barrier; load current committed data; validate record version, global revision, parent ownership, dependencies. Build candidate replay. Preview material change without mutation. On commit after preview, validate against current revision and context again; stale/invalid candidate rejected.
3. Persist durable operation intent with expected revision, planned stable record IDs/versions/set IDs/history IDs, request hash, database instance and target identity, target revision and recovery manifest. Confirm durable intent before submitting business batch; if uncertain, do not send business batch. Operational metadata may exist without business facts; it is not a transaction.
4. Submit one atomic batch containing changed master/parent/detail records, append history, operation COMMITTED marker/result and revision increment. Logical change includes new master records created during Manual entry. Only one revision increment per business operation. For sale, write parent + complete selected set + history + metadata + revision; correction changing allocations writes new set + parent pointer; realocation writes header/details. All relevant writes are on the same physical file. No partial success accepted.
5. Verify outcome before returning success. A lost response is not proof of failure. Confirm exact committed marker, revision, target IDs and manifest (and subsequent revisions if applicable). Cache rebuild failure must not retry the business mutation. Return committed result/appropriate state; frontend refreshes related views from committed data. Release lock safely. If uncertain, retain barrier across executions using durable evidence, not lock lifetime.

### 8.3 State and recovery contract

| Status | Meaning / safe action |
|---|---|
| PREPARED | Intent exists, business outcome not necessarily known; do not assume batch never sent after crash |
| COMMITTED | Atomic business mutation and marker confirmed; terminal success for that operation |
| REJECTED | Invalid/conflict before business mutation; no business revision increment |
| FAILED_CONFIRMED | Evidence proves mutation not applied and cannot still apply; retry same exact request only if valid against current context, otherwise new operation after reconciliation |
| UNCERTAIN | Outcome cannot be established; barrier prevents conflicting writes; no blind retry |

PREPARED may move to rejected/confirmed failure/committed/uncertain. UNCERTAIN can resolve to committed or confirmed failure only with evidence; it may remain unresolved. Do not require a separate write of UNCERTAIN if that write can regress a later COMMITTED marker. Absence of marker immediately after timeout is not proof of failure. No late batch may overwrite newer revision. Single writer lock alone cannot fence a previously sent request; pending barrier remains essential. If the platform cannot demonstrate a safe recovery protocol, keep GATE-CONSISTENCY open and reassess storage strategy rather than relax correctness. This is a critical blocker, not an implementation design already proven.

Consistent read must be demonstrated: coordinate with writer lock and/or verified revision protocol; no mixed snapshot across sheets. During uncertain operation, return only known-consistent committed view or explicit blocked state, never invented new balance. Price cache writes use controlled coordination, independent from business revision; do not interfere with unresolved batch. Plan row coordinates are transient; no blind replay after rows move. Controlled access denies direct edits; any out-of-band mutation must trigger integrity inspection, not silently reconcile as legitimate fact.

### 8.4 Failure and UX classification

| Failure | Expected behavior |
|---|---|
| Invalid input / reference / insufficient balance / historical dependency | Reject; no business mutation; practical feedback |
| Unauthorized | Deny before exposing private records or operation results |
| Revision conflict | Load current data, preserve draft if safe, revalidate user choice |
| Intent persistence uncertain | Do not submit business batch; reconcile durable intent |
| Batch rejects invalid subrequest | No partial business mutation considered valid; establish outcome |
| Commit succeeds, response lost | Reconcile Operation ID; return same result without duplicate |
| Timeout, outcome still possible | Pending barrier; no blind retry/overwrite |
| Reader during commit | Only known consistent committed view |
| Cache refresh fails post-commit | Rebuild/omit cache; do not repeat business write |
| App closes after commit | Committed data survives and can be retrieved |
| Integrity failure | Stop affected operations, report that data needs verification |

UX-04 §6.4: distinguish confirmed not saved vs unknown status; keep draft if safe; no false success. Recheck status with same ID, not automatic fresh request. Backend must handle recovery even if frontend closes. Platform API contract, timeout/lock policy, status endpoint, evidence reconciliation, limits and deployment are CATAT-API-001/qualification tasks, not implemented here.

## 9. Migration, Backup & Cutover

### 9.1 Existing data evidence and limitations

R06 legacy source seeds 3 demo records (`defaultInitialTransactions`) into LocalStorage `catat_emasku_txs` when missing, reads the same key, and uses a demo auth flag `catat_emasku_auth`. That demo authentication is not production auth; do not import flag or credentials. R06-R03 source has six sample transactions, two sample goals; `txs`, `products`, `goals`, `moves`, `refs`, `deleted` are prototype runtime objects; theme and bounded public price cache use LocalStorage. Static source inspection is not inspection of the actual browser contents; genuine transaction count, exports, user confirmation, source coverage and current storage state remain unknown. Do not assert migration is needed or not needed before inventory. Fixture and public data must not become user holdings. R06-R03 fingerprint matches original DB-01.

### 9.2 Verified Selective Migration with Clean-Start Option

Inventory and export only with authorization. Preserve read-only originals, source identity/device/export snapshot and fingerprint. Classify DEMO, VERIFIED_USER_DATA, UNVERIFIED, DUPLICATE_CANDIDATE, INVALID, PUBLIC_CACHE, UI_PREFERENCE, LEGACY_AUTH. Demo IDs are evidence candidates, not definitive exclusion if user modified records. Clean Start if owner confirms no real data to preserve (empty business ledger, no demo, initial settings only). If real data exists: historical migration where facts are complete, or Opening Balance Initialization when only current holdings at explicit cut-off can be confirmed. Mix across nonoverlapping ownership scopes only. Opening balance preserves cost if known, original date if proven, not reconstructed P&L; explicitly record historical coverage lost. Never count both an opening balance and the same historical acquisition. Backfill later requires coverage/dependency reconciliation, not ordinary duplicate detection alone.

### 9.3 Legacy mapping

| Source | Target | Transformation / constraint |
|---|---|---|
| R06 id | transactions.transaction_id | stable UUID mapping via manifest |
| type | transaction_type | BELI→BUY, JUAL→SELL, only actual supported facts |
| date | effective_date | valid calendar date |
| provider | providers + provider_id | actual provider identity |
| detailType, provider | products, digital_accounts | verified brand/product/variant/denomination/platform/account; not provider alone |
| weight | denomination_ug (physical) / quantity_ug (digital) | interpret meaning first; exact scale conversion |
| pieces | quantity_pcs | positive integer physical; not digital |
| totalAmount | amount_idr | actual total verified/reconciled, not automatic recomputation |
| pricePerUnit | source evidence only | ambiguous unit; no independent nominal in target |
| purpose | initial_goal_id / sale allocations | reconcile meaning; cannot infer all goal allocations |
| missing account/order/allocation | target appropriate fields | resolve evidence, administrative order only if valid/approved; otherwise quarantine |
| R06-R03 products | products/providers/digital_accounts | separate intertwined identity/reference |
| R06-R03 txs, txs[].alloc | transactions, sale_allocations | normalize qty/amount/date/ID; verify source/goal |
| goals | investment_goals | target exact µg |
| moves | goal_reallocations/details | preserve source evidence, don't invent allocation |
| refs | valuation_references | mode/date/unit/scope/mapping qualification |
| quote, price cache | price_cache / adapter | requalify if needed; not holdings |
| deleted | transactions.status/history if supported | preserve only available actual records; no invented before/after |
| nextId | UUID mapping | not production ID |
| theme and UI state | local presentation | no ledger entry |

### 9.4 Nominal, identity and allocation reconciliation

R06 form calculates `weight × pieces × pricePerUnit` but hardcoded demo uses per-piece-like values. Example demo records, not real holdings:

| Demo | weight | pieces | pricePerUnit | stored totalAmount | form formula |
|---|---:|---:|---:|---:|---:|
| tx_101 | 10 | 1 | 13.500.000 | 13.500.000 | 135.000.000 |
| tx_102 | 5 | 2 | 6.700.000 | 13.400.000 | 67.000.000 |
| tx_103 | 5 | 1 | 7.250.000 | 7.250.000 | 36.250.000 |

Do not blindly recalculate totalAmount or use current market price to infer actual payment. Verify source evidence/owner confirmation; preserve actual total; contradictory BUY/SELL quarantined until resolved. Unknown opening cost allowed. Demo tx_101 buys one 10g bar, tx_103 sells one 5g bar in same ANTAM context; without independent 5g acquisition, invalid under whole-piece SKU rules. Do not split 10g into two 5g or create fictional lot. For sale/reallocation provenance: A explicit evidence → preserve; B reconstructed candidate from valid inputs/confirmed rules → approval and label administrative reconstruction, not observed historical fact; C ambiguous materially → quarantine. Digital pool must include complete relevant historical scope; no unsupported cost pool mixing. Date/created_at distinction: new technical migration timestamp is not original creation date; don't fabricate originals. No reconstructing historical change history not evidenced.

### 9.5 Dedupe and quarantine

Manifest contains migration batch ID, source dataset ID, source record ID, fingerprint, target ID, approved disposition, transformation, allocation provenance, dependency scope, source/target reconciliation, execution Operation IDs, exceptions, approval and verification. Preserve source originals and private manifest as external controlled archive; link via existing operation request/plan/result metadata (no added sheet). Archive durability/protection/access and manifest linkage across crash/restore need qualification; do not rely on non-atomic external manifest update for idempotency. Retain target IDs and evidence in committed operation metadata; verify retry against committed facts. Source identity same already imported → no second acquisition; source changed → explicit reconcile; identical values different IDs → duplicate candidate only. Check across device exports and opening coverage. Fingerprint alone does not prove duplicate business event.

| Code | Quarantine reason |
|---|---|
| Q-01 | Demo vs real unverified |
| Q-02 | Ambiguous product identity |
| Q-03 | Account missing/unidentified |
| Q-04 | Conflicting amount |
| Q-05 | Invalid quantity/precision |
| Q-06 | Invalid/ambiguous date or order |
| Q-07 | Insufficient compatible historical holding |
| Q-08 | Allocation evidence/reconciliation insufficient |
| Q-09 | Potential duplicate |
| Q-10 | Overlapping opening and historical coverage |

Source dispositions: ACCEPTED, EXCLUDED_DEMO, EXCLUDED_NON_LEDGER, DUPLICATE_CONFIRMED, QUARANTINED, SUPERSEDED_BY_OPENING. Each source row has explicit reason and target ID if applicable. Quarantined record not active; quarantine dependent events (physical lot and reallocation/sales; digital cost pool and subsequent dependent events). Cannot declare migrated portfolio complete merely because remaining subset replays; reconcile accepted coverage against confirmed holdings and explicitly resolve/exclude outstanding dependencies before activation. This is a clarification of DB07-12/13/20/26, not a new feature. Source archive unchanged; no auto deletion.

### 9.6 Staged execution, cutover and reconciliation

Future steps: inventory/export → classify → normalize → transform → candidate replay/validate → compare source/candidate/confirmed holdings → staging isolated → verify readback/backup/restore → owner approval and gates → controlled cutover. No dual-system write synchronization. Use staging same schema, no production traffic; bounded atomic units (each business operation complete), persistent manifest, pending barrier; final candidate whole ledger valid. Large import not giant batch; no split of indivisible operation. Reconcile every record disposition, per-product pcs/grams, per-account grams, actual amount, selected sets, active cost/completeness, realized P&L, goal totals, valuation/date, history, duplicate retries. Legacy incorrect totals are not normative expected results; explain differences due to confirmed new rules. Freeze old writer before final snapshot/cutover; verify no post-snapshot changes; activate target only with relevant gates and separate approval, post-cutover verify. Keep legacy read-only archive; not active entry source. Migration not a new public UI module.

### 9.7 Backup and isolated restore

Backup consistent committed revision of all business facts and metadata (all master/ledger/sets/goals/references/history/operations/settings; last-valid cache preferred), source archives/manifest and backend configuration separately protected; no secrets in frontend-accessible backups. Before migration/source change, before cutover, after migration, before schema changes, periodic operational backup. RPO/RTO/retention/cadence not yet measured/decided; require actual restore test. No copying only transactions. Avoid taking backup while pending writes unresolved unless explicitly isolated and labeled evidence, not committed restore point.

Restore: freeze writers, reconcile operations after backup revision, verify entire restored snapshot/replay/relationships, assign new database generation (`database_instance_id`), bind every request/intent to active instance and revision, reject stale-generation request or reconcile prior committed result; never auto-reapply operations missing from old backup. **Generation check alone does not cancel a previously sent batch.** For serious ambiguous writes, restore to separate isolated physical Spreadsheet and ensure old writer cannot target replacement; retain old file as evidence. Switch backend target only under controlled authorization/qualification; prove old requests cannot mutate new target. A late old batch may still affect old file: inspect evidence before deciding what facts are lost/need reconciliation. Rollback before cutover = discard candidate safely; after new writes = reconcile new committed facts, not blind rollback. Backup/restore integrity and recovery remain GATE-CONSISTENCY/GATE-MIGRATION obligations.

## 10. Traceability, Requirements and Verification Register

The following IDs retain their original stage and semantics. The registers are consolidated, not a list of distinct implementation modules. Overlapping acceptance criteria may share tests with traceability. All implementation test statuses = NOT RUN unless separate evidence later supplied. No fixture or manual arithmetic is an automated test. DB01/DB02 original requirements and acceptance tables were recovered from the supplied discussion files; DB03–07 use the approved conversation. Source baseline requirements/UX acceptance and risks remain applicable, not superseded by shorter DB restatements.

| Stage | Requirements | Acceptance criteria | Design status |
|---|---:|---:|---|
| DB-01 | 15 | 14 | CONFIRMED |
| DB-02 | 18 | 15 | CONFIRMED |
| DB-03 | 33 | 40 | CONFIRMED |
| DB-04 | 40 | 38 | CONFIRMED |
| DB-05 | 45 | 42 | CONFIRMED |
| DB-06 | 38 | 30 | CONFIRMED |
| DB-07 | 30 | 26 | CONFIRMED |
| **Total** | **219** | **205** | **7/7 confirmed; implementation 0/205 NOT RUN** |

### 10.1 Business rules and UX traceability

| Baseline rule | Primary DB stage / contract |
|---|---|
| BR-01 FIFO + Optional Specific Identification | DB01–03, DB05–06; §3/4/6/7 |
| BR-02 MWA per Account | DB02–03/05–06; §4.3 |
| BR-03 Flexible Opening Balance with Cost Completeness | DB03/05/07; §4.1/4.4/9 |
| BR-04 Hybrid Smart Purchase Entry | DB01–03/06; §4/7; UX-03 |
| BR-05 Hybrid Smart Sale Entry | DB03–06; §4/5/6/7; UX-03/05 |
| BR-06 Total Amount Only (final A) | DB03/05–07; §4.1/9.4 |
| BR-07 Smart Correction with Dependency Validation | DB03/05–06; §4.5/6/8; UX-04 |
| BR-08 Optional Smart Goal Allocation | DB02/04/06; §5.1/7; UX-05 |
| BR-09 Smart Default with Controlled Fallback | DB04–06; §5.2–3; UX-F02 |
| BR-10 Layered Portfolio Dashboard revised | DB03–05; §4.6; UX-02/06 |
| BR-11 High Precision Storage with Smart Display | DB05–07; §6/7/9 |
| BR-12 Zakat Data Consistency | DB03/04; §4.6; UX-07; domain GATE-ZAKAT remains |

| UX trace | Data implications |
|---|---|
| UX-01 B — Refined Existing Architecture | Six tabs, no duplication; §1/2 |
| UX-02 B — Dual View | Emas Saya and Histori read shared engine; §3/4 |
| UX-03 C — Context-Aware Dynamic Form | Conditional fields, exact amount, valid allocation; §4/6/7 |
| UX-04 C — Smart Contextual Correction | Replay, version/recovery/history; §4.5/8 |
| UX-05 C — Embedded Optional Goals | Nullable goal, derived state, realocation; §5.1 |
| UX-06 B — Selective Portfolio Dashboard | Four KPI, composition, partial/unknown; §4.6/5 |
| UX-07 C — Contextual Zakat Estimator | Shared base balance, distinct domain logic; §4.6 |
| UX-08 A — Approve & Consolidate | Cross-tab/state consistency; §4.6/8 |

UX-F01 identity split; F02 manual/auto valuation; F03 sale-as-of; F04 partial/unknown/stale/loading/zero; F05 return context after commit; F06 terminology/format; F07 conditional allocations; F08 account lifecycle/empty accounts; F09 empty state/no demo; F10 conditional zakat and confirmation not verification. All remain binding from UX-SPEC. UX-R01–12 and DBF findings preserved in §12.

### 10.2 DB-01 and DB-02 — Original registers

#### DB-01 — Requirements

| ID | Requirement |
|---|---|
| DB01-01 | Gunakan Lean Ledger-Centric Domain Model.                                                 |
| DB01-02 | Pisahkan identitas produk, penyedia, akun digital dan referensi harga secara konseptual.  |
| DB01-03 | Transaction menjadi sumber utama kejadian kepemilikan.                                    |
| DB01-04 | Tiga jenis transaksi menggunakan satu model ledger.                                       |
| DB01-05 | Lot fisik ditelusuri ke transaksi perolehan.                                              |
| DB01-06 | Alokasi penjualan fisik dan alokasi tujuan yang sah dipertahankan.                        |
| DB01-07 | Cost pool digital independen per akun dan produk.                                         |
| DB01-08 | Tujuan investasi bersifat opsional dan bukan kepemilikan baru.                            |
| DB01-09 | Realokasi merupakan kejadian bisnis nonkeuangan yang dapat ditelusuri.                    |
| DB01-10 | Valuation Reference tidak mengubah nominal transaksi aktual.                              |
| DB01-11 | Saldo, modal aktif, KPI dan progres merupakan data turunan.                               |
| DB01-12 | Data pasar publik tidak diduplikasi seluruhnya ke ledger privat.                          |
| DB01-13 | Histori perubahan dan metadata konsistensi dipertahankan sesuai kebutuhan.                |
| DB01-14 | Jumlah entitas konseptual tidak menentukan jumlah sheet.                                  |
| DB01-15 | Cache atau materialisasi, jika diperlukan, harus dapat direkonsiliasi dan dibangun ulang. |

#### DB-01 — Acceptance criteria (NOT RUN)

| ID | Scenario | Expected result |
|---|---|---|
| DB01-AC-01 | Produk sama dibeli dari dua provider | Identitas emas tetap konsisten         |
| DB01-AC-02 | ANTAM 5 g dan 10 g                   | Identitas produk terpisah              |
| DB01-AC-03 | Dua akun Pegadaian                   | Cost pool independen                   |
| DB01-AC-04 | Pembelian dua keping                 | Satu kelompok perolehan                |
| DB01-AC-05 | Penjualan dari beberapa lot          | Alokasi dapat ditelusuri               |
| DB01-AC-06 | Pembelian backdated                  | Tidak mengganti alokasi lama diam-diam |
| DB01-AC-07 | Realokasi tujuan                     | Berat dan modal total tetap            |
| DB01-AC-08 | Pembaruan harga pasar                | Nominal transaksi tetap                |
| DB01-AC-09 | Produk hilang dari katalog           | Histori transaksi tetap dapat dibaca   |
| DB01-AC-10 | Modal saldo awal belum diketahui     | Tidak dianggap nol                     |
| DB01-AC-11 | Data Dashboard dan Emas Saya         | Berasal dari ledger yang sama          |
| DB01-AC-12 | Penghitungan zakat                   | Tidak membentuk transaksi baru         |
| DB01-AC-13 | Koreksi/pemulihan transaksi          | Dependensi dapat ditelusuri            |
| DB01-AC-14 | Gangguan sumber harga                | Tidak menghilangkan fakta kepemilikan  |

#### DB-02 — Requirements

| ID | Requirement |
|---|---|
| DB02-01 | Gunakan Selective Relational Model.                                               |
| DB02-02 | Setiap transaksi mengacu pada satu identitas produk yang valid.                   |
| DB02-03 | Provider transaksi fisik terpisah dari identitas produk.                          |
| DB02-04 | Akun digital memiliki lingkup platform dan produk yang jelas.                     |
| DB02-05 | Transaksi digital wajib mengacu pada akun yang sesuai.                            |
| DB02-06 | Lot fisik ditelusuri melalui transaksi perolehan.                                 |
| DB02-07 | Penjualan memiliki rincian sumber, kuantitas dan tujuan yang sah.                 |
| DB02-08 | Penjualan digital mempertahankan alokasi tujuan tanpa membentuk lot digital.      |
| DB02-09 | Realokasi fisik mempertahankan rincian lot asal.                                  |
| DB02-10 | Realokasi tidak mengubah basis modal perolehan.                                   |
| DB02-11 | Satu kelompok aset memiliki maksimal satu kebijakan valuasi aktif.                |
| DB02-12 | Identitas produk privat tidak bergantung pada ketersediaan katalog publik.        |
| DB02-13 | Identitas record stabil dan tidak berdasarkan nomor baris atau nama.              |
| DB02-14 | Penghapusan tidak menyebabkan referensi historis rusak.                           |
| DB02-15 | Transaksi dan realokasi mengikuti urutan efektif yang konsisten.                  |
| DB02-16 | Setiap informasi mempunyai sumber kebenaran yang jelas.                           |
| DB02-17 | Operasi bisnis lintas record dapat ditelusuri sebagai satu kesatuan.              |
| DB02-18 | Representasi relasi fisik di Spreadsheet ditentukan setelah model domain selesai. |

#### DB-02 — Acceptance criteria (NOT RUN)

| ID | Scenario | Expected result |
|---|---|---|
| DB02-AC-01 | Produk sama dibeli dari provider berbeda  | Kelompok produk tetap sama jika kompatibel       |
| DB02-AC-02 | Produk sama pada dua akun digital         | Saldo dan modal tidak bercampur                  |
| DB02-AC-03 | Pembelian fisik dua keping                | Satu identitas lot perolehan                     |
| DB02-AC-04 | Penjualan mengambil beberapa lot          | Seluruh sumber dapat ditelusuri                  |
| DB02-AC-05 | Satu lot terbagi ke beberapa tujuan       | Alokasi penjualan mencatat tujuan yang dikurangi |
| DB02-AC-06 | Penjualan digital lintas tujuan           | Alokasi tujuan tetap dapat direkonsiliasi        |
| DB02-AC-07 | Realokasi beberapa lot                    | Rincian sumber tidak hilang                      |
| DB02-AC-08 | Realokasi tanpa penjualan                 | Modal dan kepemilikan total tidak berubah        |
| DB02-AC-09 | Nama akun diubah                          | Identitas transaksi tetap valid                  |
| DB02-AC-10 | Produk hilang dari katalog                | Histori tetap dapat dibaca                       |
| DB02-AC-11 | Referensi valuasi diganti                 | Nominal aktual tidak berubah                     |
| DB02-AC-12 | Hapus transaksi dengan dependensi         | Ditolak tanpa cascade delete                     |
| DB02-AC-13 | Realokasi dan penjualan pada tanggal sama | Urutan kejadian dapat ditentukan                 |
| DB02-AC-14 | Penyimpanan sebagian gagal                | Tidak dianggap operasi sah                       |
| DB02-AC-15 | Nomor baris penyimpanan berubah           | Hubungan antardata tetap valid                   |

### 10.3 DB-03 — Confirmed requirements

| ID | Requirement | Trace |
|---|---|---|
| DB03-01 | Ledger aktif dan alokasi sah merupakan sumber kebenaran portofolio. | DB-01/02, INV-10 |
| DB03-02 | Ledger mendukung SALDO AWAL, BELI, JUAL dengan informasi kondisional. | BR-03/04/05 |
| DB03-03 | Total Amount Only; nominal turunan bukan input independen. | BR-06 |
| DB03-04 | SALDO AWAL menambah kepemilikan dan modal jika diketahui; bukan cash flow BELI. | BR-03 |
| DB03-05 | Setiap perolehan fisik membentuk satu Acquisition-Derived Lot. | BR-01, REL-07 |
| DB03-06 | Identitas lot ditelusuri dari perolehan tanpa menduplikasi fakta bisnis. | DB-02 |
| DB03-07 | Keping fisik utuh dan identitas produk/gramasi kompatibel. | BR-01/11, INV-02 |
| DB03-08 | Penjualan mengikuti pilihan eksplisit, unallocated, pemilihan tujuan kondisional, FIFO eligible. | BR-05, FIND-01 |
| DB03-09 | FIFO saldo awal memakai original acquisition date valid, fallback administratif, stable tie-break. | BR-01/03/11 |
| DB03-10 | Persist sumber lot, kuantitas dan tujuan penjualan fisik. | REL-08/09/11 |
| DB03-11 | Modal terjual fisik proporsional dari remaining cost dan remaining pieces; residual saat habis. | BR-01/11, INV-04 |
| DB03-12 | Agregasi qty dari lot sama sebelum pembulatan modal, bukan per tujuan. | BR-08/11, INV-08 |
| DB03-13 | Cost pool digital independen per product-scoped account. | BR-02, REL-03/05 |
| DB03-14 | Cost basis digital MWA sebelum penjualan. | BR-02 |
| DB03-15 | Persist alokasi tujuan penjualan digital. | BR-05/08, REL-10/11 |
| DB03-16 | Unknown cost per lot fisik/pool digital bukan Rp0. | BR-02/03, INV-05 |
| DB03-17 | Pool digital unknown menjadi modal aktif Rp0 ketika qty habis; P&L historis tidak otomatis berubah. | BR-02 |
| DB03-18 | Mixed known/unknown sale: Transaction-Level Conservative P&L. | GAP-08, AC-58 |
| DB03-19 | Transaksi dan realokasi memakai urutan efektif bersama. | BR-11 |
| DB03-20 | Backdated fisik tidak mengganti alokasi historis valid. | BR-01/07 |
| DB03-21 | Replay digital dapat merekonsiliasi cost basis tanpa mengganti qty, penerimaan, akun, tujuan historis. | BR-02/07 |
| DB03-22 | Edit/hapus/restore validasi seluruh dependensi terdampak. | BR-07, UX-04 |
| DB03-23 | Alokasi invalid tidak diganti diam-diam. | BR-07 |
| DB03-24 | Realokasi tidak mengubah kuantitas total atau cost basis. | BR-08, INV-08 |
| DB03-25 | Preview pada kandidat ledger tanpa persistence. | UX-04 |
| DB03-26 | Commit revalidasi versi dan kondisi ledger terkini. | BR-07, INV-11/14 |
| DB03-27 | Operasi belum sah, deleted, versi historis bukan ledger aktif. | INV-09/14 |
| DB03-28 | Shared Portfolio Engine menghasilkan saldo, modal, sale results, goals, validation results secara konsisten. | BR-10, INV-12 |
| DB03-29 | Modal, valuasi dan P&L memiliki completeness masing-masing. | BR-10, INV-15 |
| DB03-30 | Valuation terpisah dari cost basis. | BR-09, INV-06 |
| DB03-31 | Saldo/hasil kalkulasi bukan fakta independen editable. | DB-01/02 |
| DB03-32 | Cache/snapshot/materialized projection opsional dan rebuildable. | DB-01 |
| DB03-33 | Input, urutan, kebijakan identik menghasilkan output deterministik. | INV-10, AC-57 |

#### DB-03 — Acceptance criteria (NOT RUN)

| ID | Scenario | Expected result |
|---|---|---|
| DB03-AC-01 | Opening 2 × ANTAM 5g cost Rp18m | One lot, 10g, Rp18m; no new buy cash flow |
| DB03-AC-02 | Buy 3 pieces same product | One lot identity |
| DB03-AC-03 | Buy 5g and 10g products | Separate denominations |
| DB03-AC-04 | Sell 0,5 physical piece | Reject, unchanged ledger |
| DB03-AC-05 | Older goal lot and younger eligible unallocated sufficient | Unallocated first |
| DB03-AC-06 | Explicit valid lot or goal | Honor selection |
| DB03-AC-07 | Conflicting explicit lot/goal | Reject without substitution |
| DB03-AC-08 | Opening with original acquisition date | FIFO priority date; unavailable before effective position |
| DB03-AC-09 | Sell 3-piece Rp7m lot gradually | Total sold cost Rp7m, residual zero |
| DB03-AC-10 | Same lot sale split across goals | Same cost as unsplit identical sale quantity |
| DB03-AC-11 | Digital BUY 3g Rp6m + 2g Rp4,5m | 5g, MWA Rp2,1m/g |
| DB03-AC-12 | Sell 2g from prior pool for Rp4,6m | Sold cost Rp4,2m, active Rp6,3m, profit Rp400k |
| DB03-AC-13 | Two accounts same digital product | Independent pools |
| DB03-AC-14 | Digital sale across goals | Correct goal qty, MWA whole account |
| DB03-AC-15 | Known and unknown physical lot | Known subtotal retained |
| DB03-AC-16 | Unknown digital opening mixes with known buy | Pool average unknown |
| DB03-AC-17 | Unknown pool exhausted, then new buy | New active basis known; historic unknown realized remains |
| DB03-AC-18 | Sell 2 lots, one unknown | Transaction P&L unknown; known lot cost still reduced |
| DB03-AC-19 | Complete opening cost | Replay affected sales and modal |
| DB03-AC-20 | Same-day BUY/SELL reordered | Same qty possible, cost/P&L follow order |
| DB03-AC-21 | Add older backdated physical purchase | Keep valid historical allocation |
| DB03-AC-22 | Add digital buy before old sale | Recalculate MWA; sale facts retained |
| DB03-AC-23 | Correct partially sold lot cost | Update active and realized, same allocations |
| DB03-AC-24 | Delete acquisition used by sale | Reject dependency |
| DB03-AC-25 | Delete valid sale | Restore qty, cost, goal through replay |
| DB03-AC-26 | Restore sale with valid original set | Use original set |
| DB03-AC-27 | Restore with invalid original set | Reject no silent reassignment |
| DB03-AC-28 | Correction invalidates later reallocation | Reject preserve prior data |
| DB03-AC-29 | Preview material correction | No persistent mutation |
| DB03-AC-30 | Other device changes ledger after preview | Revalidate; no stale preview commit |
| DB03-AC-31 | Unconfirmed/deleted records | Not active facts |
| DB03-AC-32 | Six-transaction fixture | 13g, active cost Rp26,3m, realized Rp2,9m |
| DB03-AC-33 | Fixture with illustrative quotes | Value Rp29,75m, unrealized Rp3,45m /13,12% |
| DB03-AC-34 | Refresh market price | Balance, cost, realized unchanged |
| DB03-AC-35 | Momen Emas unavailable | Ledger usable; valuation completeness correct |
| DB03-AC-36 | Price known, cost partial | Unrealized on matched subset |
| DB03-AC-37 | Sell all holdings | Zero active qty/cost/value, preserve historic P&L |
| DB03-AC-38 | Reallocate without sale | Total qty/cost/P&L unchanged |
| DB03-AC-39 | Repeat same replay | Identical output |
| DB03-AC-40 | Dashboard, Emas Saya, Zakat same ledger | Consistent base balance |

### 10.4 DB-04 — Confirmed requirements

| ID | Requirement | Trace |
|---|---|---|
| DB04-01 | Goal memiliki ID stabil, nama wajib, target opsional. | BR-08, UX-05 |
| DB04-02 | Unallocated = null goal reference; bukan master goal. | DB-02, REL-06/11/13 |
| DB04-03 | Goal state diturunkan dari acquisition, realocation, sale allocation. | DB-03, INV-07 |
| DB04-04 | Alokasi fisik per lot dan keping utuh. | BR-01/08 |
| DB04-05 | Alokasi digital per account dan gram. | BR-02/08 |
| DB04-06 | Total allocation termasuk unallocated sama dengan holding setiap posisi sah. | INV-07 |
| DB04-07 | Goal Reallocation header-detail. | DB-02, REL-12/13 |
| DB04-08 | Persist sumber, asal, tujuan dan qty realokasi. | DB-02/03 |
| DB04-09 | Default FIFO eligible realocation dengan optional specific identification. | BR-08, UX-05 |
| DB04-10 | Replay persisted realocation details; jangan pilih ulang. | DB-03 |
| DB04-11 | Realokasi tidak membagi cost basis atau menciptakan pool digital baru. | INV-08, DB03-12/24 |
| DB04-12 | Realokasi normal current business date dan system order. | BR-11 |
| DB04-13 | Koreksi realokasi historis validasi dependensi. | BR-07 |
| DB04-14 | Ubah nama/target tanpa mengubah histori transaksi. | BR-08 |
| DB04-15 | Archive goal berhistori setelah saldo aktif selesai. | BR-08, UX-05 |
| DB04-16 | Koreksi yang menghidupkan saldo archived goal memerlukan penyelesaian eksplisit. | DB-03, BR-07/08 |
| DB04-17 | Progres active weight dapat >100% atau turun. | BR-08 |
| DB04-18 | Pisahkan identitas holding, valuation policy, market identity. | DB-01/02, BR-09 |
| DB04-19 | Valuation policy fisik per Gold Product. | REL-14 |
| DB04-20 | Valuation policy digital per Product-Scoped Account. | REL-15 |
| DB04-21 | Maksimal satu active reference per owner. | REL-14/15 |
| DB04-22 | Valuasi compatible buyback, bukan harga jual provider. | BR-09 |
| DB04-23 | Automatic reference hanya setelah qualification. | FIND-04, GATE-VALUATION |
| DB04-24 | Identitas privat independen dari perubahan katalog. | DB02-12 |
| DB04-25 | Default auto jika qualified candidate dan default diketahui valid. | BR-09 |
| DB04-26 | No silent valuation provider switching. | BR-09 |
| DB04-27 | Auto resolver: exact product → qualified per-gram → last valid same reference → manual fallback → unknown. | BR-09 |
| DB04-28 | Manual Primary overrides auto. | BR-09, UX-F02 |
| DB04-29 | Manual quote mempertahankan nominal/unit/date/scope. | BR-09 |
| DB04-30 | Price date tidak diganti fetch date. | BR-09 |
| DB04-31 | Last valid quote dengan tanggal asli; stale warning >7 hari, bukan expiry. | DBF-10, BR-09 |
| DB04-32 | Incompatible quote tidak boleh fallback. | FIND-04 |
| DB04-33 | Unavailable price unknown, bukan Rp0. | BR-09, INV-15 |
| DB04-34 | Manual product entry tidak menentukan valuation mode. | CTX-02A |
| DB04-35 | Goal state tidak menambah holding/cost basis. | INV-07/08 |
| DB04-36 | Valuation Engine memakai saldo sah tanpa mengubah actual amounts. | INV-06 |
| DB04-37 | Price/reference changes tidak mengubah realized P&L. | BR-09 |
| DB04-38 | Freshness, price completeness, cost completeness terpisah. | UX-F04 |
| DB04-39 | Cache mempertahankan reference identity, unit, original date. | BR-09 |
| DB04-40 | Tidak menyalin seluruh public catalog/history ke private storage. | DB01-12 |

#### DB-04 — Acceptance criteria (NOT RUN)

| ID | Scenario | Expected result |
|---|---|---|
| DB04-AC-01 | No goals used | All unallocated, no fake goal record |
| DB04-AC-02 | Create name-only goal | Valid without target |
| DB04-AC-03 | Split physical lot across goals | Same lot and exact total pcs |
| DB04-AC-04 | Split digital account across goals | One cost pool |
| DB04-AC-05 | Reallocate several eligible physical lots | Default FIFO |
| DB04-AC-06 | Explicit specific lot | Honor valid choice |
| DB04-AC-07 | Reallocation exceeds source goal balance | Reject |
| DB04-AC-08 | Fractional piece reallocation | Reject |
| DB04-AC-09 | Reallocate lot costing Rp7m | No cost split or new rounding |
| DB04-AC-10 | Replay after backdated buy | Keep valid historical reallocation sources |
| DB04-AC-11 | Correction invalidates reallocation source | Reject if dependencies invalid |
| DB04-AC-12 | Archive goal with active qty | Require resolution of allocations |
| DB04-AC-13 | Correction revives archived goal balance | Explicit resolution required |
| DB04-AC-14 | Target 20g, active 25g | 125% progress |
| DB04-AC-15 | Sale reduces goal holding | Progress recalculated |
| DB04-AC-16 | Rename/change goal target | No transaction or modal change |
| DB04-AC-17 | Same-day reallocation/sale | Effective order honored |
| DB04-AC-18 | Valid normal reallocation | Total weight/cost/P&L unchanged |
| DB04-AC-19 | Multiple compatible physical lots | One product valuation policy |
| DB04-AC-20 | Two digital accounts same platform | Independent valuation policies |
| DB04-AC-21 | Exact product quote available | Use quote |
| DB04-AC-22 | Exact unavailable, compatible per-gram available | Use qualified rate |
| DB04-AC-23 | Per-gram rate not qualified | Do not use automatically |
| DB04-AC-24 | Different provider offers higher buyback | No automatic switch |
| DB04-AC-25 | Latest unavailable, valid last quote exists | Use last quote and original date |
| DB04-AC-26 | All auto unavailable, valid manual fallback | Use manual fallback |
| DB04-AC-27 | Manual Primary active | Override auto |
| DB04-AC-28 | Auto quote returns in AUTO mode | Return to selected auto reference |
| DB04-AC-29 | No valid quote | Unknown not zero |
| DB04-AC-30 | Quote dated 9 Dec fetched 12 Dec | Date remains 9 Dec |
| DB04-AC-31 | Valid quote age >7 days | Stale warning, not auto expiry |
| DB04-AC-32 | Manual quote different denomination | Do not apply incorrectly |
| DB04-AC-33 | Future-dated manual quote | Reject |
| DB04-AC-34 | Manual product has qualified automatic candidate | Can use automatic reference |
| DB04-AC-35 | External catalog ID/name changes | Private historic identity intact |
| DB04-AC-36 | Refresh market data | Change valuation not ledger |
| DB04-AC-37 | Some holdings lack quote | Correct partial/unknown metrics |
| DB04-AC-38 | Market failure during transaction entry | Actual amount entry remains possible |

### 10.5 DB-05 — Confirmed requirements

| ID | Requirement | Trace |
|---|---|---|
| DB05-01 | Backend otoritas akhir domain validation. | NFR-01/03/04 |
| DB05-02 | Setiap record ID stabil dan unik. | DB02-13 |
| DB05-03 | Product/provider/account/transaction memenuhi conditional constraints. | DB-02/03 |
| DB05-04 | Sale Allocation dan Goal Reallocation merujuk source sah. | DB-03/04 |
| DB05-05 | Saldo dan alokasi tidak negatif di setiap effective order. | INV-01 |
| DB05-06 | Total sale allocation tepat sama dengan qty jual. | INV-03 |
| DB05-07 | Total goal allocation tepat sama dengan holding aktif. | INV-07 |
| DB05-08 | Keping fisik integer positif. | INV-02 |
| DB05-09 | Internal weight fixed-point integer µg. | BR-11 |
| DB05-10 | Input gram max 6 desimal tanpa silent rounding. | BR-11 |
| DB05-11 | Actual amount integer IDR; opening cost dapat unknown. | BR-03/06 |
| DB05-12 | Exact intermediate arithmetic, no silent overflow. | GATE-NUMERIC |
| DB05-13 | Storage/exchange harus round-trip precision test. | GATE-NUMERIC |
| DB05-14 | Cost allocation Round Half Up untuk nonnegatif. | BR-11 |
| DB05-15 | Seluruh residual known cost dialokasikan saat lot/pool habis. | INV-04 |
| DB05-16 | Agregasi same-lot sale qty sebelum cost rounding. | DB03-12 |
| DB05-17 | Display-rounded average cost bukan basis hitung. | BR-02/11 |
| DB05-18 | Valuation dan percent aggregate dari exact values sebelum display rounding. | BR-10/11 |
| DB05-19 | Unknown, zero, invalid dan partial berbeda. | INV-05/15 |
| DB05-20 | Effective date WITA terpisah dari technical timestamp. | BR-11 |
| DB05-21 | Stable shared effective order transaksi dan realokasi. | INV-10 |
| DB05-22 | Default kejadian baru append pada tanggal yang sama. | BR-11 |
| DB05-23 | Koreksi tanggal/urutan validasi histori terdampak. | BR-07/11 |
| DB05-24 | Record Version untuk individual concurrency. | DB-03, NFR-03 |
| DB05-25 | Global Ledger Revision mengidentifikasi committed private dataset. | NFR-03 |
| DB05-26 | Preview tidak mengubah data/version/revision. | BR-07 |
| DB05-27 | Stale version/revision tidak boleh dipaksakan. | AC-52 |
| DB05-28 | Change History before/after dan operation identity. | BR-07 |
| DB05-29 | Business record dan required history satu logical commit. | NFR-03/04 |
| DB05-30 | Single Controlled Writer untuk private writes. | GATE-CONSISTENCY |
| DB05-31 | Write memerlukan owner authentication/authorization. | GATE-AUTH |
| DB05-32 | Writer lock dan version validation melindungi commit. | NFR-03 |
| DB05-33 | Stable Operation ID untuk retry. | INV-11 |
| DB05-34 | Same Operation ID beda payload ditolak. | INV-11 |
| DB05-35 | Committed retry return prior result tanpa duplicate. | INV-11, AC-51 |
| DB05-36 | Durable intent sebelum business batch. | GATE-CONSISTENCY |
| DB05-37 | Atomic business changes atau proven equivalent consistency. | INV-14 |
| DB05-38 | Commit metadata dan revision bersama business changes. | DB-03, NFR-03 |
| DB05-39 | Unconfirmed records bukan valid ledger facts. | INV-14 |
| DB05-40 | Unknown commit bukan success atau failure tanpa bukti. | UX-04 §6.4 |
| DB05-41 | Pending barrier mencegah conflicting writes. | GATE-CONSISTENCY |
| DB05-42 | Reader memakai consistent committed state. | INV-12 |
| DB05-43 | Cache failure tidak mengulang business commit. | INV-11 |
| DB05-44 | Actionable errors dan preserve draft jika aman. | NFR-06 |
| DB05-45 | Platform capability, precision, concurrency, recovery dibuktikan sebelum private integration. | GATE-NUMERIC/CONSISTENCY |

#### DB-05 — Acceptance criteria (NOT RUN)

| ID | Scenario | Expected result |
|---|---|---|
| DB05-AC-01 | 0,1g + 0,2g | Exactly 0,3g |
| DB05-AC-02 | 0,012345g input with comma/dot | Same internal quantity |
| DB05-AC-03 | 0,0000001g input | Reject, no rounding |
| DB05-AC-04 | Fractional physical piece | Reject |
| DB05-AC-05 | 3 × 0,5g pieces | Exactly 1,5g |
| DB05-AC-06 | Intermediate exceeds Number safe integer | Exact or reject outside supported bounds |
| DB05-AC-07 | Persist/read boundary values | Identical round-trip |
| DB05-AC-08 | Three sales from Rp7m lot | Total sold cost Rp7m |
| DB05-AC-09 | Exact half rupiah allocation | Half Up |
| DB05-AC-10 | Same lot split across goals | No per-goal cost rounding |
| DB05-AC-11 | Digital sale exhausts pool | All known residual allocated |
| DB05-AC-12 | Opening without cost | Unknown not zero |
| DB05-AC-13 | Invalid amount | Reject, not normalized unknown |
| DB05-AC-14 | Multiple fractional valuation results | Aggregate before display rounding |
| DB05-AC-15 | Allocation exceeds source holding | Reject |
| DB05-AC-16 | Sale allocation sum mismatches sale qty | Reject |
| DB05-AC-17 | Digital account incompatible product | Reject |
| DB05-AC-18 | 00:30 WITA while UTC previous date | Correct business date |
| DB05-AC-19 | Future or invalid calendar date | Reject |
| DB05-AC-20 | Same-day BUY/SELL/reallocation | Replay effective order |
| DB05-AC-21 | Move Spreadsheet rows | Business order unchanged |
| DB05-AC-22 | Edit transaction amount | Same ID/order, increment version |
| DB05-AC-23 | Order correction causes historical oversell | Reject |
| DB05-AC-24 | Two devices edit same record version | Stale edit rejected |
| DB05-AC-25 | Two devices sell same holding | No oversell |
| DB05-AC-26 | Preview without commit | No data/version change |
| DB05-AC-27 | Material correction | Complete before/after history |
| DB05-AC-28 | Public market refresh | Ledger Revision unchanged |
| DB05-AC-29 | Transaction and multiple allocations | Committed together |
| DB05-AC-30 | Invalid batch subrequest | No partial valid ledger |
| DB05-AC-31 | Unconfirmed intent persistence | No business batch submitted |
| DB05-AC-32 | Double click with same Operation ID | At most one business commit |
| DB05-AC-33 | Same ID different payload | Reject |
| DB05-AC-34 | Commit succeeds response lost | Retry same result no duplicate |
| DB05-AC-35 | Timeout with possible late request | Uncertain and barrier |
| DB05-AC-36 | Proven pre-commit failure | Safe retry after validation |
| DB05-AC-37 | Backend stops pending | Recover proven status or safely remain blocked |
| DB05-AC-38 | Cache failure after commit | No repeated business commit |
| DB05-AC-39 | Reader during mutation | Consistent committed snapshot only |
| DB05-AC-40 | Unauthorized request | Reject without private leakage or mutation |
| DB05-AC-41 | Identical facts/order/rules | Exact identical replay output |
| DB05-AC-42 | Reference fixture | Expected all balances and KPIs |

### 10.6 DB-06 — Confirmed requirements

| ID | Requirement | Trace |
|---|---|---|
| DB06-01 | Selective Relational Spreadsheet. | DB-01/02 |
| DB06-02 | Semua sheet terkait atomic commit dalam satu private Spreadsheet. | DB-05 |
| DB06-03 | Inventory 13 sheet. | §7 |
| DB06-04 | Naming snake_case. | §7 |
| DB06-05 | UUID primary records dengan uniqueness validation. | DB-05 |
| DB06-06 | ID bukan row atau nama. | DB02-13 |
| DB06-07 | Canonical text encoding dengan typed backend parser. | DB05-13 |
| DB06-08 | Weight, amount, date, metadata round-trip validation. | GATE-NUMERIC |
| DB06-09 | Blank bukan zero otomatis. | INV-05 |
| DB06-10 | Pisahkan products/providers/digital_accounts. | DB01-02 |
| DB06-11 | Identitas produk/akun berhistori tidak diubah bebas. | DB-02 |
| DB06-12 | Satu transactions sheet untuk 3 jenis transaksi. | DB01-04 |
| DB06-13 | Lot melalui acquisition transaction ID. | DB03-06 |
| DB06-14 | Fisik pcs; digital µg. | DB05-09 |
| DB06-15 | Sale Allocation immutable sets dengan active parent pointer. | DB03-10/15 |
| DB06-16 | Soft delete preserve historical allocation sets. | BR-07 |
| DB06-17 | Goal Reallocation header-detail immutable detail set. | DB04-07/10 |
| DB06-18 | Unallocated tanpa master goal. | DB04-02 |
| DB06-19 | Shared effective order transaction/reallocation. | DB05-21 |
| DB06-20 | Tepat satu valuation owner type. | DB04-19/20 |
| DB06-21 | Auto mapping qualified dan version-controlled. | DB04-23 |
| DB06-22 | Manual price unit/date/mode/scope. | DB04-29 |
| DB06-23 | Price cache last observation only. | DB04-39/40 |
| DB06-24 | Cache refresh tanpa private revision increment. | DB05-25 |
| DB06-25 | Change History preserve changes and versions. | DB05-28/29 |
| DB06-26 | Operation Metadata identity/intent/fingerprint/status/result. | DB05-33–41 |
| DB06-27 | app_settings schema version dan global revision. | DB05-25 |
| DB06-28 | Business changes + required history satu logical commit. | DB05-29/37 |
| DB06-29 | Atomic batch candidate harus qualified. | GATE-CONSISTENCY |
| DB06-30 | Uncertain pending operation tidak diterobos. | DB05-41 |
| DB06-31 | Reads/writes consistent committed revision. | DB05-42 |
| DB06-32 | Batch read dan ID lookup. | NFR-08 |
| DB06-33 | Saldo/modal/P&L/progress tidak independent facts. | DB03-31 |
| DB06-34 | Literal data tidak dieksekusi formula. | NFR-01/04 |
| DB06-35 | Validasi field/JSON/batch limits sebelum commit. | GATE-CONSISTENCY |
| DB06-36 | No secrets/kredensial pada business sheets. | GATE-AUTH |
| DB06-37 | Controlled schema version/change/backup/migration. | DB-07 |
| DB06-38 | Physical schema qualified sebelum actual user data. | GATE-NUMERIC/CONSISTENCY/MIGRATION |

#### DB-06 — Acceptance criteria (NOT RUN)

| ID | Scenario | Expected result |
|---|---|---|
| DB06-AC-01 | Inventory validation | 13 sheets and headers as specified |
| DB06-AC-02 | Persist UUID | Preserved whole |
| DB06-AC-03 | Persist/read integer | Identical no precision conversion |
| DB06-AC-04 | Persist effective date | No calendar drift |
| DB06-AC-05 | Unknown opening amount vs zero | Distinguishable |
| DB06-AC-06 | Formula-like user input | Literal text not formula |
| DB06-AC-07 | Same product different provider | No incorrect duplicate identity |
| DB06-AC-08 | Different physical denomination | Distinct identity |
| DB06-AC-09 | Two digital accounts same platform | Independent pools |
| DB06-AC-10 | Physical acquisition | Lot traceable without separate sheet |
| DB06-AC-11 | Sale several lots | All sources recorded |
| DB06-AC-12 | Correct sale amount only | Allocation set unchanged |
| DB06-AC-13 | Correct allocation | New selected set; old retained |
| DB06-AC-14 | Soft delete and restore sale | Original allocation retained and validated |
| DB06-AC-15 | Realocate multiple lots | Header and all details consistent |
| DB06-AC-16 | Sale and realocation same date | Shared order correct |
| DB06-AC-17 | Two active valuation policies same owner | Reject |
| DB06-AC-18 | External mapping changes | Private identity unchanged; requalify if needed |
| DB06-AC-19 | Cache older quote | Original date preserved |
| DB06-AC-20 | One operation across sheets | Commit as a whole |
| DB06-AC-21 | Invalid batch subrequest | No partial write accepted as valid |
| DB06-AC-22 | Commit request timeout | Uncertain status traceable |
| DB06-AC-23 | Retry same Operation ID | No duplicates |
| DB06-AC-24 | Read during commit | No mixed revisions |
| DB06-AC-25 | Move rows | Lookup/replay remains valid |
| DB06-AC-26 | Oversize metadata | Reject before business batch |
| DB06-AC-27 | Unauthorized change/access | No private exposure or mutation |
| DB06-AC-28 | Six-transaction fixture | Expected balances and KPIs |
| DB06-AC-29 | Prototype mapping migration | Preserve verifiable facts |
| DB06-AC-30 | Incompatible schema version | Reject mutation until reconciliation |

### 10.7 DB-07 — Confirmed requirements

| ID | Requirement | Trace |
|---|---|---|
| DB07-01 | Verified Selective Migration with Clean-Start Option. | GAP-05 |
| DB07-02 | Pisahkan demo dan actual user records. | F13, UX-F09 |
| DB07-03 | Preserve source originals before transform. | GATE-MIGRATION |
| DB07-04 | Inventory actual data existence/count sebelum pilih mode. | GAP-05 |
| DB07-05 | Map legacy ID ke stable target ID. | DB06-05/06 |
| DB07-06 | Reconcile product/provider/account identities. | DB01-02 |
| DB07-07 | Jangan recompute actual total dari ambiguous pricePerUnit. | F13, AC-55 |
| DB07-08 | Unknown opening cost tetap unknown. | BR-03 |
| DB07-09 | Jangan mengarang original acquisition date. | BR-03/11 |
| DB07-10 | Physical sale cocok gramasi dan keping. | BR-01 |
| DB07-11 | Distinguish explicit allocation vs migration reconciliation. | DB03-10/15, DB04-10 |
| DB07-12 | Ambiguous/invalid records not active facts. | GAP-05 |
| DB07-13 | Quarantine mencakup affected historical dependencies. | BR-07 |
| DB07-14 | Idempotent migration via source identity + target mapping. | INV-11 |
| DB07-15 | Identical content bukan bukti duplicate business event. | DB05-33–35 |
| DB07-16 | No opening + history double counting. | REQ-03.4 |
| DB07-17 | Actual migration ke isolated candidate before cutover. | GATE-MIGRATION |
| DB07-18 | Manifest provenance, mapping, dispositions. | NFR-04 |
| DB07-19 | Import unit obey DB05/06 commit contract. | GATE-CONSISTENCY |
| DB07-20 | Entire candidate passes chronological replay and reconciliation. | INV-01–15 |
| DB07-21 | No demo/fixture in production. | UX-F09 |
| DB07-22 | Backup all facts and required recovery metadata. | GAP-02/05 |
| DB07-23 | Restore consistent database revision. | GATE-CONSISTENCY |
| DB07-24 | Instance boundary rejects stale-generation requests. | DB-AUD-05 |
| DB07-25 | Uncertain late write considered in restore/cutover. | DB-AUD-06/07 |
| DB07-26 | Cutover after relevant gates and owner approval. | GATE-MIGRATION/AUTH |
| DB07-27 | Post-new-write rollback requires explicit reconciliation. | GATE-CONSISTENCY |
| DB07-28 | Separate schema version vs calculation policy version. | DB-AUD-09 |
| DB07-29 | Retain DB01–06 decisions, requirements, invariants, design history. | CATAT-DB-001 |
| DB07-30 | DB-SPEC distinguishes confirmed design, pending details, evidence. | CATAT-DB-001 |

#### DB-07 — Acceptance criteria (NOT RUN)

| ID | Scenario | Expected result |
|---|---|---|
| DB07-AC-01 | No actual data to preserve | Clean Start, no demo transactions |
| DB07-AC-02 | Mixed demo and actual records | Only confirmed user data candidates |
| DB07-AC-03 | Reprocess same legacy ID | Same target UUID traceable |
| DB07-AC-04 | Two genuine purchases identical values | No automatic dedupe |
| DB07-AC-05 | Ambiguous pricePerUnit vs totalAmount | No arbitrary recalculation |
| DB07-AC-06 | Opening cost empty | Unknown retained |
| DB07-AC-07 | Original acquisition date absent | No fabricated date |
| DB07-AC-08 | Sell 5g using one 10g bar holding | Denomination conflict detected |
| DB07-AC-09 | Digital account unidentified | Require reconciliation |
| DB07-AC-10 | Missing historical allocation | Reconcile or quarantine, provenance retained |
| DB07-AC-11 | Problematic acquisition with dependent sale | No invalid dependent import |
| DB07-AC-12 | Opening and history cover same asset | Prevent double count |
| DB07-AC-13 | Reprocess migration batch | No duplicated transactions |
| DB07-AC-14 | All source records classified | Traceable dispositions |
| DB07-AC-15 | Staging import interrupted | Production not using incomplete candidate |
| DB07-AC-16 | Candidate violates invariant | Reject cutover |
| DB07-AC-17 | Import 6-transaction test fixture | Expected balance/KPIs |
| DB07-AC-18 | Restore backup | Relations, allocations, history and revision consistent |
| DB07-AC-19 | Old request after instance replacement | Reject/reconcile; never auto apply |
| DB07-AC-20 | Old batch may still execute | Restore target isolated from old writer |
| DB07-AC-21 | Rollback after new transactions | No unreviewed loss of facts |
| DB07-AC-22 | Migration finished but auth gate open | Do not activate private data in frontend |
| DB07-AC-23 | Owner has not authorized cutover | Activation held |
| DB07-AC-24 | Reconcile DB01–06 | All decisions/requirements traceable |
| DB07-AC-25 | Schema vs calculation policy versions | Distinguishable |
| DB07-AC-26 | Review CATAT-DB-SPEC-001 | No unsupported closure of gap/test |

## 11. Verification plan, system invariants and reference fixtures

### 11.1 System invariant traceability (source: CATAT-BASE-001 §7)

| ID | Invariant | Design controls / representative DB tests |
|---|---|---|
| INV-01 | Saldo kepemilikan tidak negatif pada setiap urutan transaksi yang sah | §4/6/8; DB05-AC-15/23/25 |
| INV-02 | Jumlah keping fisik berupa bilangan bulat | §4/6/7; DB03-AC-04, DB05-AC-04 |
| INV-03 | Alokasi penjualan sama dengan jumlah emas terjual | §4/7; DB05-AC-16, DB06-AC-11 |
| INV-04 | Modal diketahui direkonsiliasi antara modal aktif dan terjual; pool unknown tidak dipaksakan lengkap | §4/6; DB03-AC-09/12/16–19, DB05-AC-08/11 |
| INV-05 | Modal unknown bukan nol | §4/6/7; DB05-AC-12/13, DB06-AC-05 |
| INV-06 | Harga pasar tidak mengubah modal aktual | §5; DB03-AC-34, DB04-AC-36 |
| INV-07 | Total alokasi tujuan termasuk Belum Dialokasikan sama dengan kepemilikan aktif | §5/6; DB04-AC-03/04/07 |
| INV-08 | Realokasi tidak mengubah berat atau modal | §5; DB04-AC-09/18 |
| INV-09 | Transaksi terhapus tidak dihitung dalam ledger aktif | §4/7; DB03-AC-25–27, DB06-AC-14 |
| INV-10 | Input dan urutan sama menghasilkan keluaran deterministik dengan referensi harga sama untuk valuasi | §4/6; DB03-AC-39, DB05-AC-41 |
| INV-11 | Retry penyimpanan tidak menggandakan transaksi | §8; DB05-AC-32–35, DB07-AC-13 |
| INV-12 | Dashboard, Riwayat dan Zakat memakai saldo dasar sama | §2/4; DB03-AC-40 |
| INV-13 | Perhitungan zakat tidak mengubah kepemilikan | §4.6; DB01-AC-12, BASE AC-50, UXV-50 |
| INV-14 | Perubahan gagal tidak dianggap berhasil | §8; DB05-AC-29–39, DB06-AC-20–24 |
| INV-15 | Data parsial tidak dinyatakan total lengkap | §4.4/4.6; DB03-AC-18/36, DB04-AC-37 |

### 11.2 Reference fixture (manual, not runtime)

Source: CATAT-BASE-001 §11.1 dan CATAT-UX-SPEC-001 §13.1. Tanpa pembatasan tujuan. Satu akun digital, satu produk ANTAM 5g. Harga ilustratif qualified assumed untuk fixture saja. Seluruh angka rupiah, bukan market price aktual.

| Seq | Event | Quantity | Actual amount | Physical remaining g | Digital remaining g | Active cost | Cumulative realized |
|---|---|---|---:|---:|---:|---:|---:|
| 1 | OPENING_BALANCE ANTAM lot A | 2 × 5g | 18.000.000 | 10 | 0 | 18.000.000 | 0 |
| 2 | BUY ANTAM lot B | 1 × 5g | 11.000.000 | 15 | 0 | 29.000.000 | 0 |
| 3 | BUY Pegadaian | 3g | 6.000.000 | 15 | 3 | 35.000.000 | 0 |
| 4 | BUY Pegadaian | 2g | 4.500.000 | 15 | 5 | 39.500.000 | 0 |
| 5 | SELL ANTAM lot A | 1 × 5g | 11.500.000 | 10 | 5 | 30.500.000 | 2.500.000 |
| 6 | SELL Pegadaian | 2g | 4.600.000 | 10 | 3 | 26.300.000 | 2.900.000 |

| Output | Expected |
|---|---:|
| Total active weight | 13 g |
| ANTAM active | 2 pieces, 10g, cost Rp20.000.000 |
| Pegadaian active | 3g, cost Rp6.300.000, MWA Rp2.100.000/g |
| Physical cost sold | Rp9.000.000 |
| Digital cost sold | Rp4.200.000 |
| Total cost sold | Rp13.200.000 |
| Actual receipts | Rp16.100.000 |
| Active cost | Rp26.300.000 |
| Realized P&L | Rp2.900.000 |
| Illustrative ANTAM buyback Rp11.500.000/keping | Rp23.000.000 |
| Illustrative digital buyback Rp2.250.000/g | Rp6.750.000 |
| Estimated value | Rp29.750.000 |
| Unrealized P&L | Rp3.450.000 (13,12%) |
| Combined P&L if complete (not required KPI) | Rp6.350.000 |
| Base zakat balance | 13g; below recorded nisab; not definitive ruling |

Conservation: total acquired 20g − sold 7g = 13g; Rp39.500.000 = Rp26.300.000 + Rp13.200.000; Rp16.100.000 − Rp13.200.000 = Rp2.900.000. Cash BUY total Rp21.500.000, not Rp39.500.000 (opening balance is not cash purchase). Both six records and any goals/quotes in examples are test data, never auto-import as ownership.

### 11.3 Additional design fixtures

| Case | Inputs | Expected / purpose |
|---|---|---|
| Physical priority | Older A goal Pensiun cost 10m, B unallocated cost 11m, C goal Pendidikan cost 12m; sell one 13m | Default B → sold cost 11m, realized 2m, active cost 22m; explicit A → cost 10m, gain 3m; explicit C → cost 12m, gain 1m |
| Residual | Three pieces total 7m, sell one at a time | 2.333.333 + 2.333.334 + 2.333.333 = 7m; no residual |
| Same day | Digital opening 5g/10m; buy 5g/12m and sell 5g/13m | BUY then SELL → active 11m, gain 2m; SELL then BUY → active 12m, gain 3m; both 5g |
| Backdated physical | Jan 10 A 5g/10m, June 15 sell A/13m, later add Jan 5 B 5g/9m | Keep A allocation; active B 9m, realized 3m |
| Known+unknown digital | Opening 3g unknown + buy 2g/4m; sell 2g and rest; new buy 2g/5m | Pool unknown until empty, empty cost zero; new cost 5m; historic P&L unknown |
| Mixed sale | Lot A cost 10m, B unknown, combined receipt 24m | Whole transaction profit unknown, A cost still removed; no synthetic revenue split |
| Partial portfolio | ANTAM C20m/V23m; UBS C unknown/V11m; Pegadaian C10m/V11,5m | Value 45,5m complete; cost subtotal 30m; matched unrealized subtotal 4,5m; hide percentage |
| Goal redistribution | Fixture balance: Lot A unallocated 5g, Lot B education 5g, digital education 2g/retirement 1g | Move A to education → 12g education/1g retirement; move digital 1g education to retirement → 11g/2g; total 13g and all financial KPIs fixed |
| Price change | Reference fixture ANTAM buyback 11,5m→12m per piece | Value 30,75m and unrealized 4,45m; other base facts unchanged |
| Correction | Buy 2 pcs cost 20m, sell 1 for 11,5m; correct cost to 21m | Active cost 10,5m, realized 1m, allocation unchanged |
| Concurrent sale | 5g at revision 18; two devices sell 4g | One valid commit r19, 1g remaining, other stale/conflict |
| Legacy overlap | Opening 10g and same 10g historical acquisition | Reject double counting; preserve evidence/cut-off |

### 11.4 Verification handoff and source AC coverage

All BASE AC-01–58, UX-SPEC UXV-01–60, and DB acceptance IDs in §10 remain in force and NOT RUN. No claim of 323 unique tests (58+60+205 are register entries, overlapping). Keep exact source scenario/expected where referenced; assign test ID and evidence (fixture version, environment, actual/expected, timestamp, status, blocker). A test may cover multiple IDs. The following crosswalk groups source acceptance IDs for execution; exact original scenarios are in their baseline documents, not silently replaced:

| Source AC | Primary verification group | DB linkage |
|---|---|---|
| AC-01–07 | Physical identity, allocation, provider/denomination | DB01/02, DB03-AC-01–10, DB05/06 |
| AC-08–13 | Digital MWA, opening, unknown | DB03-AC-11–19, DB05, DB07 |
| AC-14–18 | Entry identity and actual nominal | DB01/02/03/06; UXV-10–16 |
| AC-19–25 | Correction/replay/dependencies | DB03-AC-20–31, DB05-AC-20–28 |
| AC-26–29 | Optional goals | DB04-AC-01–18 |
| AC-30–35 | Valuation | DB04-AC-19–38 |
| AC-36–40 | Portfolio completeness and Dashboard boundary | DB03-AC-32–40, UXV-40–45 |
| AC-41–45 | Precision/ordering | DB05-AC-01–23, DB06-AC-03–06/16 |
| AC-46–50 | Zakat domain and shared state | DB01-AC-12, DB03-AC-40, UXV-46–50; GATE-ZAKAT |
| AC-51–54 | Retry/conflicts/atomicity/auth | DB05-AC-24–40, DB06-AC-20–27 |
| AC-55 | Legacy ambiguous amount | DB07-AC-05 |
| AC-56 | HP/PC usability | UXV-02/09/57–60; GATE-UAT |
| AC-57–58 | Deterministic replay and mixed unknown | DB03-AC-18/39, DB05-AC-41 |
| UXV-01–09 | Navigation, dual view, holdings/filter/mobile | DB01/02/03; UX/UAT |
| UXV-10–22 | Entry, sale, unknown, no market | DB03/04/05/06 |
| UXV-23–28 | Correction, recovery | DB03/05/06 |
| UXV-29–37 | Goal allocations/lifecycle/accounts | DB04/06 |
| UXV-38–45 | Reference, valuation, completeness | DB03/04/06 |
| UXV-46–50 | Zakat and read-only calculations | Shared Engine, GATE-ZAKAT |
| UXV-51–56 | State, commit, auth and precision | DB05/06/07 |
| UXV-57–60 | Responsive, clarity, steps, scope | UXP-01–08, GATE-UAT |

## 12. Consolidation audit, evidence gaps and handoff

### 12.1 Historical registers retained

The following tables retain original IDs, source findings and design dispositions. All implementation proof remains pending; no bug is declared fixed in R06-R03. UX-R01–12 are approved prototype refinements, not new scope. Historical findings retain original text/priority from source registers.

#### UX-R01–12 (SRC-04)

| ID | Approved revision | Database implication |
|---|---|---|
| UX-R01 | R06 menjadi referensi utama visual                       | Tidak ada                                                |
| UX-R02 | Chevron dan perilaku dropdown aset                       | Tidak ada                                                |
| UX-R03 | Menu aksi menutup saat klik di luar                      | Tidak ada                                                |
| UX-R04 | Dark dan Light Mode                                      | Preferensi lokal browser cukup                           |
| UX-R05 | Desain Zakat mengikuti R06                               | Tidak ada perubahan aturan zakat                         |
| UX-R06 | Data harga asli Momen Emas                               | Perlu relasi identitas produk dan referensi pasar        |
| UX-R07 | Refresh Harga                                            | Cache publik, bukan perubahan ledger                     |
| UX-R08 | Tooltip grafik histori                                   | Data observasi dan tanggal asli                          |
| UX-R09 | Dropdown penyedia Beli/Jual dan Manual                   | Memerlukan identitas penyedia yang dapat digunakan ulang |
| UX-R10 | Penyedia Saldo Awal opsional                             | Provider perolehan boleh tidak diketahui                 |
| UX-R11 | Referensi harga berdasarkan penyedia, produk dan tanggal | Harga referensi terpisah dari nominal aktual             |
| UX-R12 | Footer dan penghapusan label prototipe                   | Tidak ada                                                |

#### DBF-01–10 (SRC-04; original audit)

| ID | Finding | Priority |
|---|---|---|
| DBF-01 | Objek produk masih memuat identitas produk, penyedia, akun digital dan harga sekaligus                                                                           | High                              |
| DBF-02 | Identitas produk katalog mengabaikan penyedia ketika mencocokkan produk; berisiko mencampurkan konteks produk digital atau varian yang belum terbukti kompatibel | High                              |
| DBF-03 | Alokasi penjualan fisik disimpan pada transaksi, tetapi alokasi tujuan digital masih dihitung ulang                                                              | High                              |
| DBF-04 | Realokasi fisik masih memilih kelompok pembelian ketika replay, bukan menyimpan seluruh rincian alokasi historis                                                 | High                              |
| DBF-05 | Prioritas alokasi pada engine masih mendahulukan Belum Dialokasikan dalam beberapa kondisi pilihan eksplisit                                                     | High                              |
| DBF-06 | Referensi otomatis masih melekat pada identitas sumber awal produk; pergantian sumber kompatibel belum dimodelkan secara lengkap                                 | High                              |
| DBF-07 | Perhitungan berat menggunakan pembulatan dan toleransi floating-point                                                                                            | High                              |
| DBF-08 | Transaksi, tujuan, realokasi dan referensi privat masih berada dalam memori browser                                                                              | Critical sebelum integrasi privat |
| DBF-09 | Belum tersedia mekanisme versi transaksi, commit konsisten dan audit perubahan persisten                                                                         | Critical sebelum integrasi privat |
| DBF-10 | Kebijakan penggunaan harga historis hingga tujuh hari belum tervalidasi sebagai kebijakan final                                                                  | Medium                            |

#### CATAT-AUD-003 FIND-01–10 (SRC-01 §8)

| ID | Severity | Requirements disposition | Verification stage |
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

#### Initial F01–F14 (SRC-01 §8.1)

| ID | Original finding | Requirement resolution | Evidence |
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

#### UX-F01–10 (SRC-02 §11.3)

| ID | Severity | Approved clarification | Location |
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

#### Risk register R01–10 (SRC-01 §10)

| ID | Risk | Priority | Required evidence |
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

#### NFR-01–08 (SRC-01 §9)

| ID | Requirement |
|---|---|
| NFR-01 | AuthN/AuthZ pemilik pada operasi baca dan tulis; tidak ada secret atau kredensial produksi di HTML publik. |
| NFR-02 | Isolasi data pasar publik dan portofolio privat; gangguan pasar tidak memblokir pencatatan nominal aktual. |
| NFR-03 | Idempotency, validasi ulang versi/ledger, concurrency control dan recovery terhadap partial failure. |
| NFR-04 | Determinisme perhitungan, presisi aman, audit trail dan histori koreksi internal. |
| NFR-05 | Responsive HP/PC, alur normal tanpa akses manual Spreadsheet. |
| NFR-06 | Error yang dapat dipahami, tidak menyatakan sukses sebelum commit sah; refresh tab terkait setelah commit. |
| NFR-07 | Pemeliharaan modular, pemisahan domain, adapter data, validasi dan presentasi; hindari duplikasi logika. |
| NFR-08 | Uji performa terhadap volume data pribadi yang realistis, batas runtime/quota dan pertumbuhan histori; belum ada target throughput terukur. |

#### Business context register (SRC-01 §1.3)

| ID | Decision | Implication |
|---|---|---|
| CTX-01 | A — Personal Portfolio Management | Satu pemilik, sinkronisasi antarperangkat |
| CTX-02 | C — Flexible Physical & Digital Gold | Emas batangan dan saldo digital; bukan perhiasan/koin |
| CTX-02A | Manual tunggal | Menggantikan opsi manual Indogold, Aneka Logam, Treasury; identitas sebenarnya tetap dicatat |
| CTX-03 | B — Essential Portfolio Transaction | SALDO AWAL, BELI, JUAL |
| CTX-04 | D — Hybrid Ownership Model | Lot fisik berdasarkan produk/varian/gramasi; akun saldo digital |
| CTX-05 | B — Digital Account Tracking Only | Akun digital bernama, tanpa pelacakan lokasi fisik/kustodian |
| CTX-06 | C — Target-Based Investment Goal | Tujuan opsional; target berat dan tanggal opsional |
| CTX-07 | D — Hybrid Valuation Model | Referensi otomatis yang kompatibel dan harga manual |

DBF-01–10 disposition crosswalk: 01 identity split → §3/7; 02 mapping qualification → §5; 03 digital allocation → §4/7; 04 persisted realocation without cost split → §5/7; 05 explicit before unallocated/FIFO → §4; 06 controlled reference → §5/7; 07 exact arithmetic → §6; 08 private persistent ledger → §7/8; 09 version/commit/recovery → §6/8/9; 10 stale >7d warning → §5. All implementation status PENDING. Source inspection of selected relevant R06/R06-R03 sections and fingerprint verification does not equal full runtime audit.

### 12.2 Consolidation-specific findings (DB-AUD-01–10, approved DB-07)

| ID | Finding | Priority | Disposition / evidence needed |
|---|---|---|---|
| DB-AUD-01 | Actual LocalStorage inventory missing | High | Inventory with owner; no assumption about real records |
| DB-AUD-02 | Legacy nominal/product identity ambiguity | High | Verified selection, source evidence, quarantine |
| DB-AUD-03 | Opening + history overlap | High | Ownership coverage/dedupe reconciliation |
| DB-AUD-04 | Historic allocation evidence missing | High | Explicit vs reconstructed provenance; quarantine dependencies |
| DB-AUD-05 | Stale requests after restore | Critical | Bind instance and target; isolated replacement restore; prove fencing |
| DB-AUD-06 | UNCERTAIN update may regress late COMMITTED | Critical | Durable evidence, no unsafe overwrite; state machine qualification |
| DB-AUD-07 | Batch atomicity insufficient to prove timeout recovery | Critical | Pending barrier, failure injection, isolated restore proof |
| DB-AUD-08 | Canonical text end-to-end exactness not verified | High | Round-trip/limit/parser/serializer tests |
| DB-AUD-09 | Algorithm/mapping changes can reinterpret replay | High | calculation_policy_version, controlled mapping/requalification |
| DB-AUD-10 | JSON metadata capacity unproven | Medium | Boundary/payload and realistic volume benchmark |

### 12.3 Gap register (updated without deleting historical evidence)

| Gap | Design disposition | Remaining verification / owner |
|---|---|---|
| GAP-01 Auth & deployment | OPEN | CATAT-API-001: hosting, AuthN/AuthZ, owner identity, CORS, access/deployment, private isolation |
| GAP-02 Storage consistency | DESIGN RESOLVED; critical technical blocker | API qualification: commit, locks, reader consistency, retry, timeout/barrier, recovery, backup/restore |
| GAP-03 Valuation compatibility | Policy confirmed, mapping OPEN | Adapter contract, compatibility/unit/price date, source licensing and stale/fallback tests |
| GAP-04 Numerical precision/order | DESIGN RESOLVED / VERIFICATION PENDING | Runtime exact arithmetic, canonical encoding, limits, half-up and ordering tests |
| GAP-05 Migration | Strategy confirmed / inventory OPEN | Actual browser inventory, owner confirmation, reconciliation, manifest, backup/cutover proof (or evidence-based clean start) |
| GAP-06 Zakat | OPEN | Domain validation: haul, eligibility digital, price/method; conditional only until verified |
| GAP-07 UX/scope | Partly design resolved | UX/API/UAT detail ordering controls, empty accounts, breakpoints, conditional UI; multi-item remains deferred |
| GAP-08 Mixed unknown sale | DESIGN RESOLVED / VERIFICATION PENDING | Transaction-Level Conservative P&L, tests DB03-AC-18, BASE AC-58, UXV-44 |
| GAP-09 Performance/usability | OPEN | Apps Script/Sheets quota/capacity, realistic replay/history, responsive/accessibility/UAT |

All baseline risks R01–10 and findings F01–14/FIND-01–10 remain open for technical verification as relevant. No test register is promoted to PASS from design agreement.

### 12.4 Stage gates and readiness

| Gate | State | Minimum evidence before applicable release |
|---|---|---|
| GATE-AUTH | OPEN | Owner-only read/write and negative tests; no demo auth, no public secret or unauthorized leakage |
| GATE-NUMERIC | OPEN | Exact parser/arithmetic, integer/decimal serialization and cell round-trip, boundary/overflow tests, residual and chronology |
| GATE-CONSISTENCY | OPEN | Proven logical atomic commit, single writer, version/read consistency, idempotency, concurrent operations, failure injection including timeout/late batch, restore isolation and recovery |
| GATE-MIGRATION | OPEN | Source inventory (or confirmed clean start), no demo, reconciliation and dedupe, backups and tested rollback/restore, owner approved cutover |
| GATE-VALUATION | OPEN | Qualified mapping, source/unit/buyback/date/fallback/cache evidence, no silent switching; unknown/manual if unqualified |
| GATE-ZAKAT | OPEN | Domain methodology and eligibility/haul/price verification before definitive result; conditional estimator only if not verified |
| GATE-UAT | OPEN | Acceptance evidence, end-to-end security/consistency, usability/performance, correction of blocking findings and owner approval |

### 12.5 Technical references already used during DB-05/06 design

Google Sheets API reference `https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets/batchUpdate`, limits `https://developers.google.com/workspace/sheets/api/limits`, ValueInputOption `https://developers.google.com/workspace/sheets/api/reference/rest/v4/ValueInputOption`, Apps Script Lock Service `https://developers.google.com/apps-script/reference/lock/lock-service`; JavaScript `Number.MAX_SAFE_INTEGER` and `BigInt` documentation at MDN. These are reference points for qualification, not proof of behavior in our environment. Review the applicable current versions during API-001. No new platform runtime test or live adapter test performed in this consolidation.

### 12.6 Audit corrections and implementation decisions not yet established

- The design registers use DB01–07 counts rather than counts of distinct features/tests. All exact IDs retained; DB03–07 descriptions are condensed semantic restatements; original approval messages remain authoritative if wording ambiguity appears.
- Complete dictionary expands Common Metadata fields in the seven applicable sheets; column counts verified, no added column or new sheet. `calculation_policy_version` is a settings record, initial value/version naming remains technical detail. An active allocation/detail set is a group reference, not a missing independent master sheet; old reallocation header context comes from before/after history. No silent interpretation with current header.
- DB01-15/DB03-32 rebuildable projection refers to **derived portfolio cache**, not a guarantee that deleted upstream price observations can be regenerated. Retain last valid qualified observation where needed (DB04/06). This resolves apparent ambiguity without changing business rules.
- `COMMITTED` operation outcome, read consistency, durable intent and generation fencing are contractual; operation `committed_at` recorded in batch is not by itself proof of returned success. Never regress committed state due to lost response. Proof of safe negative outcome (cannot still apply) is critical. No guarantee of availability when outcome cannot be reconciled.
- Staging, manifest archive, and isolated replacement Spreadsheet are environments/artifacts, not extra production schema or second active source of truth. No import yet. Manifest linkage/idempotency after crash and restore still require proof. Do not treat quarantine as automatically complete portfolio coverage.
- Final authentication/deployment model, lock duration, request/response schemas, actual platform limits (including candidate 16,000 JSON chars), exact arithmetic runtime, backup cadence/RPO/RTO, adapter mapping and calculation version management are technical pending items. No values invented where not agreed. UXP standalone artifact not separately recovered; principles grounded in BASE §2 and UX-SPEC §1.

### 12.7 Lean technical handoff (recommendation, not authorization)

CATAT-DB-001 design deliverable completed on publication of this audited specification; technical readiness remains NOT READY. Next CATAT-API-001 should define owner auth, deployment/access/CORS, API read/write/preview/status/error contracts, revision and instance envelope, domain/adapter boundaries, idempotency and recovery protocol. Avoid repeating DB discovery. Qualify critical capabilities in isolated fixture environment before private integration: (1) owner-only read/write, (2) exact arithmetic and canonical text round-trip, (3) controlled atomic multi-record commit, (4) retry, conflict, ambiguous outcome and restore isolation. If failure cannot be mitigated, reassess storage architecture via explicit decision rather than weakening integrity. After authorization and qualification: initialize schema in isolated target, implement core master/ledger/replay/commit, integrate frontend progressively (CATAT-INT-001), use verified migration or clean start after owner approval, then CATAT-UAT-001. No live data/deployment until relevant gates pass. Targeted qualification is a recommended technical activity, not a newly approved historic work package.

### 12.8 Definition of Done — design consolidation

| Item | Disposition |
|---|---|
| DB-01–07 decisions | 7/7 confirmed, final design level |
| Domain/relationships | 9 business entities, 3 supporting concepts, REL-01–16, ownership/lifecycle |
| Ledger/goal/valuation/precision/commit | Design contracts consolidated |
| Physical schema | 13 sheets, 149 explicit columns; no sheet created |
| Migration/recovery | Verified selective strategy, clean-start option, no actual migration |
| Requirements and acceptance registers | 219 DB requirements and 205 DB acceptance criteria; complete IDs, all technical AC NOT RUN |
| Baseline traceability | 12 BR, 8 UXP, 15 invariants, 58 BASE AC and 60 UXV referenced, historical registers retained |
| Evidence gaps | All technical gates OPEN; blockers explicitly retained |
| CATAT-DB-SPEC-001 | Produced; document-level consolidation reviewed, no implementation evidence claimed |
| CATAT-DB-001 | COMPLETE at design/deliverable level, PASS WITH CONDITIONS; not production-ready |

### 12.9 Document audit evidence (performed at consolidation)

| Check | Result | Boundary |
|---|---|---|
| SHA-256 R06-R03 compared to historical DB-01 fingerprint | MATCH | File identity only |
| DB requirement IDs checked programmatically | PASS — 219 complete/unique | Document structure, not implementation |
| DB acceptance IDs checked programmatically | PASS — 205 complete/unique | All implementation tests NOT RUN |
| Sheet headings and explicit field rows counted | PASS — 13 / 149, no duplicate field within sheet | Dictionary completeness/count, not platform schema test |
| REL, INV, UX-R, DBF, FIND, UX-F, DB-AUD, GAP, NFR, R01–10, F01–14 ID continuity | PASS | Register identity coverage only |
| Baseline AC and UXV source register counts | PASS — 58 / 60 | Exact scenarios retained in source documents; group crosswalk in §11.4 |
| Baseline reference fixture arithmetic recomputed | MATCH | Arithmetic only, not replay engine or migration run |
| Review of source precedence, dictionary contracts, history and open evidence | PASS WITH CONDITIONS | Qualification and source coverage caveats in §12.6 |

No sheet creation, code implementation, actual data migration, backend execution, live price qualification, failure injection, or runtime tests were performed.

## 13. Change log

| Version | Date | Change |
|---|---|---|
| 1.0.0 | 2026-12-13 (WITA) | Consolidate approved DB-01–07, preserve original identifiers, 13-sheet/149-column dictionary, migration/restore and pending verification. Recheck R06-R03 fingerprint and document register integrity. No schema deployment, migration or implementation. |
