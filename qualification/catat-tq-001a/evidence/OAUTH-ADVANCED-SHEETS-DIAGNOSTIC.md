# CATAT-TQ-001A — OAuth & Advanced Sheets Diagnostic

**BLOCKED pada grant OAuth Spreadsheet dan bukti isolasi principal.** Scope Spreadsheet sudah dideklarasikan, tetapi `ScriptApp.getAuthorizationInfo()` mengembalikan `REQUIRED` untuk scope tersebut. Ini adalah hambatan otorisasi yang teramati untuk pembacaan marker GAS. Tidak ada permintaan consent tambahan. Positive control dan negative ACL control belum dijalankan.

| Trace | Nilai |
|---|---|
| Baseline review | `d2bd86c0052d3d4f5295a8eced66662b96332040` |
| Waktu checkpoint | 2026-12-15 07:51 UTC / 15:51 WITA |
| Sumber bukti | Apps Script Editor terautentikasi, runtime GAS V8 proyek existing, tanpa deployment |
| Source diagnostik yang dijalankan | Blob salinan `Code.gs` sementara `634db211216cdf864d7f8a22710a99ad7d7f8e88`. Diagnostik sudah dihapus. |
| Target | Scratch yang sama dengan checkpoint readiness. ID dan nonce cocok di Script Properties berdasarkan pemeriksaan boolean. |

## Expected versus actual

| Pemeriksaan | Expected | Actual | Disposisi |
|---|---|---|---|
| OAuth email | Scope `https://www.googleapis.com/auth/userinfo.email` dideklarasikan dan tersedia bagi eksekusi owner. | Manifest baseline mencantumkan scope tersebut. Panggilan `ScriptApp.getAuthorizationInfo(ScriptApp.AuthMode.FULL, [scope]).getAuthorizationStatus()` menghasilkan `NOT_REQUIRED`. | Grant tambahan tidak diperlukan untuk scope email. |
| OAuth Spreadsheet | Scope `https://www.googleapis.com/auth/spreadsheets` dideklarasikan dan tersedia sebelum akses Sheets. | Manifest mencantumkan scope persis. Pemeriksaan satu scope menghasilkan `REQUIRED`. | **Missing grant**, scope sudah tercantum di manifest. |
| OAuth gabungan | Pemeriksaan kedua scope baseline menghasilkan `NOT_REQUIRED` bila keduanya tersedia. | Pemeriksaan yang sama untuk gabungan email + Spreadsheet menghasilkan `REQUIRED`. Eksekusi berakhir tanpa dialog consent. | Pembacaan marker dihentikan sebelum panggilan Sheets. |
| Advanced Sheets dan Cloud Project | `Sheets` v4 terkonfigurasi, binding GET tersedia, dan tipe project Google Cloud diketahui. | Sidebar menampilkan `Sheets`, manifest yang diverifikasi memetakan `Sheets` v4, runtime melihat `Sheets.Spreadsheets.get` sebagai fungsi. Setelan Project menampilkan GCP `Default`. | Binding ada. Dokumentasi Google menyatakan API layanan lanjutan diaktifkan otomatis untuk project default. Kesiapan endpoint setelah grant belum dibuktikan. |
| Principal GAS | Active dan effective user tersedia, keduanya sama dengan owner qualification yang dikonfigurasi. | `activePresent`, `effectivePresent`, `activeIsOwner`, `effectiveIsOwner`, dan `activeEqualsEffective` semuanya `true`. | Identitas editor terverifikasi. Cakupan akses akun di luar scratch masih terbuka. |
| Kecocokan scratch | ID/nonce sama dengan scratch privat yang telah diverifikasi di readiness. | Pemeriksaan ID dan nonce mengembalikan cocok. Bukti sebelumnya menunjukkan scratch memiliki satu owner, sama dengan akun editor. | Pengikat target terbukti. Akses Advanced Sheets ke marker belum terbukti. |
| Positive control | Panggil helper marker hanya bila ketiga status otorisasi `NOT_REQUIRED`, principal cocok, dan kedua flag `false`. | `SKIPPED_NO_VERIFIED_GRANT` sebelum `Sheets.Spreadsheets.get`. | BLOCKED. |
| Negative ACL control | Setelah positive control berhasil, uji penolakan hanya pada pembanding sintetis existing yang diotorisasi. | Positive control belum berhasil dan pembanding yang diotorisasi belum tersedia. Tidak ada file lain yang diperiksa. | NOT RUN. |

## Atribusi akar penyebab

Grant untuk scope Spreadsheet belum tersedia pada principal dan konteks eksekusi Apps Script yang diperiksa. Ini mengidentifikasi prasyarat yang hilang di balik percobaan sebelumnya yang mencatat `AUTHORIZATION_OR_ACCESS_DENIED`. Karena exception mentah percobaan sebelumnya tidak direkam, sumber pesan historis itu maupun penyebab grant belum tersedia tidak dapat dipastikan lebih jauh.

- **Konfigurasi API/service:** pemeriksaan live membuktikan binding dan project default, tanpa bukti API dinonaktifkan. Belum ada respons dari endpoint Sheets setelah grant tersedia.
- **File permission:** ACL scratch dari readiness dan kecocokan principal tidak menunjukkan mismatch di sana. Izin efektif dari GAS ke scratch serta penolakan ke target luar tetap menunggu uji yang sah.
- **Account policy:** tidak ada penolakan kebijakan akun yang teramati. Pemeriksaan status saja tidak membedakan apakah grant belum pernah diberikan, dicabut, atau dibatasi kebijakan Google Workspace.
- **Kegagalan lain:** tidak ada panggilan Sheets pada run diagnostik ini, sehingga hasilnya tidak membuktikan quota, transport, atau status API setelah otorisasi.

## Bukti tersanitasi

```json
{"phase":"PRECHECK","scopes":{"email":"NOT_REQUIRED","spreadsheets":"REQUIRED","combined":"REQUIRED"},"servicePresent":true,"identity":{"activePresent":true,"effectivePresent":true,"activeIsOwner":true,"effectiveIsOwner":true,"activeEqualsEffective":true},"flags":{"writeFalse":true,"shortFalse":true}}
{"phase":"MARKER","result":"SKIPPED_NO_VERIFIED_GRANT"}
```

Diagnostik dihapus, `Code.gs` disimpan, dan editor dimuat ulang. Lima file berikut cocok dengan baseline setelah menambahkan satu LF pada salinan editor. Pemeriksaan ulang menunjukkan `TQ_ENABLE_SHEETS=false` dan `TQ_SHORT_EXPIRY=false`. Tidak ada perubahan manifest, izin, resource, deployment, atau isi Spreadsheet. Pengujian numerik 16/16 dari checkpoint sebelumnya tidak diulang. Native RPC tetap NOT RUN dan seluruh quality gate tetap OPEN.

| File editor | Blob baseline setelah normalisasi LF |
|---|---|
| Code.gs | `1d436dfd078c229de37f362e31ec06ee284dba0c` |
| Numeric.gs | `7d96be4f7d8829aceab4c4590054e8f6430d2649` |
| Fixture.gs | `78a2e154c287e217fca66fe1cf6a6b88789c52d2` |
| Index.html | `bdab4d3be508bc0d4e9509e839413f9b8b9213b1` |
| appsscript.json | `c7f446a2428105370627f21a8df2649f8eb41ec8` |

## Kelanjutan minimum

Product Owner perlu mengonfirmasi bahwa akun qualification existing memang dibatasi pada fixture dan bebas dari akses ke Spreadsheet nyata. Jika tersedia, tunjuk pembanding sintetis existing yang diotorisasi dan sengaja tidak dibagikan kepada principal. Kepemilikan scratch saja belum membuktikan batas akun. Scope baseline `spreadsheets` memberi izin baca dan tulis pada Spreadsheet yang dapat diakses principal. Flag aplikasi membatasi jalur tulis harness, sedangkan izin OAuth tetap berlaku pada cakupan scope itu.

Setelah batas akun dapat diterima, tindakan OAuth minimum adalah owner memberikan grant **scope Spreadsheet baseline** pada proyek existing melalui Google. Scope email sudah tersedia. Setelah grant sah dan status menjadi `NOT_REQUIRED`, jalankan hanya baca marker scratch sebagai positive control dengan kedua flag `false`. Negative ACL baru boleh dijalankan pada pembanding existing yang diotorisasi setelah positive control cocok. Jika pembanding belum tersedia, pertahankan gap isolasi efektif dan tahan deployment.

[Hosted read-only checkpoint](HOSTED-READ-ONLY-REPORT.md) · [Readiness dan ACL scratch](GAS-READINESS-REPORT.md) · [ScriptApp getAuthorizationInfo](https://developers.google.com/apps-script/reference/script/script-app#getauthorizationinfoauthmode,-oauthscopes) · [Advanced services dan Cloud Project](https://developers.google.com/apps-script/guides/services/advanced#enable-api-standard-projects)
