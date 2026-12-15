# CATAT-TQ-001A — Existing Principal Boundary Verification

**Verdict: NOT ISOLATED.** Principal qualification memiliki akses owner ke satu Spreadsheet yang metadata judulnya mengidentifikasi logbook operasional di bidang kerja organisasi, tanpa penanda uji atau fixture. Dokumen itu juga memiliki ACL `anyone/reader`. Klasifikasi ini berdasarkan metadata dan tidak membuat klaim tentang isi lembar. Tiga Spreadsheet lain belum dapat diklasifikasikan. Grant OAuth Spreadsheet dan deployment tetap tertahan.

| Trace | Nilai |
|---|---|
| Baseline review | `f5e9f872d514a3a7771b21fc1dc5c1e99d2a15bb` |
| Waktu checkpoint | 2026-12-15 08:06 UTC / 16:06 WITA |
| Identitas | Profil connector Drive dicocokkan dengan akun Google yang aktif pada editor Cloud Desktop melalui pembanding lokal. UI akun editor cocok dengan `TQ_OWNER_EMAIL`. Bukti runtime checkpoint OAuth mencatat active dan effective principal sama dan keduanya cocok dengan owner. Identitas runtime dipakai dari bukti itu tanpa menjalankan GAS ulang. |
| Flag | `TQ_ENABLE_SHEETS=false` dan `TQ_SHORT_EXPIRY=false` dibaca dari Setelan Project. |

## Metode dan cakupan

Inventaris memakai pencarian metadata-only Drive dengan tipe MIME `application/vnd.google-apps.spreadsheet` dan tanpa filter nama, waktu, atau riwayat akses. Kueri utama `trashed=false` pertama menghasilkan 5 file. Kueri yang sama dengan ukuran halaman 2 menghasilkan tiga halaman berisi 2, 2, dan 1 file. Token dilanjutkan sampai tidak tersedia dan himpunan lima ID unik cocok dengan kueri utama. Probe `trashed=true` mengembalikan 0. Kueri owner, non-owner, dan `sharedWithMe` digunakan sebagai silang cek, tanpa menggunakan salah satunya sebagai satu-satunya cakupan.

| Cakupan | Hasil |
|---|---:|
| Spreadsheet native aktif, unik | 5 |
| Dimiliki principal | 5 |
| Non-owner | 0 |
| Hasil filter `sharedWithMe` | 0 |
| Shared Drives yang terlihat oleh connector | 0 |
| Folder induk langsung unik | 3, semuanya `shared=false` pada metadata yang terlihat |
| File dengan ACL owner saja | 4 |
| File dengan ACL owner serta `anyone/reader` | 1 |
| File dengan ACL grup/domain atau penerima user tambahan yang teramati | 0 |

Metadata ACL diambil untuk lima file dan tiga folder induk langsung. Kelima izin owner file cocok dengan akun connector yang diperiksa. ACL `anyone/reader` adalah sharing keluar pada file milik principal. Itu tidak dihitung sebagai Spreadsheet yang dibagikan masuk oleh pengguna lain.

Cakupan terbatas pada file native dan ACL yang dikembalikan connector Drive untuk akun terhubung. Query tidak mengevaluasi keanggotaan grup, delegasi Workspace, seluruh rantai folder, maupun file yang baru dapat dibuka memakai tautan yang belum diketahui atau belum diindeks bagi principal. Connector juga tidak menyediakan indikator `incompleteSearch` mentah. Nol hasil untuk kategori tersebut adalah hasil yang teramati. Verdict bertumpu pada temuan positif satu file operasional dengan hak owner.

## Klasifikasi metadata

| Kategori | Jumlah | Dasar |
|---|---:|---|
| Scratch CATAT-TQ-001A | 1 | ID cocok dengan scratch yang telah diverifikasi pada checkpoint readiness. |
| Fixture sintetis lain | 0 | Tidak ada metadata yang mengonfirmasi fixture tambahan. |
| Non-fixture | 1 | Metadata mengidentifikasi catatan kerja operasional organisasi tanpa penanda uji atau sintetis. Principal tercatat owner. |
| Tidak dapat diklasifikasikan | 3 | Judul, induk langsung, dan ACL tidak mendukung klasifikasi yang dapat dipertanggungjawabkan. |

Tidak ada kandidat pembanding sintetis yang teridentifikasi. Scratch yang sudah diketahui dimiliki akun qualification dan tidak cocok sebagai pembanding penolakan akses. Tidak ada isi Spreadsheet yang dibuka dan tidak ada file yang dipakai sebagai target uji. Bukti repository hanya berisi hitungan, kategori, dan status kesesuaian identitas.

## Rekomendasi kelanjutan

Tahan consent `spreadsheets`. Scope baseline memberi hak baca dan tulis atas Spreadsheet yang dapat diakses akun, termasuk temuan non-fixture. Opsi dengan pekerjaan ulang minimal adalah menunjuk principal qualification isolated yang sudah tersedia bila ada, mempertahankan harness dan bukti GAS V8, lalu menilai ulang hanya ikatan principal, akses proyek existing, dan ACL scratch. Jika pemisahan akun memerlukan perubahan akses, perlakukan sebagai remediasi yang memerlukan otorisasi. Jangan memindahkan atau mengubah akses Spreadsheet operasional hanya untuk melanjutkan uji.

Setelah batas principal baru didukung bukti, urutkan consent baseline, positive control marker GAS, dan negative ACL hanya pada pembanding existing yang diotorisasi. Tidak ada consent, perubahan ACL/source, deployment, pembuatan resource Google, atau pengulangan numerik dalam checkpoint ini. Seluruh gate tetap OPEN.

[Diagnostik OAuth](OAUTH-ADVANCED-SHEETS-DIAGNOSTIC.md) · [Readiness](GAS-READINESS-REPORT.md) · [Hosted read-only](HOSTED-READ-ONLY-REPORT.md)
