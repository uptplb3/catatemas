# CATAT-TQ-001A — Hosted Read-Only & Native RPC Qualification

**Verdict: BLOCKED untuk private deployment dan Native RPC.** Editor GAS V8 menghasilkan `getSessionContext=OK` dan **16/16 vektor cocok**. Advanced Sheets dari runtime GAS menolak baca marker dengan kategori otorisasi atau akses. Batas izin efektif akun terhadap target luar scratch belum terbukti. Tidak ada permintaan atau pemberian OAuth tambahan.

| Trace | Nilai |
|---|---|
| Baseline review | `815a6ec1cf5429765bf36107299038b93a867b5f` |
| Waktu checkpoint | 2026-12-15 07:43 UTC / 15:43 WITA |
| Bukti | Eksekusi editor GAS pada proyek qualification existing melalui akun owner, tanpa deployment. Manifest `V8`; build engine tidak disediakan oleh editor. |
| Fixture | `catat-tq-001a-v1`; blob `Fixtures.js` `78a2e154c287e217fca66fe1cf6a6b88789c52d2`; blob `Numeric.js` `7d96be4f7d8829aceab4c4590054e8f6430d2649`. |
| Source yang dieksekusi | Blob dari salinan editor `Code.gs` dengan diagnostik sementara `12607dfc907c89955de1b80821808444420a583c`. Diagnostik memanggil fungsi baseline, kemudian dihapus. Kelima file hasil pemulihan diverifikasi di bawah. |
| Deployment | NOT RUN. Tidak ada deployment version/URL yang dibuat pada tahap ini. Deklarasi manifest `MYSELF` / `USER_DEPLOYING` dari readiness tetap menjadi konfigurasi baseline. |
| Pemisahan bukti | Seluruh hasil baru berasal dari editor live GAS. Bukti connector scratch, tes lokal/simulasi, provider admission, penolakan aplikasi melalui RPC, dan lifecycle sesi dicatat sesuai sumber masing-masing. |

## Tahap A — actual editor runtime

Diagnostik sementara ditambahkan di `Code.gs` proyek existing. Ia memanggil owner guard baseline terlebih dahulu, berhenti jika salah satu flag tidak persis `false`, dan merekam hanya status, alias boolean, serta hasil fixture sintetis. Ia tidak mengeluarkan request token, email, ID target, nonce, key, atau pesan exception mentah.

| Q ID terkait | Expected | Actual | Hasil subuji |
|---|---|---|---|
| AQ-01, AUTH-Q01 | Owner guard lolos. `getSessionContext` mengembalikan `OK`, fixture `catat-tq-001a-v1`, alias scratch sesuai, dan `short_expiry=false`. | Kelima kondisi teramati. Owner editor cocok dengan konfigurasi dan scratch ID/nonce tetap sesuai target readiness. | PASS di editor. Identitas pemanggil melalui webapp belum diuji. |
| AQ-10, AUTH-Q13 | Fungsi `verifyScratchTarget_` mengembalikan `SCRATCH_MARKER_VERIFIED` setelah Advanced Sheets membaca `fixture!A1` di target yang dipatok. | Diagnostik mengeluarkan `AUTHORIZATION_OR_ACCESS_DENIED`. Pesan mentah tidak dicatat. Kategori ini belum membedakan konfigurasi consent/scope, izin file, atau penolakan service. Bukti read-only connector dari readiness tetap terpisah. | FAIL pada percobaan baca marker dari GAS. |
| AQ-10, AUTH-Q13 | Principal punya batas akses efektif yang dapat dibuktikan terhadap target luar scratch yang diotorisasi. | Akun editor cocok dengan owner proyek yang dikonfigurasi. Bukti readiness menunjukkan akun sama dengan owner scratch privat. Pembanding sintetis existing yang diotorisasi belum tersedia untuk pengujian. | BLOCKED. Tidak ada probe terhadap file lain dan tidak ada OAuth tambahan yang diminta. |
| NUM-Q01–06, AQ-06, API-Q03 | Seluruh 16 vektor fixture menghasilkan nilai yang sama dengan expected dari harness. | GAS V8 melaporkan 16/16 cocok. Dua vektor serialisasi mencakup JSON dan kalender di editor. | PASS untuk vektor editor. Round-trip Native RPC dan Sheets masih NOT RUN. |

### Expected versus actual per vektor

Expected berasal dari fixture tersinkronisasi. Nilai berikut diringkas dari hasil diagnostik. Perbandingan di GAS menggunakan JSON equality atas nilai penuh untuk setiap vektor.

| Vektor | Q ID | Expected | Actual |
|---|---|---|---|
| exact-sum | NUM-Q01 | `300000` | `300000` |
| one-microgram | NUM-Q02 | `1` | `1` |
| six-decimal-parity | NUM-Q02 | `["12345","12345"]` | `["12345","12345"]` |
| invalid-weights | NUM-Q02 | 7 × `INVALID_WEIGHT` | 7 × `INVALID_WEIGHT` |
| invalid-canonical-integers | NUM-Q02 | 8 × `INVALID_INTEGER` | 8 × `INVALID_INTEGER` |
| numeric-boundaries | NUM-Q01 | Integer maksimum 15/30 digit, masing-masing diikuti penolakan satu digit berlebih | `999999999999999`, `INVALID_INTEGER`, `999999999999999999999999999999`, `INVALID_INTEGER` |
| large-product | NUM-Q04 | `9007199254740993` | `9007199254740993` |
| intermediate-boundary | NUM-Q04 | `10^127`, `INVALID_INTEGER` | String `1` diikuti 127 nol, `INVALID_INTEGER` |
| rounding-ties | NUM-Q05 | `["3","-3","2","5"]` | `["3","-3","2","5"]` |
| physical-residual | NUM-Q05 | `["2333333","2333334","2333333","0"]` | `["2333333","2333334","2333333","0"]` |
| same-lot-aggregate | NUM-Q05 | `4666667` | `4666667` |
| digital-mwa-and-depletion | NUM-Q05 | `["4200000","6300000"]` | `["4200000","6300000"]` |
| wita-cutover | AQ-06, API-Q03, NUM-Q03 | `["2026-12-13","2026-12-12","INVALID_TIMESTAMP"]` | `["2026-12-13","2026-12-12","INVALID_TIMESTAMP"]` |
| canonical-json | AQ-06, API-Q03, NUM-Q03 | `["9007199254740993","1","-4",null,"0","2026-12-13","2026-12-12T16:30:00.000Z","=1+1","0007"]` | `["9007199254740993","1","-4",null,"0","2026-12-13","2026-12-12T16:30:00.000Z","=1+1","0007"]` |
| effective-order-and-repeatability | NUM-Q06 | Dua hasil `["5000000","11000000","2000000"]`, hasil urutan alternatif `["5000000","12000000","3000000"]`, dan `DUPLICATE_ORDER` | Sama persis |
| unknown-zero-and-signed | NUM-Q05, NUM-Q06 | `[["5000000",null,"0"],["5000000","0","0"],["0","0",null],["5000000","12000000",null],["0","0","-4000000"]]` | Sama persis |

### Pemulihan

Diagnostik dihapus dan `Code.gs` disimpan. Setelah reload editor, `Code.gs` identik dengan salinan sebelum diagnostik. Kelima salinan dari editor cocok dengan blob baseline setelah satu LF akhir ditambahkan. Tidak ada fungsi diagnostik yang tersisa. Kedua flag kembali dibaca setelah reload dan tetap `false`.

| File editor | Blob editor setelah pemulihan | Blob baseline setelah satu LF |
|---|---|---|
| Code.gs | `ac5053c20aab356d70ba7fdf1ffeb0505f70a3b3` | `1d436dfd078c229de37f362e31ec06ee284dba0c` |
| Numeric.gs | `6c5ce0f22629edb0f18722acd8849473e25b7ee4` | `7d96be4f7d8829aceab4c4590054e8f6430d2649` |
| Fixture.gs | `8b188aaeeec061e6ee959ece139c49afa6030f33` | `78a2e154c287e217fca66fe1cf6a6b88789c52d2` |
| Index.html | `5147bd5200703a36d5fadb8226976af6d09e2fb4` | `bdab4d3be508bc0d4e9509e839413f9b8b9213b1` |
| appsscript.json | `685e762222b159f689eec9447be89e9642e3f113` | `c7f446a2428105370627f21a8df2649f8eb41ec8` |

## Tahap B — prasyarat dan status

| Q ID | Expected | Actual |
|---|---|---|
| AQ-01, AUTH-Q01–04 | Deployment privat owner-only, dengan bukti admission owner dan penolakan yang sesuai terhadap anonim, akun lain, dan caller kosong. | BLOCKED. Deployment tidak dibuat. Penolakan provider webapp dan penolakan aplikasi webapp sama-sama NOT RUN. |
| AQ-02, AQ-04, AUTH-Q05–08, AUTH-Q12 | Native RPC, penerbitan sesi, penolakan token palsu/kedaluwarsa, revoke, sesi independen, dan inspeksi kebocoran. | NOT RUN pada Native RPC. Tidak ada sesi sintetis dibuat dan profil expiry tidak diubah. |
| AUTH-Q09, API-Q01 | Dispatcher menolak operasi asing dan platform menolak pemanggilan helper privat secara spesifik. | NOT RUN. Tidak ada inferensi penolakan dari kegagalan transport atau dari daftar fungsi editor. |
| AQ-06, API-Q03, NUM-Q03 dan vektor NUM-Q01–06 | `numeric.probe` melalui native RPC dengan nilai kanonis yang sama. | NOT RUN melalui RPC. Bukti editor 16/16 dicatat di Tahap A. Spreadsheet round-trip tetap di luar otorisasi tahap ini. |

Sebelum meminta consent tambahan atau membuat deployment privat, verifikasi akun qualification memiliki batas akses yang disetujui dan selesaikan penolakan baca marker melalui GAS. Jika ada, Product Owner cukup menunjuk satu pembanding sintetis existing yang telah diotorisasi dan sengaja tidak dibagikan ke akun qualification. Jika tidak tersedia, status uji penolakan provider atas target luar scratch tetap terbuka sampai bukti isolasi lain ditinjau. Seluruh 24 Q ID TQ-01/02 tetap BLOCKED untuk penutupan pada checkpoint, 35 Q berikutnya NOT RUN, dan seluruh tujuh gate OPEN.

[GAS readiness](GAS-READINESS-REPORT.md) · [Sinkronisasi](SYNC-REPORT.md) · [TEST_REGISTER](../../../docs/qualification/TEST_REGISTER.md)
