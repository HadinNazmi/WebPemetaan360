# Product Requirements Document

## Sistem Informasi Pengelolaan Proposal TJSL PT Pertamina Patra Niaga RU Dumai

| Atribut          | Keterangan                                                                                                          |
| ---------------- | ------------------------------------------------------------------------------------------------------------------- |
| Versi            | 2.4                                                                                                                 |
| Status           | Final dengan rincian operasional yang masih perlu dikonfirmasi                                                      |
| Teknologi target | PHP, Laravel, Blade, MySQL                                                                            |
| Pengguna         | Masyarakat, Admin, Atasan                                                                                           |
| Ruang lingkup    | Penerimaan proposal hardfile, pelacakan Non Program, monitoring internal Program TJSL/PROPER, dan pemantauan Atasan |

## 0. Proses manual saat ini dan rancangan digital

Foto sketsa dan tabel Monitoring Non Program menggambarkan proses manual yang sedang berjalan. Tabel lama mencatat Survei → Surat Persetujuan → SPB → GDrive Koperasi → Transfer. Rangkaian tersebut menjadi rujukan kebutuhan informasi dan serah terima pekerjaan. Rancangan Laravel di bawah mengubah cara petugas mencatat dan memantau proses.

| Proses saat ini                                             | Rancangan web Laravel                                                                                                                           |
| ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Proposal hardfile diterima Admin                            | Penyerahan tetap secara fisik. Admin membuat entri proposal dan sistem mencatat nomor agenda serta waktu penerimaan.                            |
| Progres dipantau melalui checklist spreadsheet              | Petugas memperbarui tahap di web. Sistem menyimpan waktu, petugas, dan riwayat, lalu memperbarui dashboard Atasan dari data yang sama.          |
| Survei dilakukan petugas                                    | Survei tetap dilakukan petugas. Penugasan, hasil, dan bukti dicatat di web.                                                                     |
| Surat Persetujuan dan SPB diproses sebagai dokumen terpisah | Admin mencatat dokumen pada proposal terkait. Pembuatan atau pencetakan dari web bergantung pada format dokumen yang disepakati.                |
| Berkas dicatat di GDrive Koperasi                           | Web menyimpan dokumen atau referensi arsip privat. Jika arsip GDrive Koperasi tetap diwajibkan, Admin mencatat konfirmasinya di web.            |
| Transfer dilakukan melalui proses operasional               | Petugas berwenang melakukan transfer melalui kanal yang berlaku. Admin mencatat konfirmasi dan bukti, lalu sistem memperbarui status dan rekap. |

## 1. Ringkasan eksekutif dan tujuan produk

Masyarakat menyerahkan proposal hardfile kepada Admin. Admin mencatat dan memeriksa kelengkapan berkas, lalu meneruskannya untuk persetujuan Officer 1 dan Officer 2. Setelah keduanya setuju, Manager memeriksa proposal. Jika Manager setuju, Admin mencatat hasilnya di web. Untuk Non Program, pembaruan tersebut mengaktifkan kode pelacakan yang disampaikan kepada pengaju. Survei lokasi baru dapat dijadwalkan setelah pembaruan ini.

Sistem membedakan dua jalur. Pada rancangan web, proposal masyarakat mengikuti jalur Non Program dari penerimaan, persetujuan kedua Officer dan Manager, survei lokasi, penetapan nominal, pencatatan SPB, hingga konfirmasi transfer. Pengarsipan GDrive Koperasi dapat diaktifkan sebagai prasyarat transfer jika diwajibkan oleh proses operasional. Program TJSL dan PROPER dipantau melalui jalur internal dengan daftar tahapan sendiri. Atasan dapat melihat kemajuan kedua jalur sejak dicatat.

### 1.1 Tujuan produk

1. Memudahkan masyarakat mengecek kemajuan proposal yang telah disetujui Manager dan diperbarui Admin.
2. Mencatat siapa yang menangani proposal dan kapan setiap tahap berubah.
3. Mencatat penyelesaian Survei, Surat Persetujuan, SPB, dan Transfer sebagai tahap terpisah, beserta konfirmasi arsip bila diperlukan.
4. Menyediakan dashboard Atasan dengan status terkini, riwayat, dan proposal yang tertahan.

### 1.2 Hak akses

| Aktivitas                                             | Masyarakat                         | Admin                                                                      | Atasan                                                                             |
| ----------------------------------------------------- | ---------------------------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Menyerahkan proposal                                  | Menyerahkan hardfile kepada Admin  | Menerima dan mencatat                                                      | Melihat catatan penerimaan                                                         |
| Pelacakan proposal                                    | Melihat status melalui kode unik   | Melihat dan menyampaikan kode                                              | Melihat status dari dashboard                                                      |
| Persetujuan sebelum survei                            | —                                  | Memeriksa kelengkapan dan mencatat keputusan yang diterima                 | Officer 1 dan Officer 2 memberi persetujuan, lalu Manager memeriksa dan memutuskan |
| Penugasan dan pembaruan survei                        | —                                  | Menugaskan petugas, mencatat hasil, atau memperbarui hasil jika ditugaskan | Melihat petugas, jadwal, dan hasil                                                 |
| Surat Persetujuan, SPB, GDrive Koperasi, dan Transfer | Melihat status ringkas Non Program | Memperbarui setiap tahap                                                   | Melihat rincian dan dokumen terkait                                                |
| Dashboard dan laporan                                 | —                                  | Mengelola dan memantau                                                     | Membaca seluruh proposal dan laporan                                               |

**Asumsi rancangan.** Petugas survei memakai izin operasional terbatas pada penugasan. Admin juga dapat mencatat hasil atas nama petugas. Rancangan ini memodelkan keputusan Officer 1, Officer 2, dan Manager sebagai keputusan yang dicatat Admin di web. Para atasan dapat melihat progres. Kewenangan menetapkan nominal final setelah survei masih perlu dikonfirmasi.

## 2. Kebutuhan fungsional

| ID    | Modul                                       | Perilaku yang dibutuhkan                                                                                                                                                                                                                                                                                                                                                                                |
| ----- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-01 | Penerimaan hardfile                         | Admin mencatat nomor agenda internal, tanggal terima, pengaju, judul, nomor WhatsApp aktif, kategori/program bila sudah diketahui, nominal usulan jika ada, dan referensi arsip fisik.                                                                                                                                                                                                                  |
| FR-02 | Persetujuan sebelum survei                  | Admin memeriksa kelengkapan dan mencatat keputusan masing-masing Officer. Manager baru menerima proposal setelah kedua Officer setuju. Admin mencatat hasil pemeriksaan Manager. Jika Manager setuju, sistem membuka penugasan survei dan menerbitkan kode unik untuk Non Program.                                                                                                                      |
| FR-03 | Pelacakan publik                            | Masyarakat memasukkan kode unik untuk melihat status terkini, tanggal pembaruan, dan riwayat yang boleh ditampilkan. Form publik hanya menyediakan pencarian status.                                                                                                                                                                                                                                    |
| FR-04 | Survei lokasi                               | Setelah persetujuan Manager dicatat, Admin menugaskan petugas. Petugas memeriksa kondisi lokasi dan kebutuhan bantuan, lalu mencatat temuan, bukti, serta rekomendasi nominal berdasarkan hasil survei.                                                                                                                                                                                                 |
| FR-05 | Penetapan nominal bantuan                   | Admin mencatat nominal yang benar-benar disetujui setelah survei, beserta referensi keputusan dan pejabat yang menetapkannya. Nominal tersebut menjadi dasar pencatatan Surat Persetujuan dan SPB.                                                                                                                                                                                                      |
| FR-06 | Surat Persetujuan, SPB, dan GDrive Koperasi | Setelah survei, Admin mencatat Surat Persetujuan. Setelah surat tercatat, Admin memverifikasi checklist berkas SPB. Jika semua syarat wajib lengkap, Admin dapat mencatat Surat Perintah Bayar (SPB), lalu mencatat konfirmasi pengarsipan jika tahap GDrive Koperasi diaktifkan.                                                                                                                       |
| FR-07 | Realisasi transfer                          | Admin mencatat hasil berdasarkan konfirmasi transfer, termasuk tanggal, nominal aktual, dan referensi atau bukti. Transfer yang gagal atau tertunda tetap tercatat untuk tindak lanjut.                                                                                                                                                                                                                 |
| FR-08 | Monitoring Program TJSL dan PROPER          | Admin dan Atasan melihat daftar tahapan khusus jalur internal. Admin berwenang memperbarui progres. Jalur ini memakai definisi tahap tersendiri dan tidak menerbitkan kode pelacakan publik.                                                                                                                                                                                                            |
| FR-09 | Dashboard Atasan                            | Sediakan tampilan Non Program dan Program TJSL/PROPER. Tabel Non Program menampilkan Nama Proposal, Perihal, Nilai Transfer, Survei, Surat Persetujuan, SPB, dan Transfer, serta GDrive Koperasi jika tahap arsip diaktifkan. Dashboard dan detail internal menampilkan persentase kelengkapan per proposal sesuai FR-11. Atasan dapat membuka detail dan memfilter jalur, tahap, periode, dan petugas. |
| FR-10 | Riwayat dan rekap                           | Simpan setiap perubahan status dengan waktu dan pelaku. Sediakan rekap jumlah proposal, nominal disetujui, dan nominal yang sudah benar-benar ditransfer.                                                                                                                                                                                                                                               |
| FR-11 | Persentase kelengkapan checklist            | Sistem menghitung progres dari jumlah kategori checklist yang sudah lengkap dibagi jumlah kategori yang berlaku untuk proposal, dikali 100%. Tampilkan persentase dan jumlah kategori lengkap terhadap total kategori.                                                                                                                                                                                  |
| FR-12 | Permintaan kelengkapan berkas awal          | Admin menandai syarat yang kurang dan menyimpan hasil pemeriksaan dengan status Perlu Perbaikan. Halaman detail menyiapkan draf WhatsApp berisi nomor agenda dan daftar syarat yang kurang. Admin meninjau draf dan menekan Kirim di WhatsApp.                                                                                                                                                          |

### 2.1 Status dan aturan transisi

| Tahap atau status                                               | Pemicu dan aturan                                                                                                                                                                                                                    |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Diterima → Dalam Pemeriksaan                                    | Admin mencatat hardfile, lalu memulai pemeriksaan.                                                                                                                                                                                   |
| Perlu Perbaikan → Dalam Pemeriksaan                             | Admin meminta kelengkapan melalui WhatsApp sesuai FR-12. Setelah perbaikan diterima secara fisik, Admin memeriksa ulang.                                                                                                             |
| Menunggu Persetujuan Officer                                    | Officer 1 dan Officer 2 masing-masing memberi keputusan. Jika satu keputusan belum setuju, proposal belum dapat diteruskan ke Manager.                                                                                               |
| Menunggu Pemeriksaan Manager                                    | Proposal diteruskan setelah kedua Officer menyetujui. Jika Manager meminta perbaikan atau menolak, Admin mencatat hasilnya dan penugasan survei belum tersedia.                                                                      |
| Disetujui Manager                                               | Admin mencatat hasil persetujuan Manager. Sistem membuka penugasan survei dan membuat satu kode pelacakan untuk Non Program.                                                                                                         |
| Survei Dijadwalkan → Survei Berlangsung → Hasil Survei Diterima | Admin menugaskan petugas dan menetapkan jadwal. Hasil masuk setelah petugas atau Admin pencatat menyimpan temuan.                                                                                                                    |
| Survei Ulang                                                    | Jika hasil perlu diperiksa lagi, Admin menjadwalkan putaran survei baru. Hasil putaran sebelumnya tetap tersimpan.                                                                                                                   |
| Ditolak setelah Survei                                          | Keputusan akhir hasil survei dicatat. Kode tetap dapat digunakan untuk melihat status penolakan dan keterangan publik yang tersedia.                                                                                                 |
| Surat Persetujuan                                               | Setelah hasil survei tersedia dan persetujuan tercatat, Admin mencatat nomor, tanggal, dan dokumen Surat Persetujuan.                                                                                                                |
| Pemeriksaan Berkas SPB                                          | Setelah Surat Persetujuan tercatat, Admin memeriksa KTP, invoice, kuitansi, dan satu syarat tambahan yang namanya masih perlu dikonfirmasi.                                                                                          |
| SPB → GDrive Koperasi                                           | Admin mencatat nomor, tanggal, dan dokumen SPB setelah Surat Persetujuan dan seluruh berkas wajib SPB terverifikasi lengkap. Jika tahap GDrive Koperasi diwajibkan, Admin menandai pengarsipan dan mencatat referensi bila tersedia. |
| Transfer Tertunda atau Gagal → Menunggu Konfirmasi Transfer     | Transfer diproses setelah SPB dan semua prasyarat pengarsipan yang berlaku tercatat. Jika tertunda atau gagal, Admin mencatat kendala dan riwayat upaya berikutnya.                                                                  |
| Transfer Terkonfirmasi → Selesai                                | Admin mencatat tanggal, nilai aktual, dan referensi atau bukti transfer. Transfer menjadi tahap terakhir checklist Non Program.                                                                                                      |

### 2.2 Jalur internal Program TJSL dan PROPER

Sketsa menunjukkan jalur internal tersendiri dengan rangkaian dokumen dan proses menuju pencairan. Label yang terbaca mencakup Proposal, SOW, PAR, Req PR, MoU/SPK, PO, BA, dan SP3. Urutan setelah SP3, ejaan dan kepanjangan singkatan, serta aturan pencairan perlu dikonfirmasi. Gunakan daftar tahap internal yang dapat dikonfigurasi. Jangan gunakan checklist Non Program sebagai daftar tahap jalur internal.

Sketsa juga menunjukkan kajian dan pengelompokan proposal. Nama cabang serta pengaruhnya terhadap tahapan perlu dikonfirmasi sebelum dijadikan aturan sistem.

### 2.3 Ketentuan pelacakan dan pencatatan

- Nomor agenda internal dibuat saat hardfile diterima. Kode publik untuk Non Program dibuat sekali, secara acak dan unik, saat Admin mencatat persetujuan Manager. Pembuatan ulang akibat permintaan ganda mengembalikan kode yang sudah ada.
- Halaman publik menampilkan status, waktu pembaruan, dan keterangan yang ditandai untuk masyarakat. Catatan survei internal, identitas petugas, dokumen surat, data rekening, kontak, dan bukti transfer tetap terbatas pada akses internal.
- Persetujuan Manager sebelum survei mengaktifkan pelacakan Non Program. Setelah survei, nominal rekomendasi dicatat terpisah dari nominal final yang disetujui. Surat Persetujuan dan SPB memakai nominal final.
- Surat terbit belum menambah realisasi. Rekap realisasi hanya menghitung transfer terkonfirmasi. Kegagalan dan pengulangan transfer mempertahankan catatan sebelumnya.
- Perubahan status harus mengikuti tahap yang diizinkan. Sistem menyimpan perubahan status dan riwayat dalam satu transaksi.

### 2.4 Perhitungan persentase kelengkapan

- Setiap kategori checklist memiliki bobot yang sama. Kategori dihitung lengkap saat semua data atau bukti wajib untuk kategori tersebut tercatat sesuai aturan tahap. Isian sebagian tetap ditampilkan sebagai belum lengkap.
- Checklist Non Program menggunakan Survei, Surat Persetujuan, SPB, dan Transfer, ditambah GDrive Koperasi jika diwajibkan. Program TJSL dan PROPER menggunakan checklist yang dikonfigurasi untuk jalurnya. Kategori yang tidak berlaku dikeluarkan dari pembagi.
- Sistem menghitung ulang setelah pembaruan checklist disimpan. Detail proposal menampilkan kategori yang sudah lengkap dan yang masih perlu dilengkapi. Jika checklist belum dikonfigurasi, tampilkan keterangan bahwa persentase belum tersedia.
- Contoh. Survei, Surat Persetujuan, dan SPB sudah lengkap. Jika Transfer masih menunggu konfirmasi dan GDrive Koperasi tidak diwajibkan, dashboard menampilkan **75% (3 dari 4 kategori)**. Jika GDrive Koperasi diwajibkan dan arsipnya belum lengkap, dashboard menampilkan **60% (3 dari 5 kategori)**.

### 2.5 Checklist berkas Surat Perintah Bayar (SPB)

| Syarat         | Ketentuan                                                                                                  |
| -------------- | ---------------------------------------------------------------------------------------------------------- |
| KTP            | Wajib diverifikasi oleh Admin.                                                                             |
| Invoice        | Wajib diverifikasi oleh Admin.                                                                             |
| Kuitansi       | Wajib diverifikasi oleh Admin.                                                                             |
| Syarat keempat | Nama dan kriteria verifikasi perlu dikonfirmasi sebelum checklist difinalkan untuk penggunaan operasional. |

- Di detail SPB, tampilkan status tiap syarat dan progres kelengkapan berkas. Jika tiga dari empat syarat lengkap, tampilkan **75% (3 dari 4 syarat)**. Pada progres proposal, kategori SPB dihitung lengkap setelah seluruh syarat wajib terverifikasi dan dokumen SPB tercatat.
- Jika ada berkas SPB yang masih perlu dilengkapi oleh pengaju, Admin dapat membuka WhatsApp dengan draf berisi nomor agenda dan daftar nama berkas yang kurang. Admin memeriksa draf dan mengirimnya dari WhatsApp. Detail identitas dalam KTP dan salinan berkas tetap dikelola di area internal.
- Server memeriksa kelengkapan berkas wajib sebelum menerima pencatatan SPB.

### 2.6 Pesan WhatsApp untuk berkas awal dan berkas SPB

- Tombol **Buka WhatsApp** pada detail Admin memakai nomor pengaju dan daftar kekurangan dari hasil pemeriksaan yang sudah disimpan pada tahap terkait. Untuk nomor HP Indonesia, sistem menormalkan nomor ke format internasional tanpa tanda tambah sebelum menyusun tautan `wa.me`. Jika nomor belum valid atau daftar kekurangan kosong, tampilkan keterangan agar Admin dapat memperbaiki datanya.
- Untuk pemeriksaan awal, tombol tersedia saat status **Perlu Perbaikan**. Untuk SPB, tombol tersedia jika ada syarat yang masih perlu diserahkan oleh pengaju. Draf menggunakan nomor agenda sebagai rujukan dan memuat nama berkas yang perlu dilengkapi serta petunjuk penyerahan fisik.
- Admin memeriksa draf dan mengirimkannya dari WhatsApp. Membuka tautan hanya membuka draf dan tidak mencatat konfirmasi pengiriman. Nomor WhatsApp dan hasil pemeriksaan berkas hanya dapat diakses sesuai hak akses internal.

## 3. Arsitektur database MySQL

Gunakan primary key BIGINT, foreign key, dan timestamps Laravel. Nilai rupiah disimpan sebagai DECIMAL(18,2).

| Tabel                           | Kolom utama dan fungsi                                                                                                                                                                                                                                                                  |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `users`                         | `nama`, `email` unik, `password` dalam bentuk hash, `role` Admin atau Atasan, `jabatan` Officer 1, Officer 2 atau Manager untuk Atasan, serta izin operasional untuk petugas. Masyarakat mengakses pelacakan tanpa akun.                                                                |
| `kategori_program`              | `nama`, `deskripsi`. Master kategori yang bisa dipertahankan dari PRD awal.                                                                                                                                                                                                             |
| `program_tjsl`                  | `kategori_id`, `nama`, `tahun`, `anggaran`, `deskripsi`. Program dapat dipilih jika sudah diketahui.                                                                                                                                                                                    |
| `proposals`                     | `jalur` Non Program atau internal, `program_id` opsional, `nomor_agenda` unik, `judul`, `perihal`, `nama_pengaju`, `kontak_pengaju`, `tanggal_terima`, `referensi_arsip`, `nominal_usulan`, `nominal_disetujui`, `status`, `created_by`. Indeks pada jalur, status, dan tanggal terima. |
| `proposal_initial_requirements` | `proposal_id`, `nama_syarat`, `status`, `catatan`, `checked_by`, `checked_at`. Simpan hasil pemeriksaan berkas awal per proposal.                                                                                                                                                       |
| `proposal_spb_requirements`     | `proposal_id`, `nama_syarat`, `status`, `catatan`, `verified_by`, `verified_at`. Simpan hasil pemeriksaan tiap syarat SPB per proposal.                                                                                                                                                 |
| `proposal_tracking_codes`       | `proposal_id` unik, `kode` unik, `issued_at`, `issued_by`. Satu kode publik untuk satu proposal.                                                                                                                                                                                        |
| `proposal_status_histories`     | `proposal_id`, `status_sebelum`, `status_sesudah`, `catatan_internal`, `catatan_publik` opsional, `tampil_publik`, `changed_by`, `changed_at`.                                                                                                                                          |
| `proposal_surveys`              | `proposal_id`, `petugas_id` opsional, `nama_petugas` jika ditangani di luar sistem, `jadwal`, `tanggal_pelaksanaan`, `hasil`, `rekomendasi`, `nominal_rekomendasi`, `path_bukti`, `recorded_by`. Survei ulang disimpan sebagai putaran terpisah.                                        |
| `proposal_pre_survey_decisions` | `proposal_id`, `tahap` Officer 1, Officer 2 atau Manager, `decision_maker_id`, `keputusan`, `catatan`, `decided_at`, `recorded_by`. Simpan riwayat keputusan per tahap.                                                                                                                 |
| `proposal_approvals`            | `proposal_id`, `nominal_final`, `approved_by`, `approved_at`, `nomor_surat`, `tanggal_surat`, `path_surat`, `recorded_by`. Keputusan nominal dan Surat Persetujuan setelah survei.                                                                                                      |
| `transfer_orders`               | `proposal_id` unik, `nomor_spb` unik, `tanggal_spb`, `nominal`, `path_spb`, `issued_by`.                                                                                                                                                                                                |
| `koperasi_archives`             | `proposal_id` unik, `archived_at`, `drive_reference` opsional, `recorded_by`. Pencatatan pengarsipan manual pada tahap awal implementasi.                                                                                                                                               |
| `internal_workflow_steps`       | `nama`, `urutan`, `aktif`. Definisi tahap internal Program TJSL/PROPER.                                                                                                                                                                                                                 |
| `internal_proposal_steps`       | `proposal_id`, `workflow_step_id`, `status`, `completed_at`, `updated_by`, `referensi`. Progres per proposal internal.                                                                                                                                                                  |
| `transfer_records`              | `transfer_order_id`, `status` tertunda, gagal atau terkonfirmasi, `tanggal`, `nominal_aktual`, `referensi`, `path_bukti`, `recorded_by`. Beberapa upaya dapat dicatat per surat. Terapkan maksimal satu konfirmasi per surat untuk model transfer tunggal.                              |

## 4. Desain Laravel dan rute web

Gunakan Blade untuk halaman, Eloquent untuk relasi, Form Request untuk validasi, dan Policy untuk hak akses. Terapkan satu layanan transisi agar pembaruan status, pencatatan riwayat, dan penerbitan kode mengikuti aturan yang sama. Simpan berkas internal secara privat. Batasi frekuensi pencarian publik dan tampilkan pesan umum untuk kode yang tidak ditemukan.

| Metode dan rute                                                              | Akses dan fungsi                                                                                             |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| GET `/`, GET dan POST `/pelacakan`                                           | Masyarakat membuka form dan mengecek status melalui kode yang dikirim di badan permintaan.                   |
| GET dan POST `/login`, POST `/logout`                                        | Autentikasi sesi untuk akun internal.                                                                        |
| GET `/admin/dashboard`, GET dan POST `/admin/proposal`                       | Admin melihat antrean dan mencatat hardfile.                                                                 |
| GET `/admin/proposal/{id}`, PATCH `/admin/proposal/{id}`                     | Admin berwenang melihat detail dan memperbarui data administratif.                                           |
| PATCH `/admin/proposal/{id}/syarat-awal`                                     | Admin menyimpan hasil pemeriksaan berkas awal dan memperbarui status sesuai hasilnya.                        |
| POST `/admin/proposal/{id}/keputusan`                                        | Admin mencatat keputusan Officer 1, Officer 2, atau Manager sesuai tahap dan identitas pengambil keputusan.  |
| POST `/admin/proposal/{id}/survei`, PATCH `/admin/survei/{id}`               | Admin menugaskan survei. Petugas berizin hanya memperbarui survei yang ditugaskan.                           |
| POST `/admin/proposal/{id}/surat-persetujuan`                                | Admin mencatat Surat Persetujuan setelah survei.                                                             |
| PATCH `/admin/proposal/{id}/syarat-spb`                                      | Admin mencatat hasil pemeriksaan setiap syarat SPB.                                                          |
| POST `/admin/proposal/{id}/spb`, GET `/admin/spb/{id}/cetak`                 | Admin mencatat SPB setelah prasyarat surat dan checklist terpenuhi, lalu mencetaknya jika format disepakati. |
| POST `/admin/proposal/{id}/gdrive-koperasi`                                  | Admin menandai pengarsipan dan menyimpan referensi bila tersedia.                                            |
| PATCH `/admin/proposal/{id}/tahap-internal/{step}`                           | Admin mencatat progres Program TJSL/PROPER.                                                                  |
| POST `/admin/spb/{id}/realisasi`                                             | Admin mencatat upaya atau konfirmasi transfer setelah prasyarat yang berlaku terpenuhi.                      |
| GET `/atasan/dashboard`, GET `/atasan/proposal`, GET `/atasan/proposal/{id}` | Atasan memantau daftar, detail, dan riwayat tanpa aksi perubahan.                                            |
| GET `/laporan`                                                               | Admin dan Atasan melihat rekap proposal dan realisasi.                                                       |

### 4.1 Struktur folder proyek

Pohon ini merinci rancangan proyek **Laravel + Blade + Eloquent + MySQL**. Fokusnya pada file yang dibuat atau dikonfigurasi untuk TJSL dan direktori runtime yang berkaitan langsung. Nama folder akar `tjsl-dumai` adalah usulan. Aset halaman Blade dikompilasi dengan Vite.

```text
tjsl-dumai/
├── app/
│   ├── Enums/
│   │   ├── ProposalPath.php
│   │   ├── ProposalStatus.php
│   │   ├── DecisionStage.php
│   │   └── TransferStatus.php
│   ├── Models/
│   │   ├── User.php
│   │   ├── ProgramCategory.php
│   │   ├── TjslProgram.php
│   │   ├── Proposal.php
│   │   ├── ProposalInitialRequirement.php
│   │   ├── ProposalSpbRequirement.php
│   │   ├── ProposalTrackingCode.php
│   │   ├── ProposalStatusHistory.php
│   │   ├── ProposalSurvey.php
│   │   ├── ProposalPreSurveyDecision.php
│   │   ├── ProposalApproval.php
│   │   ├── TransferOrder.php
│   │   ├── KoperasiArchive.php
│   │   ├── InternalWorkflowStep.php
│   │   ├── InternalProposalStep.php
│   │   └── TransferRecord.php
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── PublicTrackingController.php
│   │   │   ├── SessionController.php
│   │   │   ├── InternalDocumentController.php
│   │   │   ├── ReportController.php
│   │   │   ├── Admin/
│   │   │   │   ├── DashboardController.php
│   │   │   │   ├── ProposalController.php
│   │   │   │   ├── RequirementController.php
│   │   │   │   ├── DecisionController.php
│   │   │   │   ├── SurveyController.php
│   │   │   │   ├── ApprovalController.php
│   │   │   │   ├── SpbController.php
│   │   │   │   ├── KoperasiArchiveController.php
│   │   │   │   ├── TransferController.php
│   │   │   │   └── InternalStepController.php
│   │   │   └── Atasan/
│   │   │       └── MonitoringController.php
│   │   └── Requests/
│   │       ├── LoginRequest.php
│   │       ├── TrackProposalRequest.php
│   │       ├── StoreProposalRequest.php
│   │       ├── UpdateProposalRequest.php
│   │       ├── UpdateInitialRequirementsRequest.php
│   │       ├── RecordDecisionRequest.php
│   │       ├── AssignSurveyRequest.php
│   │       ├── UpdateSurveyRequest.php
│   │       ├── RecordApprovalRequest.php
│   │       ├── UpdateSpbRequirementsRequest.php
│   │       ├── StoreSpbRequest.php
│   │       ├── RecordArchiveRequest.php
│   │       ├── RecordTransferRequest.php
│   │       ├── UpdateInternalStepRequest.php
│   │       └── ProposalFilterRequest.php
│   ├── Policies/
│   │   ├── ProposalPolicy.php
│   │   └── SurveyPolicy.php
│   ├── Providers/
│   │   └── AppServiceProvider.php
│   └── Services/
│       ├── ProposalWorkflowService.php
│       ├── PreSurveyDecisionService.php
│       ├── TrackingService.php
│       ├── CompletenessService.php
│       ├── WhatsAppDraftService.php
│       ├── InternalWorkflowService.php
│       └── ProposalReportService.php
├── bootstrap/
│   ├── app.php
│   └── cache/
├── config/
│   ├── app.php
│   ├── auth.php
│   ├── database.php
│   ├── filesystems.php
│   ├── session.php
│   └── tjsl.php
├── database/
│   ├── migrations/
│   │   ├── create_users_table.php
│   │   ├── create_kategori_program_table.php
│   │   ├── create_program_tjsl_table.php
│   │   ├── create_proposals_table.php
│   │   ├── create_proposal_initial_requirements_table.php
│   │   ├── create_proposal_spb_requirements_table.php
│   │   ├── create_proposal_tracking_codes_table.php
│   │   ├── create_proposal_status_histories_table.php
│   │   ├── create_proposal_surveys_table.php
│   │   ├── create_proposal_pre_survey_decisions_table.php
│   │   ├── create_proposal_approvals_table.php
│   │   ├── create_transfer_orders_table.php
│   │   ├── create_koperasi_archives_table.php
│   │   ├── create_internal_workflow_steps_table.php
│   │   ├── create_internal_proposal_steps_table.php
│   │   └── create_transfer_records_table.php
│   └── seeders/
│       ├── DatabaseSeeder.php
│       ├── ProgramMasterSeeder.php
│       └── InternalWorkflowStepSeeder.php
├── routes/
│   └── web.php
├── resources/
│   ├── views/
│   │   ├── layouts/
│   │   │   ├── public.blade.php
│   │   │   └── internal.blade.php
│   │   ├── public/
│   │   │   └── tracking.blade.php
│   │   ├── auth/
│   │   │   └── login.blade.php
│   │   ├── admin/
│   │   │   ├── dashboard.blade.php
│   │   │   ├── proposals/
│   │   │   │   ├── index.blade.php
│   │   │   │   ├── create.blade.php
│   │   │   │   ├── show.blade.php
│   │   │   │   ├── initial-requirements.blade.php
│   │   │   │   ├── decisions.blade.php
│   │   │   │   ├── survey-assignment.blade.php
│   │   │   │   ├── approval.blade.php
│   │   │   │   ├── spb.blade.php
│   │   │   │   ├── koperasi-archive.blade.php
│   │   │   │   ├── transfer.blade.php
│   │   │   │   └── internal-steps.blade.php
│   │   │   └── spb/
│   │   │       └── print.blade.php
│   │   ├── surveys/
│   │   │   └── edit.blade.php
│   │   ├── atasan/
│   │   │   ├── dashboard.blade.php
│   │   │   ├── index.blade.php
│   │   │   └── show.blade.php
│   │   ├── reports/
│   │   │   └── index.blade.php
│   │   └── components/
│   │       ├── status-badge.blade.php
│   │       ├── checklist-progress.blade.php
│   │       ├── status-history.blade.php
│   │       └── form-errors.blade.php
│   ├── css/
│   │   └── app.css
│   └── js/
│       └── app.js
├── public/
│   ├── index.php
│   └── build/
├── storage/
│   ├── app/
│   │   └── private/
│   │       ├── surveys/
│   │       ├── approvals/
│   │       ├── spb/
│   │       └── transfers/
│   ├── framework/
│   │   ├── cache/
│   │   ├── sessions/
│   │   └── views/
│   └── logs/
│       └── laravel.log
├── tests/
│   ├── Feature/
│   │   ├── ProposalIntakeTest.php
│   │   ├── PreSurveyDecisionTest.php
│   │   ├── PublicTrackingTest.php
│   │   ├── SurveyAccessTest.php
│   │   ├── PaymentWorkflowTest.php
│   │   └── MonitoringTest.php
│   └── Unit/
│       └── CompletenessServiceTest.php
├── .env.example
├── .gitignore
└── artisan/
    ├── composer.json
    ├── composer.lock
    ├── package.json
    ├── package-lock.json
    ├── phpunit.xml
    ├── vite.config.js
    └── README.md
```

### 4.2 Isi setiap folder dan fungsi file

#### `app/Enums/`

Nilai yang dipakai bersama dalam workflow dan hak akses.

| File atau subfolder | Fungsi |
| --- | --- |
| `ProposalPath.php` | Jalur Non Program dan internal. Program TJSL dan PROPER memakai definisi tahap masing-masing. |
| `ProposalStatus.php` | Status proposal dari penerimaan hingga selesai, termasuk perbaikan dan penolakan. |
| `DecisionStage.php` | Identitas tahap Officer 1, Officer 2, dan Manager. |
| `TransferStatus.php` | Status upaya transfer tertunda, gagal, dan terkonfirmasi. |

#### `app/Models/`

Model Eloquent dan relasi untuk tabel pada bagian 3.

| File atau subfolder | Fungsi |
| --- | --- |
| `User.php` | Akun internal, peran, jabatan, dan izin penugasan survei. |
| `ProgramCategory.php` | Master `kategori_program`. |
| `TjslProgram.php` | Master `program_tjsl` beserta relasi kategori. |
| `Proposal.php` | Data agenda, jalur, status, nominal usulan dan final, serta relasi seluruh tahap. |
| `ProposalInitialRequirement.php` | Hasil pemeriksaan berkas awal per syarat. |
| `ProposalSpbRequirement.php` | Hasil verifikasi setiap syarat SPB, termasuk pemeriksa dan waktu verifikasi. |
| `ProposalTrackingCode.php` | Kode publik unik dengan relasi satu-ke-satu ke proposal. |
| `ProposalStatusHistory.php` | Catatan status, pelaku, waktu, dan pemisahan keterangan internal serta publik. |
| `ProposalSurvey.php` | Penugasan, jadwal, hasil, bukti, dan rekomendasi nominal per putaran. |
| `ProposalPreSurveyDecision.php` | Riwayat keputusan tiap pejabat dan identitas Admin yang mencatat. |
| `ProposalApproval.php` | Keputusan nominal final dan data Surat Persetujuan. |
| `TransferOrder.php` | Data SPB, nominal, dan relasi ke riwayat upaya transfer. |
| `KoperasiArchive.php` | Waktu pengarsipan dan referensi GDrive Koperasi bila tersedia. |
| `InternalWorkflowStep.php` | Definisi tahap internal beserta urutan dan status aktif. |
| `InternalProposalStep.php` | Progres tahap internal pada tiap proposal. |
| `TransferRecord.php` | Upaya transfer, nilai aktual, referensi, bukti, dan status konfirmasi. |

#### `app/Http/Controllers/`

Titik masuk permintaan web dan pemilihan tampilan.

| File atau subfolder | Fungsi |
| --- | --- |
| `PublicTrackingController.php` | Menampilkan halaman publik dan mencari status melalui POST pelacakan dengan data yang boleh tampil. |
| `SessionController.php` | Menampilkan form login, memulai sesi akun internal, dan mengakhiri sesi. |
| `InternalDocumentController.php` | Melayani unduhan bukti dan surat dari penyimpanan privat setelah pemeriksaan izin. |
| `ReportController.php` | Menyajikan rekap jumlah proposal, nominal disetujui, dan transfer terkonfirmasi untuk Admin dan Atasan. |

#### `app/Http/Controllers/Admin/`

Penangan rute operasional Admin. Perubahan tahap didelegasikan ke layanan.

| File atau subfolder | Fungsi |
| --- | --- |
| `DashboardController.php` | Menampilkan antrean, kategori tertahan, dan ringkasan progres. |
| `ProposalController.php` | Daftar, detail, pencatatan hardfile, dan pembaruan data administratif. |
| `RequirementController.php` | Menyimpan hasil pemeriksaan awal dan verifikasi SPB, serta menyiapkan data draf WhatsApp untuk detail. |
| `DecisionController.php` | Meneruskan pencatatan keputusan masing-masing Officer dan Manager. |
| `SurveyController.php` | Membuat penugasan survei dan menerima pembaruan hasil sesuai izin, termasuk dari petugas yang ditugaskan. |
| `ApprovalController.php` | Mencatat keputusan setelah survei dan data Surat Persetujuan. Jika keputusan akhir ditolak, teruskan ke transisi penolakan. |
| `SpbController.php` | Mencatat SPB dan membuka tampilan cetak jika formatnya disepakati. |
| `KoperasiArchiveController.php` | Mencatat konfirmasi pengarsipan Koperasi. |
| `TransferController.php` | Mencatat upaya transfer dan konfirmasi realisasi. |
| `InternalStepController.php` | Memperbarui progres tahap Program TJSL atau PROPER. |

#### `app/Http/Controllers/Atasan/`

Penangan halaman pemantauan Atasan.

| File atau subfolder | Fungsi |
| --- | --- |
| `MonitoringController.php` | Menyajikan dashboard, daftar terfilter, detail, dan riwayat proposal sejak diterima. |

#### `app/Http/Requests/`

Validasi data masuk dan delegasi pemeriksaan hak akses ke Policy.

| File atau subfolder | Fungsi |
| --- | --- |
| `LoginRequest.php` | Memvalidasi kredensial login internal. |
| `TrackProposalRequest.php` | Memvalidasi format kode pelacakan yang dikirim melalui POST. |
| `StoreProposalRequest.php` | Memvalidasi data penerimaan hardfile, jalur, kontak, dan program jika diketahui. |
| `UpdateProposalRequest.php` | Memvalidasi perubahan administratif seperti judul, kontak, dan referensi arsip. |
| `UpdateInitialRequirementsRequest.php` | Memvalidasi status tiap syarat awal dan catatan kekurangannya. |
| `RecordDecisionRequest.php` | Memvalidasi tahap, identitas pengambil keputusan, hasil, serta tanggal keputusan. |
| `AssignSurveyRequest.php` | Memvalidasi petugas atau nama petugas eksternal serta jadwal survei. |
| `UpdateSurveyRequest.php` | Memvalidasi tanggal pelaksanaan, hasil, rekomendasi, nominal rekomendasi, dan bukti. |
| `RecordApprovalRequest.php` | Memvalidasi hasil akhir pascasurvei, pejabat dan referensi keputusan, nominal final, serta data surat sesuai hasil. |
| `UpdateSpbRequirementsRequest.php` | Memvalidasi hasil verifikasi tiap syarat SPB milik proposal. |
| `StoreSpbRequest.php` | Memvalidasi nomor, tanggal, dan dokumen SPB. Nominal diambil dari persetujuan final. |
| `RecordArchiveRequest.php` | Memvalidasi tanggal konfirmasi dan referensi arsip bila tersedia. |
| `RecordTransferRequest.php` | Memvalidasi status, tanggal, nominal aktual, referensi, dan bukti sesuai hasil transfer. |
| `UpdateInternalStepRequest.php` | Memvalidasi progres tahap internal beserta referensi dan tanggal penyelesaian. |
| `ProposalFilterRequest.php` | Memvalidasi filter jalur, tahap, periode, dan petugas. |

#### `app/Policies/`

Otorisasi aksi dan akses objek pada server.

| File atau subfolder | Fungsi |
| --- | --- |
| `ProposalPolicy.php` | Admin mengelola proposal. Atasan memiliki akses baca. Izin unduhan mengikuti proposal yang terkait. |
| `SurveyPolicy.php` | Admin mengelola survei. Petugas berizin hanya melihat dan memperbarui penugasan miliknya. |

#### `app/Providers/`

Registrasi layanan yang digunakan aplikasi.

| File atau subfolder | Fungsi |
| --- | --- |
| `AppServiceProvider.php` | Mendaftarkan pembatas frekuensi pelacakan publik dan login. |

#### `app/Services/`

Aturan proses dan pengambilan data yang dipakai lintas halaman.

| File atau subfolder | Fungsi |
| --- | --- |
| `ProposalWorkflowService.php` | Memeriksa aturan transisi, mencatat status dan riwayat secara atomik, serta menyelaraskan kemajuan per tahap. Menangani penerimaan, pemeriksaan, survei, persetujuan akhir, SPB, arsip, dan transfer. |
| `PreSurveyDecisionService.php` | Mencatat keputusan pejabat. Kedua Officer harus setuju sebelum tahap Manager. Setelah persetujuan Manager dicatat, layanan membuka survei dan menerbitkan kode Non Program dalam transaksi workflow yang sama. |
| `TrackingService.php` | Menerbitkan satu kode unik per proposal Non Program dan menyusun respons publik hanya dari status, waktu, dan riwayat yang diizinkan. |
| `CompletenessService.php` | Menghitung kategori lengkap dari checklist yang berlaku serta progres syarat SPB secara terpisah. Mengembalikan jumlah lengkap, total berlaku, dan persentase. |
| `WhatsAppDraftService.php` | Menormalkan nomor Indonesia dan menyusun tautan `wa.me` berisi nomor agenda, daftar kekurangan tersimpan, dan petunjuk penyerahan fisik. |
| `InternalWorkflowService.php` | Mengambil definisi tahap yang berlaku untuk Program TJSL atau PROPER dan mencatat pembaruan progres beserta riwayatnya. |
| `ProposalReportService.php` | Menyediakan daftar monitoring, filter, dan agregasi proposal. Realisasi berasal dari upaya transfer terkonfirmasi. |

#### `bootstrap/`

Inisialisasi dan cache framework.

| File atau subfolder | Fungsi |
| --- | --- |
| `app.php` | Mendaftarkan rute web serta konfigurasi middleware dan penanganan kesalahan aplikasi. |
| `cache/` | Cache hasil inisialisasi Laravel. |

#### `config/`

Konfigurasi framework dan pengaturan operasional.

| File atau subfolder | Fungsi |
| --- | --- |
| `app.php` | Identitas, zona waktu aplikasi, dan locale. |
| `auth.php` | Autentikasi akun internal berbasis sesi. |
| `database.php` | Koneksi MySQL dari variabel lingkungan. |
| `filesystems.php` | Definisi disk privat untuk bukti, surat, dan berkas pendukung internal. |
| `session.php` | Pengaturan penyimpanan dan cookie sesi internal. |
| `tjsl.php` | Pengaturan operasional seperti pemberlakuan GDrive, syarat awal, definisi syarat SPB, dan petunjuk penyerahan berkas. |

#### `database/migrations/`

Skema MySQL. Nama berikut ditampilkan tanpa awalan timestamp Laravel dan diurutkan sesuai dependensi.

| File atau subfolder | Fungsi |
| --- | --- |
| `create_users_table.php` | Akun dan peran internal beserta kolom jabatan dan izin survei. |
| `create_kategori_program_table.php` | Master kategori program. |
| `create_program_tjsl_table.php` | Master program dengan relasi kategori. |
| `create_proposals_table.php` | Data agenda dengan nomor unik, relasi pengguna/program, indeks pencarian, serta nilai rupiah DECIMAL(18,2). |
| `create_proposal_initial_requirements_table.php` | Checklist syarat awal dan metadata pemeriksaan. |
| `create_proposal_spb_requirements_table.php` | Checklist syarat SPB dan metadata verifikasi. |
| `create_proposal_tracking_codes_table.php` | Kode publik unik dan batas satu kode per proposal. |
| `create_proposal_status_histories_table.php` | Riwayat transisi dan keterangan yang dapat ditampilkan ke pengaju. |
| `create_proposal_surveys_table.php` | Catatan penugasan dan hasil per putaran survei. |
| `create_proposal_pre_survey_decisions_table.php` | Riwayat keputusan Officer 1, Officer 2, dan Manager. |
| `create_proposal_approvals_table.php` | Keputusan nominal final dan arsip Surat Persetujuan. |
| `create_transfer_orders_table.php` | Nomor SPB unik dan batas satu SPB per proposal. |
| `create_koperasi_archives_table.php` | Konfirmasi arsip dengan batas satu catatan per proposal. |
| `create_internal_workflow_steps_table.php` | Definisi tahap, urutan, status aktif, dan identitas jenis workflow internal. |
| `create_internal_proposal_steps_table.php` | Progres dengan pasangan proposal dan definisi tahap yang unik. |
| `create_transfer_records_table.php` | Riwayat upaya transfer dan jaminan maksimal satu konfirmasi per SPB untuk model transfer tunggal. |

#### `database/seeders/`

Data awal yang dikendalikan per lingkungan.

| File atau subfolder | Fungsi |
| --- | --- |
| `DatabaseSeeder.php` | Menjalankan seeder master dan definisi tahap internal yang telah disetujui. |
| `ProgramMasterSeeder.php` | Mengisi kategori dan program berdasarkan daftar yang telah disahkan. |
| `InternalWorkflowStepSeeder.php` | Mengisi tahapan Program TJSL dan PROPER sesuai daftar operasional yang telah disahkan. |

#### `routes/`

Pemetaan URL, metode HTTP, middleware, dan controller.

| File atau subfolder | Fungsi |
| --- | --- |
| `web.php` | Mendaftarkan rute publik, login/logout, grup Admin, akses survei per penugasan, Atasan, laporan, dan unduhan internal. |

#### `resources/views/layouts/`

Kerangka tampilan Blade.

| File atau subfolder | Fungsi |
| --- | --- |
| `public.blade.php` | Kerangka halaman publik dan formulir pelacakan. |
| `internal.blade.php` | Kerangka halaman masuk dan area internal dengan navigasi sesuai akses. |

#### `resources/views/public/`

Halaman pelacakan masyarakat.

| File atau subfolder | Fungsi |
| --- | --- |
| `tracking.blade.php` | Form kode dengan CSRF, hasil pencarian, tanggal pembaruan, riwayat publik, dan pesan umum bila pencarian gagal. |

#### `resources/views/auth/`

Halaman autentikasi internal.

| File atau subfolder | Fungsi |
| --- | --- |
| `login.blade.php` | Form login Admin, Atasan, dan petugas berizin. |

#### `resources/views/admin/`

Halaman operasi Admin.

| File atau subfolder | Fungsi |
| --- | --- |
| `dashboard.blade.php` | Antrean, ringkasan proses, dan daftar proposal tertahan. |

#### `resources/views/admin/proposals/`

Daftar, detail, dan formulir per tahap.

| File atau subfolder | Fungsi |
| --- | --- |
| `index.blade.php` | Daftar proposal dengan filter dan persentase kelengkapan. |
| `create.blade.php` | Form pencatatan hardfile dan nomor WhatsApp. |
| `show.blade.php` | Detail proposal, formulir administratif, ringkasan tahapan, dan riwayat. |
| `initial-requirements.blade.php` | Bagian detail untuk pemeriksaan awal dan tombol Buka WhatsApp jika perlu perbaikan. |
| `decisions.blade.php` | Bagian detail untuk mencatat keputusan tiap Officer dan Manager sesuai tahap aktif. |
| `survey-assignment.blade.php` | Bagian detail untuk penugasan survei dan penjadwalan survei ulang. |
| `approval.blade.php` | Bagian detail untuk keputusan akhir, nominal final, dan Surat Persetujuan. |
| `spb.blade.php` | Bagian detail untuk checklist dan progres berkas SPB, draf WhatsApp, dan pencatatan SPB. |
| `koperasi-archive.blade.php` | Bagian detail untuk konfirmasi arsip jika tahap berlaku. |
| `transfer.blade.php` | Bagian detail untuk pencatatan dan riwayat upaya transfer. |
| `internal-steps.blade.php` | Bagian detail untuk checklist jalur internal yang berlaku. |

#### `resources/views/admin/spb/`

Tampilan dokumen pembayaran.

| File atau subfolder | Fungsi |
| --- | --- |
| `print.blade.php` | Tampilan cetak SPB sesuai format resmi setelah disepakati. |

#### `resources/views/surveys/`

Halaman kerja petugas survei.

| File atau subfolder | Fungsi |
| --- | --- |
| `edit.blade.php` | Form pembaruan survei yang ditugaskan dan unggah bukti sesuai izin. |

#### `resources/views/atasan/`

Halaman pemantauan baca-saja.

| File atau subfolder | Fungsi |
| --- | --- |
| `dashboard.blade.php` | Ringkasan jalur Non Program serta Program TJSL/PROPER dan tahap tertahan. |
| `index.blade.php` | Tabel monitoring sesuai FR-09 dan filter periode, jalur, tahap, serta petugas. |
| `show.blade.php` | Detail tahap, kelengkapan, dokumen berizin, dan riwayat. |

#### `resources/views/reports/`

Halaman laporan internal.

| File atau subfolder | Fungsi |
| --- | --- |
| `index.blade.php` | Rekap jumlah proposal, nilai disetujui, dan nilai transfer terkonfirmasi. |

#### `resources/views/components/`

Komponen tampilan bersama yang menerima data dari halaman.

| File atau subfolder | Fungsi |
| --- | --- |
| `status-badge.blade.php` | Label status proposal atau tahap. |
| `checklist-progress.blade.php` | Indikator jumlah lengkap, total berlaku, dan persentase, termasuk kondisi daftar belum dikonfigurasi. |
| `status-history.blade.php` | Daftar riwayat sesuai data yang telah disaring controller. |
| `form-errors.blade.php` | Pesan validasi per input dan ringkasan kesalahan. |

#### `resources/css/`

Sumber gaya tampilan.

| File atau subfolder | Fungsi |
| --- | --- |
| `app.css` | Gaya form, dashboard, tabel responsif, dan tampilan cetak. |

#### `resources/js/`

Interaksi tambahan halaman Blade.

| File atau subfolder | Fungsi |
| --- | --- |
| `app.js` | Interaksi sisi klien seperti konfirmasi aksi dan label berkas yang dipilih. |

#### `public/`

Direktori web yang dapat diakses browser.

| File atau subfolder | Fungsi |
| --- | --- |
| `index.php` | Titik masuk Laravel dari web server. |
| `build/` | Aset CSS dan JavaScript hasil kompilasi Vite. |

#### `storage/app/private/`

Berkas internal yang disajikan melalui rute unduhan berizin.

| File atau subfolder | Fungsi |
| --- | --- |
| `surveys/` | Bukti survei per proposal dan putaran. |
| `approvals/` | Dokumen Surat Persetujuan. |
| `spb/` | Dokumen Surat Perintah Bayar. |
| `transfers/` | Bukti dan lampiran konfirmasi transfer. |

#### `storage/framework/`

Data runtime yang dikelola Laravel.

| File atau subfolder | Fungsi |
| --- | --- |
| `cache/` | Cache aplikasi. |
| `sessions/` | Sesi ketika driver file dipakai. |
| `views/` | Blade yang telah dikompilasi. |

#### `storage/logs/`

Log aplikasi untuk penelusuran masalah.

| File atau subfolder | Fungsi |
| --- | --- |
| `laravel.log` | Log runtime aplikasi ketika kanal file dipakai. |

#### `tests/Feature/`

Verifikasi alur dan hak akses melalui rute aplikasi.

| File atau subfolder | Fungsi |
| --- | --- |
| `ProposalIntakeTest.php` | Penerimaan hardfile, pemeriksaan ulang, dan draf WhatsApp. |
| `PreSurveyDecisionTest.php` | Persetujuan kedua Officer, keputusan Manager, penerbitan kode tunggal, dan prasyarat penugasan. |
| `PublicTrackingTest.php` | Kode valid, kode tidak valid, dan batas data yang tampil. |
| `SurveyAccessTest.php` | Akses penugasan sendiri, batas akses petugas lain, dan survei ulang. |
| `PaymentWorkflowTest.php` | Kelengkapan SPB, nominal final, syarat arsip, transfer gagal, dan konfirmasi tunggal. |
| `MonitoringTest.php` | Filter Atasan, batas akses, checklist internal, serta realisasi dari transfer terkonfirmasi. |

#### `tests/Unit/`

Verifikasi aturan hitung secara terisolasi.

| File atau subfolder | Fungsi |
| --- | --- |
| `CompletenessServiceTest.php` | Persentase 3 dari 4, 3 dari 5, progres SPB terpisah, dan kondisi checklist belum tersedia. |

#### Akar proyek

Berkas konfigurasi dan perintah di akar proyek.

| File atau subfolder | Fungsi |
| --- | --- |
| `.env.example` | Contoh variabel lingkungan tanpa kredensial, termasuk konfigurasi MySQL. |
| `.gitignore` | Mengecualikan rahasia, dependensi, cache, dan data runtime dari repositori. |

#### `artisan/`

Perintah Laravel untuk migrasi, seeding, dan pengujian.

| File atau subfolder | Fungsi |
| --- | --- |
| `composer.json` | Dependensi PHP dan autoload aplikasi. |
| `composer.lock` | Versi pasti dependensi PHP. |
| `package.json` | Dependensi dan skrip build aset. |
| `package-lock.json` | Versi pasti dependensi build. |
| `phpunit.xml` | Konfigurasi lingkungan dan rangkaian pengujian. |
| `vite.config.js` | Konfigurasi kompilasi aset CSS dan JavaScript. |
| `README.md` | Panduan setup lokal, migrasi, konfigurasi, dan menjalankan pengujian. |

### 4.3 Alur data dan hubungan antarfile

```mermaid
flowchart TD
    Route["Rute web"] --> Controller["Controller"]
    Controller --> Guard["Validasi dan Policy"]
    Guard --> Service["Layanan aplikasi"]
    Service --> Model["Eloquent dan MySQL"]
    Service --> View["Tampilan Blade"]
```

1. **Penerimaan dan pemeriksaan awal.** `ProposalController` mencatat hardfile dan nomor agenda. `RequirementController` menyimpan hasil pemeriksaan per syarat. Jika status Perlu Perbaikan, `WhatsAppDraftService` membentuk draf dari daftar kekurangan tersimpan. Admin mengirim pesan dari WhatsApp dan memulai pemeriksaan ulang setelah berkas fisik diterima.
2. **Keputusan dan pelacakan.** `DecisionController` menyerahkan keputusan ke `PreSurveyDecisionService`. Keputusan Manager baru dapat dicatat setelah kedua Officer setuju. Saat Admin mencatat persetujuan Manager, survei terbuka dan `TrackingService` menerbitkan kode tunggal untuk Non Program. `PublicTrackingController` menerima kode melalui POST dan hanya memberikan status, waktu pembaruan, serta riwayat publik.
3. **Survei dan nominal.** `SurveyController` mencatat penugasan dan hasil per putaran. `SurveyPolicy` membatasi akses petugas ke survei miliknya. `ApprovalController` mencatat hasil akhir dan, jika disetujui, nominal final serta Surat Persetujuan. Rekomendasi survei tersimpan di catatan survei.
4. **SPB hingga transfer.** `RequirementController` menyimpan verifikasi SPB. `SpbController` meminta layanan workflow memeriksa Surat Persetujuan dan seluruh berkas wajib sebelum mencatat SPB. `KoperasiArchiveController` mencatat konfirmasi arsip jika diwajibkan. `TransferController` mencatat upaya transfer setelah prasyarat terpenuhi dan rekap bertambah ketika transfer terkonfirmasi.
5. **Monitoring internal.** `InternalStepController` memperbarui progres sesuai definisi Program TJSL atau PROPER. `CompletenessService` memberi persentase yang sama untuk dashboard dan detail berdasarkan kategori yang berlaku. `MonitoringController` menampilkan data kepada Atasan sejak penerimaan. `ReportController` menggunakan agregasi layanan laporan.

### 4.4 Ketentuan implementasi

- Controller meneruskan input tervalidasi dan data yang boleh tampil. Blade menggunakan data dari controller untuk merender formulir, checklist, riwayat, dan dashboard.
- Simpan catatan tahap, perubahan status, dan riwayat dalam satu transaksi. Kunci baris proposal saat memeriksa serta mencatat transisi yang dapat dipanggil bersamaan. Terapkan batas unik pada kode pelacakan, SPB, dan konfirmasi transfer sesuai skema.
- Gunakan batasan akses untuk rute dan pemeriksaan Policy pada data yang diminta. Rute pembaruan survei yang sudah tercantum di bagian 4 dapat dipakai petugas berizin setelah pemeriksaan penugasan. Halaman form survei dan unduhan dokumen adalah rute internal pendukung. Otorisasi unduhan terhadap proposal atau penugasan terkait sebelum membaca file dari disk privat.
- Definisi tahap internal memerlukan penanda jenis workflow agar Program TJSL dan PROPER dapat memiliki checklist masing-masing. Saat membuat migrasi, selaraskan penanda ini dengan jenis proposal internal pada skema bagian 3.
- Daftar syarat awal, nama syarat keempat SPB, kewajiban arsip GDrive Koperasi, format cetak SPB, pejabat penetap nominal final, dan daftar tahap internal mengikuti konfirmasi operasional di PRD.

## 5. Alur pengguna pada web Laravel

1. **Masyarakat** menyerahkan hardfile kepada Admin dan memberikan nomor WhatsApp aktif. Jika menerima permintaan kelengkapan, pengaju menyerahkan berkas yang diminta kepada petugas dengan menyebutkan nomor agenda.
2. **Admin** mencatat hardfile dan memeriksa kelengkapannya. Jika ada berkas awal yang kurang, Admin mengirim daftar kekurangannya lewat WhatsApp dan memeriksa ulang setelah berkas fisik diterima. Officer 1 dan Officer 2 menilai proposal. Setelah keduanya setuju, Manager memeriksa proposal. Admin mencatat keputusan Manager, lalu menyampaikan kode pelacakan kepada pengaju Non Program jika disetujui.
3. **Petugas survei** menerima penugasan setelah Admin mencatat persetujuan Manager. Petugas memeriksa kebutuhan di lokasi dan mencatat rekomendasi nominal bantuan.
4. **Admin** mencatat nominal final sesuai keputusan setelah survei. Untuk proposal yang lolos, Admin mencatat Surat Persetujuan, memeriksa checklist berkas SPB, lalu mencatat SPB setelah semua syarat lengkap, serta konfirmasi pengarsipan bila diwajibkan.
5. **Admin** mencatat konfirmasi transfer sebagai tahap terakhir Non Program.
6. **Masyarakat** memasukkan kode di halaman pelacakan Non Program tanpa akun untuk melihat status, waktu pembaruan, dan keterangan publik sejak persetujuan awal. **Atasan** memantau proposal sejak pertama kali diterima, termasuk yang belum lolos pemeriksaan.

## 6. Rencana implementasi dan migrasi

1. Bangun autentikasi internal, master program, pencatatan proposal hardfile, pemeriksaan berkas awal, draf WhatsApp, dan riwayat status.
2. Implementasikan pencatatan keputusan kedua Officer dan Manager, pembukaan penugasan survei, kode unik, serta halaman pelacakan.
3. Implementasikan penugasan survei, pencatatan hasil, dan persetujuan setelah survei.
4. Implementasikan Surat Persetujuan, SPB, GDrive Koperasi, dan Transfer, serta daftar tahap jalur internal.
5. Bangun dashboard Atasan, laporan, dan pengujian alur lengkap.
6. Bila data C# akan dibawa, impor master kategori dan program terlebih dahulu. Tinjau manual padanan penerima, distribusi, dan status historis sebelum menjadikannya proposal. Terbitkan kode hanya jika dasar persetujuan awal tersedia.

## 7. Kriteria penerimaan

| ID    | Skenario                                                                                                                                           | Hasil yang diharapkan                                                                                                                                                                        |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AC-01 | Admin menerima hardfile dan mencatatnya.                                                                                                           | Proposal muncul di dashboard internal dengan nomor agenda. Kode belum tersedia.                                                                                                              |
| AC-02 | Baru satu Officer menyetujui, lalu kedua Officer menyetujui, kemudian Admin mencatat persetujuan Manager.                                          | Manager baru dapat memeriksa setelah kedua Officer setuju. Survei dan satu kode Non Program baru tersedia setelah keputusan Manager dicatat.                                                 |
| AC-03 | Masyarakat memakai kode valid atau tidak valid.                                                                                                    | Kode valid menampilkan status dan riwayat publik. Kode tidak valid mendapat pesan umum.                                                                                                      |
| AC-04 | Petugas mencatat survei lalu hasilnya memerlukan survei ulang.                                                                                     | Putaran baru dapat dijadwalkan dan hasil lama tetap tersedia secara internal.                                                                                                                |
| AC-05 | Admin mencoba mencatat transfer sebelum SPB atau sebelum konfirmasi GDrive ketika tahap arsip diwajibkan.                                          | Sistem menahan pencatatan sampai prasyarat terpenuhi. Jika tahap arsip tidak diwajibkan, pencatatan dapat dilakukan setelah SPB.                                                             |
| AC-06 | Surat terbit, transfer gagal, lalu transfer dikonfirmasi.                                                                                          | Riwayat menunjukkan ketiga peristiwa. Realisasi bertambah sekali ketika transfer dikonfirmasi.                                                                                               |
| AC-07 | Admin mencatat progres proposal Program TJSL/PROPER.                                                                                               | Proposal mengikuti checklist internal dan hanya terlihat oleh pengguna internal.                                                                                                             |
| AC-08 | Atasan membuka proposal baru, memfilter tahap, dan mencoba mengubah status.                                                                        | Proposal sudah terlihat sejak diterima. Filter dan detail bekerja, dan perubahan ditolak oleh server.                                                                                        |
| AC-10 | Hasil survei mencatat rekomendasi nominal Rp8 juta, kemudian keputusan final menetapkan Rp7 juta.                                                  | Sistem menyimpan keduanya. Surat Persetujuan dan SPB memakai Rp7 juta.                                                                                                                       |
| AC-09 | Petugas membuka survei milik sendiri dan survei petugas lain.                                                                                      | Hanya survei yang ditugaskan dapat diakses dan diperbarui sesuai izin.                                                                                                                       |
| AC-11 | Tiga kategori Non Program lengkap dan Transfer belum terkonfirmasi. Uji dengan dan tanpa kewajiban GDrive Koperasi, dengan arsip belum tercatat.   | Dashboard dan detail menampilkan 60% (3 dari 5 kategori) saat arsip diwajibkan dan 75% (3 dari 4 kategori) saat arsip tidak diwajibkan. Progres diperbarui saat kategori berikutnya lengkap. |
| AC-12 | Tiga dari empat syarat SPB lengkap. Admin mencoba mencatat SPB, lalu melengkapi dan memverifikasi syarat keempat.                                  | Detail SPB menampilkan 75% dan server menahan pencatatan. Setelah seluruh syarat terverifikasi, detail menampilkan 100% dan Admin dapat mencatat SPB jika Surat Persetujuan sudah tercatat.  |
| AC-13 | Admin menyimpan dua berkas awal yang kurang untuk proposal dengan nomor WhatsApp valid. Admin membuka draf, lalu pengaju menyerahkan berkas fisik. | WhatsApp terbuka dengan nomor pengaju, nomor agenda, dan dua nama berkas. Status tetap Perlu Perbaikan sampai Admin memulai pemeriksaan ulang.                                               |

Rujukan revisi adalah foto sketsa pengecekan dan dua foto tabel Monitoring Non Program. Istilah SPB dan GDrive Koperasi dipertahankan sesuai tabel. Nama syarat keempat SPB, keputusan apakah GDrive Koperasi tetap menjadi prasyarat, format dokumen, pejabat yang menetapkan nominal final setelah survei, aturan kajian/pengelompokan, dan rincian jalur internal masih perlu dikonfirmasi.
