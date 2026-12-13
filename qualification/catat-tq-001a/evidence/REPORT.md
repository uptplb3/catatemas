# CATAT-TQ-001A · Technical Review

**LIMITED GO untuk melanjutkan qualification fixture setelah blocker hosted teratasi.** Tes lokal dan simulasi lulus **22/22** (17 lokal, 5 simulasi). Bukti live **0**. Kedua paket masih terbuka dan ketujuh gate tetap **OPEN**. Semua kasus hosted berstatus `NOT RUN`. Status `BLOCKED` pada tabel menunjukkan Q ID yang kekurangan bukti untuk ditutup.

| Bukti | Nilai |
|---|---|
| Baseline | `d411c64ae973ba5c668495b19ada0edcedd93a63` |
| Source yang diuji | `44242673f834fcde563e8c2b9014b3d3e69ce809` pada `review/catat-tq-001a` |
| Fixture | `catat-tq-001a-v1`, SHA-256 `74b0dd0d9a577b46d4255fc1d125c6b8e864397a6b20386074048876fd927d82` |
| Waktu | 2026-12-13 12:39:58 UTC / 20:39:58 WITA |
| Runtime dan alias target | Node v24.22.3, `node-local` dan `node-vm-simulation`. Versi GAS, deployment, dan akun scratch belum tersedia. |
| Evidence | [TAP lokal/simulasi](local-and-simulation.tap.txt). Fixture dan output sintetis. Akun, credential, token, ID file, dan data riil tidak direkam. |

## TQ-01 · hasil per Q ID

| ID | Expected dan hasil aktual | Status | Bukti tersisa |
|---|---|---|---|
| AQ-01 | Simulasi mengizinkan owner dan menolak caller berbeda/kosong. | BLOCKED | URL native Google dengan owner, akun kedua, dan anonim. |
| AQ-02 | Native RPC HP/PC belum dijalankan. | BLOCKED | Request–response `google.script.run` melalui `/exec` pada PC dan HP. |
| AQ-04 | Simulasi mengeluarkan sesi independen, menolak token selepas revoke, dan menghentikan sesi pada batas idle/absolut. | BLOCKED | Ulangi di GAS Properties dan dua sesi browser. |
| AQ-10 | Simulasi menolak alias asing dan parameter scratch ID dengan 0 panggilan Sheets. Marker salah menghasilkan 0 write. | BLOCKED | Bukti target fixture dan pembatasan efektif principal Google. |
| AUTH-Q01 | Stub caller owner menerima shell dan guarded echo. | BLOCKED | Identitas aktif Google owner pada deployment versioned. |
| AUTH-Q02 | Browser anonim belum dijalankan. | BLOCKED | Penolakan native Google dari jendela anonim. |
| AUTH-Q03 | Stub akun berbeda menerima `FORBIDDEN`. | BLOCKED | Penolakan provider dari akun Google pembanding. |
| AUTH-Q04 | Stub caller kosong menerima `FORBIDDEN`; source tidak meminta effective user. | BLOCKED | Observasi live caller kosong jika provider memungkinkan; simpan keterbatasan jika tidak dapat diamati. |
| AUTH-Q05 | Simulasi echo tanpa token menerima `AUTH_REQUIRED`. | BLOCKED | Native RPC tanpa sesi aplikasi. |
| AUTH-Q06 | Simulasi menolak token palsu dan mengembalikan `SESSION_EXPIRED` tepat pada batas idle dan absolut. | BLOCKED | Ulangi via native RPC dengan profil singkat; aman-kan konfigurasi normal sesudahnya. |
| AUTH-Q07 | Simulasi menghapus digest, revoke idempoten, dan reuse ditolak. | BLOCKED | Pengakuan revoke dari GAS lalu reuse token lama ditolak tanpa merekam token. |
| AUTH-Q08 | Di simulasi, sesi kedua tetap mendapat `OK` setelah sesi pertama dicabut. | BLOCKED | Ulangi dengan dua sesi browser owner. |
| AUTH-Q09 | Inspeksi source menemukan tepat lima entry point publik. Fungsi persistence privat memakai sufiks `_`. | BLOCKED | Buktikan helper persistence tidak dapat dipanggil via Google RPC. |
| AUTH-Q12 | Inspeksi source tidak menemukan penyimpanan persisten browser atau logging eksplisit. Simulasi memeriksa digest tersimpan dan nilai token mentah absen. | BLOCKED | Inspeksi browser/server live, termasuk provisioning key CSPRNG, dan verifikasi scope serta sharing. |
| AUTH-Q13 | Simulasi alias asing ditolak sebelum I/O. | BLOCKED | Bukti Google ACL untuk principal uji terhadap pembanding sintetis yang diotorisasi, tanpa menyentuh produksi. |
| API-Q01 | Simulasi menolak nama helper internal dan `constructor` dengan `INVALID_REQUEST`. | BLOCKED | Native RPC menolak operasi asing dan pemanggilan helper. |

## TQ-02 · hasil per Q ID

| ID | Expected dan hasil aktual | Status | Bukti tersisa |
|---|---|---|---|
| AQ-06 | JSON lokal mempertahankan `"9007199254740993"`, null, `"0"`, tanggal dan timestamp. Adapter simulasi menulis bentuk literal. | BLOCKED | Round-trip browser → GAS → Sheets → GAS → browser. |
| API-Q03 | JSON lokal cocok. Simulasi memastikan `stringValue`, null via clearing, dan `EVIDENCE_MISMATCH` berstatus `UNCERTAIN` bila provider simulasi mengembalikan number. | BLOCKED | Baca entered values riil dan cocokkan nilai serta tipe di browser. |
| NUM-Q01 | Node menghasilkan 300.000 µg dan mematuhi batas kandidat input 15 digit serta agregat 30 digit. | BLOCKED | Jalankan vektor di GAS V8, termasuk batas kandidat. |
| NUM-Q02 | Node menerima koma/titik pada enam desimal dan 1 µg, serta menolak digit ketujuh, pemisah campuran, eksponen, input nonkanonis dan pecahan pada integer. | BLOCKED | Konfirmasi validator di GAS; batas decimal/rational harga kandidat belum tercakup oleh fixture ini. |
| NUM-Q03 | Pada simulasi, null/zero, signed/large integer, tanggal, `=1+1` dan `0007` kembali utuh. WITA lokal mengikuti hari berikutnya pada 00.30. | BLOCKED | Round-trip Sheets API riil, periksa jenis sel, literal formula-like dan tanggal. |
| NUM-Q04 | Node menghitung produk `9007199254740993` dengan tepat, menerima hasil 128 digit, dan menolak hasil 129 digit. | BLOCKED | Ulangi di GAS V8. |
| NUM-Q05 | Half Up/signed tie tepat. Residual tiga keping Rp2.333.333 + Rp2.333.334 + Rp2.333.333 menyisakan nol. Fixture exact MWA menghasilkan modal keluar Rp4.200.000 dan residual Rp6.300.000; alokasi dari lot yang sama dihitung agregat. | BLOCKED | Jalankan vektor di GAS V8 dan lanjutkan verifikasi kasus sumber yang relevan. |
| NUM-Q06 | Replay fixture digital menghasilkan keluaran yang sama saat urutan input dibalik dan effective order tetap, hasil berbeda saat effective order diubah, dan duplicate order ditolak. | BLOCKED | Jalankan di GAS V8. Cakupan lokal terbatas pada fixture digital; replay lintas transaksi dan realokasi lengkap masih memerlukan bukti sumber. |

Crosswalk lokal yang tercakup sebagian meliputi BASE AC-41–45/57, UXV-56, DB05-AC-01–03/06/08–14/18/20/41. Simulasi bentuk sel memeriksa DB06-AC-03–06. Simulasi penolakan aplikasi memberi bukti parsial untuk BASE AC-54, UXV-55, DB05-AC-40 dan DB06-AC-27. Register sumber tetap otoritatif. Tidak ada AC lintas platform yang ditutup dari laporan ini. Pemeriksaan konversi WITA memakai offset UTC+08:00 untuk tanggal fixture kontemporer. Prototipe dan ledger produksi tidak dijalankan.

## Blocker hosted dan tindakan minimum

Connector Drive memberikan respons profil yang valid, tanpa identitas disimpan. Koneksi itu belum terverifikasi sebagai akun qualification dan akses Apps Script, hak deploy `MYSELF`, OAuth Advanced Sheets, serta ACL target belum terbukti. Tidak ada resource Google yang dibuat dan tidak ada deployment. Branch berisi harness, fixture, rencana live, dan bukti lokal/simulasi.

1. Product Owner menetapkan satu akun Google pemilik uji yang dibatasi ke fixture, lalu menggunakan sesi browser akun tersebut untuk membuat atau membuka satu proyek GAS dan satu scratch privat. Pemegang akun menjalankan login dan consent dalam sesi itu. Siapkan akun pembanding tanpa akses editor, jendela anonim, serta dua browser owner untuk uji sesi. Tidak diperlukan password atau token di chat.
2. Verifikasi sharing Restricted, marker scratch dan scope, lalu rekam alias target, hasil pemeriksaan target, setting `MYSELF` dan versi deployment. Jalankan matriks live sesuai [panduan harness](../README.md). Jika ACL pembanding sintetis belum bisa dibuktikan, biarkan `AQ-10` dan `AUTH-Q13` terbuka. Tunda tulis hosted sampai identitas caller, target, dan batas akses efektif terverifikasi.
3. Serahkan bukti live tersanitasi untuk review. Penutupan gate autentikasi/numerik dan keputusan mengenai pekerjaan dependen menunggu bukti yang relevan.
