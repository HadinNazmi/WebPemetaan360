-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Dec 16, 2026 at 03:19 AM
-- Server version: 8.0.30
-- PHP Version: 8.2.23

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `web_pemetaan_360`
--

-- --------------------------------------------------------

--
-- Table structure for table `artikel_csr`
--

CREATE TABLE `artikel_csr` (
  `id` bigint UNSIGNED NOT NULL,
  `judul_artikel` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `kategori_tag` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'SIARAN PERS',
  `gambar_cover` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `url_media` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `sumber_media` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `tanggal_publikasi` date NOT NULL,
  `is_featured` tinyint(1) NOT NULL DEFAULT '0',
  `urutan` int NOT NULL DEFAULT '0',
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `artikel_csr`
--

INSERT INTO `artikel_csr` (`id`, `judul_artikel`, `kategori_tag`, `gambar_cover`, `url_media`, `sumber_media`, `tanggal_publikasi`, `is_featured`, `urutan`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'CSR Luncurkan Web Pemetaan 360 untuk Perkuat Transparansi Program Pemberdayaan', 'SIARAN PERS', '/assets/images/artikel/pemetaan-360-launch.jpg', 'https://pertamina.com/id/news-room/csr-pemetaan-360', 'Pertamina News', '2026-11-01', 1, 1, 1, '2026-12-06 18:47:23', '2026-12-06 18:47:23'),
(2, 'Digitalisasi Bank Sampah Jelantah SiMinah Raih Pengakuan Inovasi Sosial Berkelanjutan', 'LIPUTAN MEDIA', '/assets/images/artikel/siminah-award.jpg', 'https://mediaindonesia.com/ekonomi/siminah-csr-award', 'Media Indonesia', '2026-10-25', 0, 2, 1, '2026-12-06 18:47:23', '2026-12-06 18:47:23'),
(3, 'Kelompok Tani Binaan Mundam Berdikari Ekspor Produk Olahan Lele ke Pasar Regional', 'LIPUTAN MEDIA', '/assets/images/artikel/mundam-sukses.jpg', 'https://riaupos.jawapos.com/dumai/mundam-berdikari-sukses', 'Riau Pos', '2026-10-18', 0, 3, 1, '2026-12-06 18:47:23', '2026-12-06 18:47:23');

-- --------------------------------------------------------

--
-- Table structure for table `bantuan_csr`
--

CREATE TABLE `bantuan_csr` (
  `id` bigint UNSIGNED NOT NULL,
  `judul_bantuan` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL,
  `penjelasan_bantuan` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `gambar_cover` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `urutan` int NOT NULL DEFAULT '0',
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `bantuan_csr`
--

INSERT INTO `bantuan_csr` (`id`, `judul_bantuan`, `penjelasan_bantuan`, `gambar_cover`, `urutan`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'Bantuan Sarana Air Bersih & Sanitasi Lingkungan', 'Pembangunan instalasi filtrasi air bersih dan fasilitas sanitasi terpadu untuk warga masyarakat di sekitar area operasi.', '/assets/images/bantuan/air-bersih.jpg', 1, 1, '2026-12-06 18:47:23', '2026-12-06 18:47:23'),
(2, 'Beasiswa Pendidikan & Perlengkapan Belajar Siswa', 'Penyaluran beasiswa pendidikan dan perlengkapan sekolah bagi siswa berprestasi dari keluarga prasejahtera tingkat SD hingga SLTA.', '/assets/images/bantuan/pendidikan.jpg', 2, 1, '2026-12-06 18:47:23', '2026-12-06 18:47:23'),
(3, 'Pemberian Paket Makanan Tambahan & Alat Posyandu', 'Pemberian nutrisi bergizi bagi balita dan penguatan sarana timbang serta tensimeter bagi posyandu binaan dalam pencegahan stunting.', '/assets/images/bantuan/kesehatan.jpg', 3, 1, '2026-12-06 18:47:23', '2026-12-06 18:47:23');

-- --------------------------------------------------------

--
-- Table structure for table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` mediumtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` bigint NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `owner` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` bigint NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint UNSIGNED NOT NULL,
  `uuid` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `connection` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `queue` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `exception` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `hero_panorama_360`
--

CREATE TABLE `hero_panorama_360` (
  `id` bigint UNSIGNED NOT NULL,
  `judul` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Aerial View Kilang Pertamina 360',
  `foto_panorama` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `default_pitch` double NOT NULL DEFAULT '0',
  `default_yaw` double NOT NULL DEFAULT '0',
  `default_hfov` double NOT NULL DEFAULT '100',
  `auto_rotate_speed` double NOT NULL DEFAULT '-1.5',
  `pins` json DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `hero_panorama_360`
--

INSERT INTO `hero_panorama_360` (`id`, `judul`, `foto_panorama`, `default_pitch`, `default_yaw`, `default_hfov`, `auto_rotate_speed`, `pins`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'Aerial View Kilang Pertamina Dumai 360°', 'https://pannellum.org/images/alma.jpg', -8, 25, 100, -1, '[{\"id\": \"pin-mundam\", \"yaw\": 35, \"label\": \"Kawasan Binaan Mundam Jaya\", \"pitch\": -12, \"wilayah_id\": 1}]', 1, '2026-12-06 18:47:47', '2026-12-06 18:47:47');

-- --------------------------------------------------------

--
-- Table structure for table `hotspot_360`
--

CREATE TABLE `hotspot_360` (
  `id` bigint UNSIGNED NOT NULL,
  `scene_id` bigint UNSIGNED NOT NULL,
  `tipe` enum('direct','popup_only','popup_then_move') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'direct',
  `pitch` double NOT NULL,
  `yaw` double NOT NULL,
  `target_scene_id` bigint UNSIGNED DEFAULT NULL,
  `target_pitch` double DEFAULT NULL,
  `target_yaw` double DEFAULT NULL,
  `program_id` bigint UNSIGNED DEFAULT NULL,
  `judul_hotspot` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `deskripsi_hotspot` text COLLATE utf8mb4_unicode_ci,
  `gambar_popup` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `teks_tombol` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ikon_hotspot` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'arrow',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `hotspot_360`
--

INSERT INTO `hotspot_360` (`id`, `scene_id`, `tipe`, `pitch`, `yaw`, `target_scene_id`, `target_pitch`, `target_yaw`, `program_id`, `judul_hotspot`, `deskripsi_hotspot`, `gambar_popup`, `teks_tombol`, `ikon_hotspot`, `created_at`, `updated_at`) VALUES
(1, 1, 'popup_then_move', -3.5, 20, 2, NULL, NULL, NULL, 'Sentra Produksi & Kebun Binaan', 'Pusat kegiatan pemberdayaan masyarakat dan budidaya tanaman ramah lingkungan binaan Pertamina.', NULL, 'Masuk ke Sentra Produksi ➔', 'arrow', '2026-12-06 18:47:47', '2026-12-06 18:47:47'),
(2, 2, 'direct', -5, 180, 1, NULL, NULL, NULL, 'Kembali ke Gerbang Utama', NULL, NULL, 'Kembali ke Gerbang', 'arrow', '2026-12-06 18:47:47', '2026-12-06 18:47:47'),
(3, 2, 'popup_only', 8, -35, NULL, NULL, NULL, 1, 'Profil Program Binaan', 'Program pemberdayaan sirkularitas ekonomi untuk peningkatan kesejahteraan masyarakat.', NULL, 'Buka Profil Program', 'program', '2026-12-06 18:47:47', '2026-12-06 18:47:47');

-- --------------------------------------------------------

--
-- Table structure for table `internal_pics`
--

CREATE TABLE `internal_pics` (
  `id` bigint UNSIGNED NOT NULL,
  `nama` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `jabatan` varchar(150) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `aktif` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `internal_pics`
--

INSERT INTO `internal_pics` (`id`, `nama`, `jabatan`, `aktif`, `created_at`, `updated_at`) VALUES
(1, 'Audina', NULL, 0, '2026-12-07 00:19:03', '2026-12-07 00:25:38'),
(3, 'Dzaky', 'Cuti', 0, '2026-12-07 00:19:03', '2026-12-14 20:17:11'),
(4, 'Farid', NULL, 1, '2026-12-07 00:19:03', '2026-12-07 00:19:03'),
(5, 'Gatra', 'Officer', 1, '2026-12-07 00:19:04', '2026-12-07 00:25:21'),
(6, 'Imran', NULL, 1, '2026-12-07 00:19:04', '2026-12-07 00:19:04'),
(7, 'Iwed', NULL, 1, '2026-12-07 00:19:04', '2026-12-07 00:19:04'),
(8, 'Julian', NULL, 1, '2026-12-07 00:19:04', '2026-12-07 00:19:04'),
(9, 'Khairi', NULL, 1, '2026-12-07 00:19:04', '2026-12-07 00:19:04'),
(10, 'Naufal', NULL, 1, '2026-12-07 00:19:04', '2026-12-07 00:19:04'),
(11, 'Seto', NULL, 1, '2026-12-07 00:19:04', '2026-12-07 00:19:04'),
(12, 'Zaki', NULL, 1, '2026-12-07 00:19:04', '2026-12-07 00:19:04');

-- --------------------------------------------------------

--
-- Table structure for table `internal_programs`
--

CREATE TABLE `internal_programs` (
  `id` bigint UNSIGNED NOT NULL,
  `jenis` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'TJSL',
  `kelompok` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tahun` smallint UNSIGNED NOT NULL DEFAULT '2026',
  `nama_program` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pic` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `nilai_anggaran` decimal(18,2) NOT NULL DEFAULT '0.00',
  `vendor` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `kegiatan` text COLLATE utf8mb4_unicode_ci,
  `tanggal_pencairan` date DEFAULT NULL,
  `link_dokumen` text COLLATE utf8mb4_unicode_ci,
  `urutan` int UNSIGNED NOT NULL DEFAULT '0',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `internal_programs`
--

INSERT INTO `internal_programs` (`id`, `jenis`, `kelompok`, `tahun`, `nama_program`, `pic`, `nilai_anggaran`, `vendor`, `kegiatan`, `tanggal_pencairan`, `link_dokumen`, `urutan`, `created_at`, `updated_at`) VALUES
(1, 'TJSL', 'TJSL Terprogram', 2026, 'Program Pesisir', 'Iwed, Dinda', '132350000.00', 'LAMR', 'Berbagi itu indah', '2026-09-16', 'https://www.simonplus.id/', 1, '2026-12-06 22:41:30', '2026-12-07 00:29:46'),
(2, 'TJSL', 'TJSL Terprogram', 2026, 'Program Pertanian Lahan Gambut', 'Iwed', '179000000.00', NULL, NULL, '2026-10-03', NULL, 2, '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(3, 'TJSL', 'TJSL Terprogram', 2026, 'Program Edu-Agrowisata Buah Mekar Sejati', 'Seto', '100000000.00', NULL, NULL, '2026-09-24', NULL, 3, '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(4, 'TJSL', 'TJSL Terprogram', 2026, 'Program LENTERA (Layanan Nutrisi Terpadu untuk Ibu dan Anak Sejahtera)', 'Dinda', '70500000.00', NULL, NULL, '2026-09-26', NULL, 4, '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(5, 'TJSL', 'TJSL Terprogram', 2026, 'Program SERAMBI (Sejahtera Ekonomi Rakyat melalui Makanan Bergizi Inovatif)', 'Dinda', '98300000.00', NULL, NULL, '2026-09-07', NULL, 5, '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(6, 'TJSL', 'TJSL Terprogram', 2026, 'Program Pertanian Tuah Jaya', 'Dzaky', '165000000.00', NULL, NULL, '2026-09-21', NULL, 6, '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(7, 'TJSL', 'TJSL Terprogram', 2026, 'Program SATRIA (Sains Talenta Riset Anak Bangsa)', 'Dzaky', '104100000.00', NULL, NULL, NULL, NULL, 7, '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(8, 'TJSL', 'TJSL Terprogram', 2026, 'Gerak Lestari Pesisir dan Rimba', 'Imran', '95000000.00', NULL, NULL, '2026-09-17', NULL, 8, '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(9, 'TJSL', 'TJSL Terprogram', 2026, 'Green Laundry', 'Julian', '97200000.00', NULL, NULL, '2026-09-09', NULL, 9, '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(10, 'TJSL', 'TJSL Terprogram', 2026, 'Program SEPAKAT (Sistem Ekonomi Persampahan Kreatif dan Terintegrasi)', 'Farid', '121500000.00', 'KOKO', 'BANTUAN BAJU', '2026-12-05', 'https://www.simonplus.id/', 10, '2026-12-06 22:41:30', '2026-12-07 00:06:56'),
(11, 'TJSL', 'TJSL Tidak Terprogram', 2026, 'Revitalisasi Sarana dan Prasarana Umum', 'Gatra, Imran', '300000000.00', 'Koperasi', 'Bantuan Prasarana', NULL, NULL, 1, '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(16, 'TJSL', 'TJSL Tidak Terprogram', 2026, 'Social Mapping', 'Iwed, Naufal', '200000000.00', 'YOSAE', NULL, '2026-12-14', 'https://docs.google.com/document/d/1_VH_KoXWVnjcg75F6WjEgwvNLc2mr47y/edit', 6, '2026-12-06 22:41:30', '2026-12-14 20:13:39'),
(17, 'TJSL', 'TJSL Tidak Terprogram', 2026, 'Tanggap Kebencanaan', 'Julian, Audina', '100000000.00', 'Koperasi', NULL, NULL, 'https://docs.google.com/document/d/1dfx4Glqbcg0CfwZ--3W2B8U3PL3acAGP/edit?rtpof=true', 7, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(18, 'TJSL', 'TJSL Tidak Terprogram', 2026, 'Community Development Officer', 'Gatra', '1450000000.00', 'PTC', NULL, NULL, NULL, 8, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(19, 'TJSL', 'TJSL Tidak Terprogram', 2026, 'Publikasi Nasional & Internasional', 'Gatra, Iwed', '44000000.00', 'YOSAE', NULL, NULL, 'https://drive.google.com/drive/u/0/folders/1WTwL4WG3akmSLeJwGoOIAxlyLXobwHis', 9, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(20, 'TJSL', 'TJSL Tidak Terprogram', 2026, 'Kajian Dampak Lingkungan', 'Gatra, Iwed, Khairi', '100000000.00', 'Lembaga Riset Ekologi/Koperasi', NULL, NULL, NULL, 10, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(21, 'TJSL', 'Support', 2026, 'Pengecatan Kanstin dan Perbaikan Taman', 'Gatra', '299800000.00', NULL, NULL, NULL, NULL, 1, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(22, 'TJSL', 'Support', 2026, 'Dumai HARMONI', 'Julian', '598725000.00', 'Koperasi', NULL, NULL, NULL, 2, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(23, 'TJSL', 'Support', 2026, 'Kebutuhan Dokumen Social Mapping 2026', NULL, '0.00', NULL, NULL, NULL, NULL, 3, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(24, 'TJSL', 'Support', 2026, 'Tanggap Kebencanaan 2026', NULL, '0.00', NULL, NULL, NULL, NULL, 4, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(25, 'TJSL', 'Support', 2026, 'Community Development Officer (5 Orang)', NULL, '0.00', NULL, NULL, NULL, NULL, 5, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(26, 'TJSL', 'Support', 2026, 'Publikasi Nasional dan Internasional', NULL, '0.00', NULL, NULL, NULL, NULL, 6, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(27, 'TJSL', 'Support', 2026, 'Kajian Dampak Lingkungan TJSL', NULL, '0.00', NULL, NULL, NULL, NULL, 7, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(28, 'TJSL', 'TJSL Terprogram', 2026, 'A', 'dinda', '6000001.00', 'A', 'A', '2026-12-08', 'https://youtu.be/shxauVVw-SI?si=T5NeIW5Ue98ITDeE', 11, '2026-12-06 23:49:47', '2026-12-07 00:09:21');

-- --------------------------------------------------------

--
-- Table structure for table `internal_program_steps`
--

CREATE TABLE `internal_program_steps` (
  `id` bigint UNSIGNED NOT NULL,
  `internal_program_id` bigint UNSIGNED NOT NULL,
  `workflow_step_id` bigint UNSIGNED NOT NULL,
  `status` enum('belum','kendala','selesai') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'belum',
  `nomor_referensi` varchar(150) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `link_dokumen` text COLLATE utf8mb4_unicode_ci,
  `catatan` text COLLATE utf8mb4_unicode_ci,
  `completed_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `internal_program_steps`
--

INSERT INTO `internal_program_steps` (`id`, `internal_program_id`, `workflow_step_id`, `status`, `nomor_referensi`, `link_dokumen`, `catatan`, `completed_at`, `created_at`, `updated_at`) VALUES
(1, 1, 1, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 23:43:14'),
(2, 1, 2, 'kendala', NULL, NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:55:18'),
(3, 1, 3, 'selesai', NULL, NULL, NULL, '2026-12-06 23:43:06', '2026-12-06 22:41:30', '2026-12-06 23:43:06'),
(4, 1, 4, 'kendala', NULL, 'https://www.simonplus.id/', 'KURANG PAS', NULL, '2026-12-06 22:41:30', '2026-12-07 00:29:10'),
(5, 1, 5, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 23:49:26'),
(6, 1, 6, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(7, 1, 7, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(8, 1, 8, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(9, 2, 1, 'selesai', NULL, NULL, 'Bagus', '2026-12-09 01:38:04', '2026-12-06 22:41:30', '2026-12-09 01:38:04'),
(10, 2, 2, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(11, 2, 3, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(12, 2, 4, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(13, 2, 5, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(14, 2, 6, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(15, 2, 7, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(16, 2, 8, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(17, 3, 1, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(18, 3, 2, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(19, 3, 3, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(20, 3, 4, 'kendala', NULL, NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 23:04:19'),
(21, 3, 5, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(22, 3, 6, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(23, 3, 7, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(24, 3, 8, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(25, 4, 1, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(26, 4, 2, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(27, 4, 3, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(28, 4, 4, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(29, 4, 5, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(30, 4, 6, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(31, 4, 7, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(32, 4, 8, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(33, 5, 1, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(34, 5, 2, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(35, 5, 3, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(36, 5, 4, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(37, 5, 5, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(38, 5, 6, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(39, 5, 7, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(40, 5, 8, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(41, 6, 1, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(42, 6, 2, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(43, 6, 3, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(44, 6, 4, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(45, 6, 5, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(46, 6, 6, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(47, 6, 7, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(48, 6, 8, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(49, 7, 1, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(50, 7, 2, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(51, 7, 3, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(52, 7, 4, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(53, 7, 5, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(54, 7, 6, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(55, 7, 7, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(56, 7, 8, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(57, 8, 1, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(58, 8, 2, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(59, 8, 3, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(60, 8, 4, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(61, 8, 5, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(62, 8, 6, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(63, 8, 7, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(64, 8, 8, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(65, 9, 1, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(66, 9, 2, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(67, 9, 3, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(68, 9, 4, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(69, 9, 5, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(70, 9, 6, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(71, 9, 7, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(72, 9, 8, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(73, 10, 1, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(74, 10, 2, 'kendala', NULL, NULL, 'Belum Lengkap', NULL, '2026-12-06 22:41:30', '2026-12-07 00:07:43'),
(75, 10, 3, 'kendala', NULL, NULL, 'TIDAK BAGUS', NULL, '2026-12-06 22:41:30', '2026-12-07 00:06:13'),
(76, 10, 4, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(77, 10, 5, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(78, 10, 6, 'kendala', NULL, NULL, 'Dokumen bermasalah', NULL, '2026-12-06 22:41:30', '2026-12-07 00:05:19'),
(79, 10, 7, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(80, 10, 8, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(81, 11, 1, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(82, 11, 2, 'selesai', 'pocht-34', 'https://drive.google.com/drive/folders/1fCBO--Wy-YYivA4jk3ZYsPQNLzNq7x1K?usp=sharing', 'jlk', '2026-12-14 20:11:28', '2026-12-06 22:41:30', '2026-12-14 20:11:28'),
(83, 11, 3, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(84, 11, 4, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(85, 11, 5, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(86, 11, 6, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(87, 11, 7, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(88, 11, 8, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(121, 16, 1, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(122, 16, 2, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(123, 16, 3, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(124, 16, 4, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:30', '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(125, 16, 5, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(126, 16, 6, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(127, 16, 7, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(128, 16, 8, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(129, 17, 1, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(130, 17, 2, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(131, 17, 3, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(132, 17, 4, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(133, 17, 5, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(134, 17, 6, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(135, 17, 7, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(136, 17, 8, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(137, 18, 1, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(138, 18, 2, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(139, 18, 3, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(140, 18, 4, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(141, 18, 5, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(142, 18, 6, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(143, 18, 7, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(144, 18, 8, 'selesai', NULL, NULL, NULL, '2026-12-14 20:11:16', '2026-12-06 22:41:31', '2026-12-14 20:11:16'),
(145, 19, 1, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(146, 19, 2, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(147, 19, 3, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(148, 19, 4, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(149, 19, 5, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(150, 19, 6, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(151, 19, 7, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(152, 19, 8, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(153, 20, 1, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(154, 20, 2, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(155, 20, 3, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(156, 20, 4, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(157, 20, 5, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(158, 20, 6, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(159, 20, 7, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(160, 20, 8, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(161, 21, 1, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(162, 21, 2, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(163, 21, 3, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(164, 21, 4, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(165, 21, 5, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(166, 21, 6, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(167, 21, 7, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(168, 21, 8, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(169, 22, 1, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(170, 22, 2, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(171, 22, 3, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(172, 22, 4, 'selesai', NULL, NULL, NULL, '2026-12-07 21:12:31', '2026-12-06 22:41:31', '2026-12-07 21:12:31'),
(173, 22, 5, 'selesai', NULL, NULL, NULL, '2026-12-07 21:12:39', '2026-12-06 22:41:31', '2026-12-07 21:12:39'),
(174, 22, 6, 'selesai', NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(175, 22, 7, 'selesai', NULL, NULL, NULL, '2026-12-07 21:12:44', '2026-12-06 22:41:31', '2026-12-07 21:12:44'),
(176, 22, 8, 'selesai', NULL, NULL, NULL, '2026-12-07 21:12:46', '2026-12-06 22:41:31', '2026-12-07 21:12:46'),
(177, 23, 1, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(178, 23, 2, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(179, 23, 3, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(180, 23, 4, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(181, 23, 5, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(182, 23, 6, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(183, 23, 7, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(184, 23, 8, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(185, 24, 1, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(186, 24, 2, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(187, 24, 3, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(188, 24, 4, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(189, 24, 5, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(190, 24, 6, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(191, 24, 7, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(192, 24, 8, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(193, 25, 1, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(194, 25, 2, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(195, 25, 3, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(196, 25, 4, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(197, 25, 5, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(198, 25, 6, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(199, 25, 7, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(200, 25, 8, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(201, 26, 1, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(202, 26, 2, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(203, 26, 3, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(204, 26, 4, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(205, 26, 5, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(206, 26, 6, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(207, 26, 7, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(208, 26, 8, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(209, 27, 1, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(210, 27, 2, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(211, 27, 3, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(212, 27, 4, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(213, 27, 5, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(214, 27, 6, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(215, 27, 7, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(216, 27, 8, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 22:41:31', '2026-12-06 22:41:31'),
(217, 28, 1, 'kendala', NULL, NULL, 'kurang lengkap', NULL, '2026-12-06 23:49:47', '2026-12-09 01:42:59'),
(218, 28, 2, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 23:49:47', '2026-12-06 23:49:47'),
(219, 28, 3, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 23:49:47', '2026-12-06 23:49:47'),
(220, 28, 4, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 23:49:47', '2026-12-06 23:49:47'),
(221, 28, 5, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 23:49:47', '2026-12-06 23:49:47'),
(222, 28, 6, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 23:49:47', '2026-12-06 23:49:47'),
(223, 28, 7, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 23:49:47', '2026-12-06 23:49:47'),
(224, 28, 8, 'belum', NULL, NULL, NULL, NULL, '2026-12-06 23:49:47', '2026-12-06 23:49:47');

-- --------------------------------------------------------

--
-- Table structure for table `internal_workflow_steps`
--

CREATE TABLE `internal_workflow_steps` (
  `id` bigint UNSIGNED NOT NULL,
  `jenis` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'TJSL',
  `kode` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nama` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `urutan` int UNSIGNED NOT NULL,
  `aktif` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `internal_workflow_steps`
--

INSERT INTO `internal_workflow_steps` (`id`, `jenis`, `kode`, `nama`, `urutan`, `aktif`, `created_at`, `updated_at`) VALUES
(1, 'TJSL', 'proposal', 'Proposal', 1, 1, '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(2, 'TJSL', 'sow', 'SOW', 2, 1, '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(3, 'TJSL', 'rab', 'RAB', 3, 1, '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(4, 'TJSL', 'req_pr', 'Req PR', 4, 1, '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(5, 'TJSL', 'mou_spk', 'MoU / SPK', 5, 1, '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(6, 'TJSL', 'po', 'PO', 6, 1, '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(7, 'TJSL', 'sa', 'SA', 7, 1, '2026-12-06 22:41:30', '2026-12-06 22:41:30'),
(8, 'TJSL', 'sp3', 'SP3', 8, 1, '2026-12-06 22:41:30', '2026-12-06 22:41:30');

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint UNSIGNED NOT NULL,
  `queue` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `attempts` smallint UNSIGNED NOT NULL,
  `reserved_at` int UNSIGNED DEFAULT NULL,
  `available_at` int UNSIGNED NOT NULL,
  `created_at` int UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `total_jobs` int NOT NULL,
  `pending_jobs` int NOT NULL,
  `failed_jobs` int NOT NULL,
  `failed_job_ids` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `options` mediumtext COLLATE utf8mb4_unicode_ci,
  `cancelled_at` int DEFAULT NULL,
  `created_at` int NOT NULL,
  `finished_at` int DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `kelompok_umkm`
--

CREATE TABLE `kelompok_umkm` (
  `id` bigint UNSIGNED NOT NULL,
  `nama_kelompok` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nama_ketua` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nomor_wa` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tahun_berdiri` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `angkatan` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `jumlah_anggota` int UNSIGNED NOT NULL DEFAULT '0',
  `kecamatan` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `alamat_lengkap` text COLLATE utf8mb4_unicode_ci,
  `deskripsi` longtext COLLATE utf8mb4_unicode_ci,
  `foto_cover` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `kelompok_umkm`
--

INSERT INTO `kelompok_umkm` (`id`, `nama_kelompok`, `slug`, `nama_ketua`, `nomor_wa`, `tahun_berdiri`, `angkatan`, `jumlah_anggota`, `kecamatan`, `alamat_lengkap`, `deskripsi`, `foto_cover`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'Wanita Mundam Berseri', 'wanita-mundam-berseri', 'Hj. Ernawati', '081268499201', '2018', 'Angkatan 2018', 18, 'Kec. Medang Kampai', 'Kelurahan Mundam, Kec. Medang Kampai, Kota Dumai, Riau', 'Kelompok usaha pengolahan pangan lokal dan olahan nanas khas Dumai yang diberdayakan oleh program CSR Pertamina Patra Niaga Dumai.', 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80', 1, '2026-12-06 18:47:23', '2026-12-06 18:47:23'),
(2, 'Wirani Rejosari', 'wirani-rejosari', 'Maryati', '082283940192', '2020', 'Angkatan 2020', 12, 'Sungai Sembilan', 'Kelurahan Tanjung Penyembal, Sungai Sembilan, Kota Dumai, Riau', 'Kelompok tani dan industri rumah tangga penghasil olahan singkong, sorgum, dan aneka kue kering tradisional berkualitas tinggi binaan CSR.', 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80', 1, '2026-12-06 18:47:23', '2026-12-06 18:47:23'),
(3, 'Mundam Jaya', 'mundam-jaya', 'Sulaiman', '082171797107', '2023', 'Angkatan 2010', 15, 'Kec. Medang Kampai', 'Jl. Lintas Dumai-Pakning, Kelurahan Mundam, Kec. Medang Kampai, Kota Dumai', 'Kelompok budidaya lebah madu mangrove dan olahan hasil tangkapan laut pesisir Dumai binaan TJSL PT Pertamina Patra Niaga RU Dumai.', 'https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?auto=format&fit=crop&w=1200&q=80', 1, '2026-12-06 18:47:23', '2026-12-06 18:47:23');

-- --------------------------------------------------------

--
-- Table structure for table `metrik_dampak_digital`
--

CREATE TABLE `metrik_dampak_digital` (
  `id` bigint UNSIGNED NOT NULL,
  `sistem_csr_id` bigint UNSIGNED NOT NULL,
  `nama_metrik` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `kategori_label` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `api_endpoint_path` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `api_response_field` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `nilai_cached` decimal(12,2) NOT NULL DEFAULT '0.00',
  `satuan` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `sub_satuan` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `suffix` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `format_angka` enum('integer','decimal') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'integer',
  `deskripsi` text COLLATE utf8mb4_unicode_ci,
  `urutan` int NOT NULL DEFAULT '0',
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `last_synced_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `metrik_dampak_digital`
--

INSERT INTO `metrik_dampak_digital` (`id`, `sistem_csr_id`, `nama_metrik`, `kategori_label`, `api_endpoint_path`, `api_response_field`, `nilai_cached`, `satuan`, `sub_satuan`, `suffix`, `format_angka`, `deskripsi`, `urutan`, `is_active`, `last_synced_at`, `created_at`, `updated_at`) VALUES
(1, 1, 'Donatur Terdaftar', 'DONATUR TERDAFTAR (SIMINAH)', '/api/v1/donatur/count', 'data.total', '1250.00', 'Donatur', NULL, '+', 'integer', 'Jumlah warga dan unit usaha yang aktif mendonasikan minyak jelantah melalui aplikasi SiMinah.', 1, 1, '2026-12-06 18:47:23', '2026-12-06 18:47:23', '2026-12-06 18:47:23'),
(2, 1, 'Minyak Jelantah', 'MINYAK JELANTAH (SIMINAH)', '/api/v1/jelantah/total', 'data.volume_ton', '48.50', 'Ton', '(Jelantah)', '+', 'decimal', 'Total tonase minyak jelantah yang berhasil dikumpulkan dan dialihkan dari pencemaran lingkungan.', 2, 1, '2026-12-06 18:47:23', '2026-12-06 18:47:23', '2026-12-06 18:47:23'),
(3, 2, 'Penerima Manfaat', 'PENERIMA MANFAAT (SIMON+)', '/api/v1/penerima-manfaat/count', 'data.total', '8450.00', 'Jiwa', NULL, '+', 'integer', 'Total masyarakat di wilayah ring-1 dan sekitarnya yang merasakan dampak positif program CSR.', 3, 1, '2026-12-06 18:47:23', '2026-12-06 18:47:23', '2026-12-06 18:47:23'),
(4, 2, 'Desa Binaan', 'DESA BINAAN (SIMON+)', '/api/v1/desa/count', 'data.total', '14.00', 'Wilayah', NULL, NULL, 'integer', 'Jumlah desa/kelompok binaan aktif dalam pendampingan program keberlanjutan.', 4, 1, '2026-12-06 18:47:23', '2026-12-06 18:47:23', '2026-12-06 18:47:23');

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int UNSIGNED NOT NULL,
  `migration` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `batch` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1),
(4, '2026_11_04_000001_create_visi_misi_csr_table', 1),
(5, '2026_11_04_000002_create_sistem_csr_table', 1),
(6, '2026_11_04_000003_create_metrik_dampak_digital_table', 1),
(7, '2026_11_04_000004_create_program_csr_table', 1),
(8, '2026_11_04_000005_create_bantuan_csr_table', 1),
(9, '2026_11_04_000006_create_artikel_csr_table', 1),
(10, '2026_11_08_000001_create_wilayah_360_table', 1),
(11, '2026_11_08_000002_create_scene_360_table', 1),
(12, '2026_11_08_000003_create_hotspot_360_table', 1),
(13, '2026_11_08_000004_create_hero_panorama_360_table', 1),
(14, '2026_11_08_110810_add_detail_columns_to_sistem_csr_table', 1),
(15, '2026_11_09_000001_add_auth_fields_to_users_table', 1),
(16, '2026_11_09_000002_create_user_tokens_table', 1),
(17, '2026_11_12_000001_create_kelompok_umkm_table', 1),
(18, '2026_11_12_000002_create_produk_umkm_table', 1),
(19, '2026_11_16_000001_create_page_heroes_table', 1),
(20, '2026_11_19_000001_create_proposals_table', 1),
(21, '2026_12_05_074820_add_alamat_to_proposals_table', 1),
(22, '2026_12_05_083403_add_bank_fields_to_proposals_table', 1),
(23, '2026_12_07_000001_create_tjsl_programs_tables', 2),
(24, '2026_12_07_000001_create_internal_programs_tables', 3),
(25, '2026_12_07_000002_create_internal_pics_table', 4);

-- --------------------------------------------------------

--
-- Table structure for table `page_heroes`
--

CREATE TABLE `page_heroes` (
  `id` bigint UNSIGNED NOT NULL,
  `page_key` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `page_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `subtitle` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `background_image` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `page_heroes`
--

INSERT INTO `page_heroes` (`id`, `page_key`, `page_name`, `title`, `subtitle`, `background_image`, `created_at`, `updated_at`) VALUES
(1, 'katalog_produk', 'Katalog Produk UMKM', 'Katalog Produk UMKM Binaan', 'Program TJSL CSR Pertamina Patra Niaga Dumai', 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1600&q=80', '2026-12-06 18:47:54', '2026-12-06 18:47:54'),
(2, 'direktori_umkm', 'Direktori Kelompok UMKM', 'Direktori Kelompok UMKM Binaan', 'Mitra TJSL CSR Pertamina Patra Niaga Dumai', 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1600&q=80', '2026-12-06 18:47:54', '2026-12-06 18:47:54'),
(3, 'tentang_kami', 'Tentang Kami', 'Profil & Visi Misi Keberlanjutan', 'TJSL PT Pertamina Patra Niaga Regional Dumai', 'https://www.pertamina.com/file/files/2025/05/publikasi-laporan-tahunan-hero-alt.webp', '2026-12-06 18:47:54', '2026-12-06 18:47:54');

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `produk_umkm`
--

CREATE TABLE `produk_umkm` (
  `id` bigint UNSIGNED NOT NULL,
  `kelompok_umkm_id` bigint UNSIGNED NOT NULL,
  `nama_produk` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `kategori` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `harga` int UNSIGNED NOT NULL DEFAULT '0',
  `satuan` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `foto_produk` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `deskripsi_produk` text COLLATE utf8mb4_unicode_ci,
  `is_tersedia` tinyint(1) NOT NULL DEFAULT '1',
  `is_featured` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `produk_umkm`
--

INSERT INTO `produk_umkm` (`id`, `kelompok_umkm_id`, `nama_produk`, `slug`, `kategori`, `harga`, `satuan`, `foto_produk`, `deskripsi_produk`, `is_tersedia`, `is_featured`, `created_at`, `updated_at`) VALUES
(1, 1, 'Berseri juice', 'berseri-juice', 'Olahan Nanas & Kuliner', 15000, 'per Botol', 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80', 'Jus nanas murni segar dari kebun binaan kelompok tanpa pemanis buatan.', 1, 1, '2026-12-06 18:47:23', '2026-12-06 18:47:23'),
(2, 1, 'Puding Berseri', 'puding-berseri', 'Makanan Olahan Sayur', 10000, 'per Kotak', 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80', 'Puding lembut bergizi berbahan dasar sayuran segar organik binaan kelompok.', 1, 1, '2026-12-06 18:47:23', '2026-12-06 18:47:23'),
(3, 1, 'Pinukuik Mundam Berseri', 'pinukuik-mundam-berseri', 'Kue Basah Khas Minang', 15000, 'per Paket', 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80', 'Kue tradisional pinukuik khas pesisir yang harum dan renyah di luar, empuk di dalam.', 1, 0, '2026-12-06 18:47:23', '2026-12-06 18:47:23'),
(4, 2, 'Keripik Singkong Rejosari Renyah', 'keripik-singkong-rejosari-renyah', 'Olahan Singkong & Cemilan', 18000, 'per kemasan 150g', 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=600&q=80', 'Keripik singkong gurih renyah diproses higienis dari singkong pilihan petani lokal.', 1, 1, '2026-12-06 18:47:23', '2026-12-06 18:47:23'),
(5, 2, 'Sorgum Rejosari', 'sorgum-rejosari', 'Pertanian & Pangan Lokal', 35000, 'per kemasan 1kg', 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80', 'Biji sorgum pilihan kaya serat, rendah gula, dan bebas gluten hasil panen mitra binaan.', 1, 1, '2026-12-06 18:47:23', '2026-12-06 18:47:23'),
(6, 2, 'Keripik Sorgum', 'keripik-sorgum', 'Olahan Singkong & Cemilan', 20000, 'per kemasan 150g', 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=600&q=80', 'Camilan sehat bernutrisi tinggi olahan biji sorgum dengan bumbu gurih rempah alami.', 1, 1, '2026-12-06 18:47:23', '2026-12-06 18:47:23'),
(7, 2, 'Kue Kacang Rejosari', 'kue-kacang-rejosari', 'Kue Kering & Tradisional', 20000, 'per kemasan 200g', 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80', 'Kue kacang gurih lumer di mulut dibuat dengan resep turun temurun.', 1, 0, '2026-12-06 18:47:23', '2026-12-06 18:47:23'),
(8, 3, 'Madu Hutan Lebah Mangrove', 'madu-hutan-lebah-mangrove', 'Madu Hutan & Herbal', 85000, 'per Botol 250ml', 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80', 'Madu asli lebah nektar bunga mangrove pesisir Dumai berkhasiat tinggi menjaga imunitas.', 1, 1, '2026-12-06 18:47:23', '2026-12-06 18:47:23'),
(9, 3, 'Ikan Asin Tenggiri Pesisir', 'ikan-asin-tenggiri-pesisir', 'Olah Laut & Seafood', 55000, 'per pack 500g', 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80', 'Ikan tenggiri segar olahan nelayan pesisir dengan penggaraman higienis dan pengeringan alami.', 1, 1, '2026-12-06 18:47:23', '2026-12-06 18:47:23');

-- --------------------------------------------------------

--
-- Table structure for table `program_csr`
--

CREATE TABLE `program_csr` (
  `id` bigint UNSIGNED NOT NULL,
  `nama_program` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pilar_kategori` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `gambar_cover` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `ringkasan` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `deskripsi_lengkap` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `galeri_foto` json DEFAULT NULL,
  `lokasi` varchar(150) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `link_eksternal` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `urutan` int NOT NULL DEFAULT '0',
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `program_csr`
--

INSERT INTO `program_csr` (`id`, `nama_program`, `slug`, `pilar_kategori`, `gambar_cover`, `ringkasan`, `deskripsi_lengkap`, `galeri_foto`, `lokasi`, `link_eksternal`, `urutan`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'Program Kampung Mundam Berdikari', 'program-kampung-mundam-berdikari', 'Pemberdayaan Masyarakat', '/assets/images/programs/mundam-berdikari.jpg', 'Pengembangan kemandirian pangan, budidaya perikanan air tawar, dan diversifikasi produk olahan lele berbasis kelompok wanita tani.', '<p>Program Kampung Mundam Berdikari hadir sebagai langkah nyata pemberdayaan warga melalui pembinaan terpadu budidaya ikan lele sistem bioflok, pembuatan pakan mandiri, hingga hilirisasi produk keripik dan abon lele.</p><p>Hingga saat ini, kelompok telah mencetak omzet mandiri dan mampu menyerap tenaga kerja lokal di wilayah sekitar operasional.</p>', '[\"/assets/images/programs/mundam-1.jpg\", \"/assets/images/programs/mundam-2.jpg\", \"/assets/images/programs/mundam-3.jpg\"]', 'Kelurahan Mundam', NULL, 1, 1, '2026-12-06 18:47:23', '2026-12-06 18:47:23'),
(2, 'Konservasi Mangrove & Pesisir Lestari', 'konservasi-mangrove-pesisir-lestari', 'Pelestarian Lingkungan', '/assets/images/programs/mangrove-pesisir.jpg', 'Rehabilitasi ekosistem pesisir dengan penanaman bibit mangrove serta edukasi ekowisata berbasis komunitas setempat.', '<p>Program Konservasi Mangrove bertujuan melindungi kawasan pesisir dari ancaman abrasi sekaligus memulihkan keanekaragaman hayati perairan. Melibatkan generasi muda dan kelompok pegiat lingkungan lokal.</p>', '[\"/assets/images/programs/mangrove-1.jpg\", \"/assets/images/programs/mangrove-2.jpg\"]', 'Pesisir Dumai', NULL, 2, 1, '2026-12-06 18:47:23', '2026-12-06 18:47:23'),
(3, 'Inovasi SiMinah - Sirkular Jelantah', 'inovasi-siminah-sirkular-jelantah', 'Ekonomi Sirkular', '/assets/images/programs/siminah-showcase.jpg', 'Digitalisasi bank jelantah untuk mencegah pencemaran saluran air dan mengubah limbah dapur menjadi lilin aromaterapi serta bahan baku biodiesel.', '<p>Inisiatif SiMinah mengintegrasikan edukasi rumah tangga, bank pengumpulan berbasis RT/RW, dan platform pencatatan digital agar setiap tetes jelantah bernilai rupiah bagi masyarakat.</p>', '[\"/assets/images/programs/siminah-1.jpg\", \"/assets/images/programs/siminah-2.jpg\"]', 'Kecamatan Medang Kampai', NULL, 3, 1, '2026-12-06 18:47:23', '2026-12-06 18:47:23');

-- --------------------------------------------------------

--
-- Table structure for table `proposals`
--

CREATE TABLE `proposals` (
  `id` bigint UNSIGNED NOT NULL,
  `jalur` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Non Program',
  `nomor_agenda` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `judul` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `perihal` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `nama_pengaju` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL,
  `kontak_pengaju` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `alamat` text COLLATE utf8mb4_unicode_ci,
  `nama_bank` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `nomor_rekening` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `nama_rekening` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `tanggal_terima` date NOT NULL,
  `referensi_arsip` varchar(150) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `nominal_usulan` decimal(18,2) NOT NULL DEFAULT '0.00',
  `nominal_disetujui` decimal(18,2) NOT NULL DEFAULT '0.00',
  `status` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Diterima',
  `kode_pelacakan` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `kode_issued_at` timestamp NULL DEFAULT NULL,
  `created_by` bigint UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `proposals`
--

INSERT INTO `proposals` (`id`, `jalur`, `nomor_agenda`, `judul`, `perihal`, `nama_pengaju`, `kontak_pengaju`, `alamat`, `nama_bank`, `nomor_rekening`, `nama_rekening`, `tanggal_terima`, `referensi_arsip`, `nominal_usulan`, `nominal_disetujui`, `status`, `kode_pelacakan`, `kode_issued_at`, `created_by`, `created_at`, `updated_at`) VALUES
(1, 'Non Program', 'AGD/2026/XI/001', 'Permohonan Bantuan Fasilitas Sarana Air Bersih Musholla Al-Ikhlas', 'Pengadaan Toren Air dan Pipa Sanitasi', 'BKM Musholla Al-Ikhlas (Ust. Ridwan)', '081234567890', NULL, NULL, NULL, NULL, '2026-11-15', 'RAK-B-04', '15000000.00', '0.00', 'Diterima', NULL, NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(2, 'Non Program', 'AGD/2026/XI/002', 'Bantuan Sarana Olahraga Pemuda Karang Taruna Kelurahan Mundam', 'Peralatan Voli dan Lapangan', 'Karang Taruna Tunas Harapan (Hendra)', '085298765432', NULL, NULL, NULL, NULL, '2026-11-16', 'RAK-A-12', '8500000.00', '0.00', 'Perlu Perbaikan', NULL, NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(3, 'Non Program', 'AGD/2026/XI/003', 'Pengadaan Mesin Pengolah Sampah Organik Kelompok Tani Lestari', 'Pemberdayaan Lingkungan Pupuk Kompos', 'Kelompok Tani Lestari (Pak Joko)', '081377889900', NULL, NULL, NULL, NULL, '2026-11-10', 'RAK-C-02', '25000000.00', '0.00', 'Disetujui Manager', 'TJSL-0001', '2026-11-14 03:00:00', NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(4, 'Non Program', 'AGD/2026/XI/004', 'Renovasi Tanggul Penahan Abrasi Pesisir Pantai Marina Dumai', 'Bantuan Mitigasi Bencana Lingkungan', 'Forum Masyarakat Pesisir Marina (H. Ahmad)', '082166778899', NULL, NULL, NULL, NULL, '2026-11-05', 'RAK-C-09', '35000000.00', '30000000.00', 'Pemeriksaan Berkas SPB', 'TJSL-0002', '2026-11-08 02:30:00', NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(5, 'Non Program', 'AGD/2026/XI/005', 'Bantuan Sarana Belajar Komputer Madrasah Ibtidaiyah Al-Hidayah', 'Pendidikan Vokasi Digital Anak', 'Yayasan Pendidikan Al-Hidayah (Drs. Syarifuddin)', '081299881122', NULL, NULL, NULL, NULL, '2026-10-20', 'RAK-D-01', '20000000.00', '20000000.00', 'Transfer Terkonfirmasi', 'TJSL-0003', '2026-10-25 04:00:00', NULL, '2026-12-06 18:47:40', '2026-12-06 18:47:40');

-- --------------------------------------------------------

--
-- Table structure for table `proposal_approvals`
--

CREATE TABLE `proposal_approvals` (
  `id` bigint UNSIGNED NOT NULL,
  `proposal_id` bigint UNSIGNED NOT NULL,
  `nominal_final` decimal(18,2) NOT NULL DEFAULT '0.00',
  `nomor_surat` varchar(150) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `tanggal_surat` date DEFAULT NULL,
  `path_surat` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pejabat_penetap` varchar(150) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `recorded_by` bigint UNSIGNED DEFAULT NULL,
  `approved_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `proposal_approvals`
--

INSERT INTO `proposal_approvals` (`id`, `proposal_id`, `nominal_final`, `nomor_surat`, `tanggal_surat`, `path_surat`, `pejabat_penetap`, `recorded_by`, `approved_at`, `created_at`, `updated_at`) VALUES
(1, 4, '30000000.00', 'SP/CSR-DUMAI/XI/2026/041', '2026-11-12', NULL, 'Area Manager Comm, Rel & CSR', NULL, '2026-11-12 08:00:00', '2026-12-06 18:47:40', '2026-12-06 18:47:40'),
(2, 5, '20000000.00', 'SP/CSR-DUMAI/X/2026/028', '2026-10-30', NULL, 'Area Manager Comm, Rel & CSR', NULL, '2026-10-29 17:00:00', '2026-12-06 18:47:40', '2026-12-06 18:47:40');

-- --------------------------------------------------------

--
-- Table structure for table `proposal_initial_requirements`
--

CREATE TABLE `proposal_initial_requirements` (
  `id` bigint UNSIGNED NOT NULL,
  `proposal_id` bigint UNSIGNED NOT NULL,
  `nama_syarat` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` enum('lengkap','belum_lengkap','perlu_perbaikan') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'belum_lengkap',
  `catatan` text COLLATE utf8mb4_unicode_ci,
  `checked_by` bigint UNSIGNED DEFAULT NULL,
  `checked_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `proposal_initial_requirements`
--

INSERT INTO `proposal_initial_requirements` (`id`, `proposal_id`, `nama_syarat`, `status`, `catatan`, `checked_by`, `checked_at`, `created_at`, `updated_at`) VALUES
(1, 1, 'Surat Permohonan Resmi', 'lengkap', 'Surat bertanda tangan basah', NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(2, 1, 'Rincian Anggaran Biaya (RAB)', 'belum_lengkap', 'Belum diverifikasi', NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(3, 1, 'Identitas Pengurus / KTP', 'belum_lengkap', 'Belum diverifikasi', NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(4, 1, 'Foto Lokasi / Dokumentasi Awal', 'belum_lengkap', 'Belum diverifikasi', NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(5, 1, 'Surat Keterangan Domisili / Legalitas', 'belum_lengkap', 'Belum diverifikasi', NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(6, 2, 'Surat Permohonan Resmi', 'lengkap', 'Lengkap', NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(7, 2, 'Rincian Anggaran Biaya (RAB)', 'perlu_perbaikan', 'RAB belum ditandatangani & foto lapangan belum jelas', NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(8, 2, 'Identitas Pengurus / KTP', 'lengkap', 'Lengkap', NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(9, 2, 'Foto Lokasi / Dokumentasi Awal', 'perlu_perbaikan', 'RAB belum ditandatangani & foto lapangan belum jelas', NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(10, 2, 'Surat Keterangan Domisili / Legalitas', 'perlu_perbaikan', 'Lengkap', NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(11, 3, 'Surat Permohonan Resmi', 'lengkap', 'Berkas lengkap dan sesuai', NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(12, 3, 'Rincian Anggaran Biaya (RAB)', 'lengkap', 'Berkas lengkap dan sesuai', NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(13, 3, 'Identitas Pengurus / KTP', 'lengkap', 'Berkas lengkap dan sesuai', NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(14, 3, 'Foto Lokasi / Dokumentasi Awal', 'lengkap', 'Berkas lengkap dan sesuai', NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(15, 3, 'Surat Keterangan Domisili / Legalitas', 'lengkap', 'Berkas lengkap dan sesuai', NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(16, 4, 'Surat Permohonan Resmi', 'lengkap', NULL, NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(17, 4, 'Rincian Anggaran Biaya (RAB)', 'lengkap', NULL, NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(18, 4, 'Identitas Pengurus / KTP', 'lengkap', NULL, NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(19, 4, 'Foto Lokasi / Dokumentasi Awal', 'lengkap', NULL, NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(20, 4, 'Surat Keterangan Domisili / Legalitas', 'lengkap', NULL, NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(21, 5, 'Surat Permohonan Resmi', 'lengkap', NULL, NULL, NULL, '2026-12-06 18:47:40', '2026-12-06 18:47:40'),
(22, 5, 'Rincian Anggaran Biaya (RAB)', 'lengkap', NULL, NULL, NULL, '2026-12-06 18:47:40', '2026-12-06 18:47:40'),
(23, 5, 'Identitas Pengurus / KTP', 'lengkap', NULL, NULL, NULL, '2026-12-06 18:47:40', '2026-12-06 18:47:40'),
(24, 5, 'Foto Lokasi / Dokumentasi Awal', 'lengkap', NULL, NULL, NULL, '2026-12-06 18:47:40', '2026-12-06 18:47:40'),
(25, 5, 'Surat Keterangan Domisili / Legalitas', 'lengkap', NULL, NULL, NULL, '2026-12-06 18:47:40', '2026-12-06 18:47:40');

-- --------------------------------------------------------

--
-- Table structure for table `proposal_pre_survey_decisions`
--

CREATE TABLE `proposal_pre_survey_decisions` (
  `id` bigint UNSIGNED NOT NULL,
  `proposal_id` bigint UNSIGNED NOT NULL,
  `tahap` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nama_pejabat` varchar(150) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `keputusan` enum('menunggu','setuju','perlu_perbaikan','tolak') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'menunggu',
  `catatan` text COLLATE utf8mb4_unicode_ci,
  `decided_at` timestamp NULL DEFAULT NULL,
  `recorded_by` bigint UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `proposal_pre_survey_decisions`
--

INSERT INTO `proposal_pre_survey_decisions` (`id`, `proposal_id`, `tahap`, `nama_pejabat`, `keputusan`, `catatan`, `decided_at`, `recorded_by`, `created_at`, `updated_at`) VALUES
(1, 1, 'Officer 1', NULL, 'menunggu', NULL, NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(2, 1, 'Officer 2', NULL, 'menunggu', NULL, NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(3, 1, 'Manager', NULL, 'menunggu', NULL, NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(4, 2, 'Officer 1', NULL, 'menunggu', NULL, NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(5, 2, 'Officer 2', NULL, 'menunggu', NULL, NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(6, 2, 'Manager', NULL, 'menunggu', NULL, NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(7, 3, 'Officer 1', 'Officer TJSL Community', 'setuju', 'Sesuai dengan target pemberdayaan lingkungan Ring 1.', '2026-11-12 07:00:00', NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(8, 3, 'Officer 2', 'Officer Keuangan & Kepatuhan', 'setuju', 'Secara administratif dan pos anggaran mencukupi.', '2026-11-13 04:00:00', NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(9, 3, 'Manager', 'Area Manager Comm, Rel & CSR', 'setuju', 'Disetujui untuk penjadwalan survei lapangan.', '2026-11-14 03:00:00', NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(10, 4, 'Officer 1', NULL, 'setuju', NULL, '2026-12-06 18:47:39', NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(11, 4, 'Officer 2', NULL, 'setuju', NULL, '2026-12-06 18:47:39', NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(12, 4, 'Manager', NULL, 'setuju', NULL, '2026-12-06 18:47:39', NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(13, 5, 'Officer 1', NULL, 'setuju', NULL, '2026-12-06 18:47:40', NULL, '2026-12-06 18:47:40', '2026-12-06 18:47:40'),
(14, 5, 'Officer 2', NULL, 'setuju', NULL, '2026-12-06 18:47:40', NULL, '2026-12-06 18:47:40', '2026-12-06 18:47:40'),
(15, 5, 'Manager', NULL, 'setuju', NULL, '2026-12-06 18:47:40', NULL, '2026-12-06 18:47:40', '2026-12-06 18:47:40');

-- --------------------------------------------------------

--
-- Table structure for table `proposal_spb_requirements`
--

CREATE TABLE `proposal_spb_requirements` (
  `id` bigint UNSIGNED NOT NULL,
  `proposal_id` bigint UNSIGNED NOT NULL,
  `nama_syarat` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` enum('lengkap','belum_lengkap','perlu_perbaikan') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'belum_lengkap',
  `catatan` text COLLATE utf8mb4_unicode_ci,
  `verified_by` bigint UNSIGNED DEFAULT NULL,
  `verified_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `proposal_spb_requirements`
--

INSERT INTO `proposal_spb_requirements` (`id`, `proposal_id`, `nama_syarat`, `status`, `catatan`, `verified_by`, `verified_at`, `created_at`, `updated_at`) VALUES
(1, 1, 'KTP Pengurus', 'belum_lengkap', NULL, NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(2, 1, 'Invoice / Tagihan', 'belum_lengkap', NULL, NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(3, 1, 'Kuitansi Bermaterai', 'belum_lengkap', NULL, NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(4, 1, 'Dokumen Legalitas / Rekening Bank', 'belum_lengkap', NULL, NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(5, 2, 'KTP Pengurus', 'belum_lengkap', NULL, NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(6, 2, 'Invoice / Tagihan', 'belum_lengkap', NULL, NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(7, 2, 'Kuitansi Bermaterai', 'belum_lengkap', NULL, NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(8, 2, 'Dokumen Legalitas / Rekening Bank', 'belum_lengkap', NULL, NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(9, 3, 'KTP Pengurus', 'belum_lengkap', NULL, NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(10, 3, 'Invoice / Tagihan', 'belum_lengkap', NULL, NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(11, 3, 'Kuitansi Bermaterai', 'belum_lengkap', NULL, NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(12, 3, 'Dokumen Legalitas / Rekening Bank', 'belum_lengkap', NULL, NULL, NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(13, 4, 'KTP Pengurus', 'lengkap', 'Terverifikasi', NULL, NULL, '2026-12-06 18:47:40', '2026-12-06 18:47:40'),
(14, 4, 'Invoice / Tagihan', 'lengkap', 'Terverifikasi', NULL, NULL, '2026-12-06 18:47:40', '2026-12-06 18:47:40'),
(15, 4, 'Kuitansi Bermaterai', 'lengkap', 'Terverifikasi', NULL, NULL, '2026-12-06 18:47:40', '2026-12-06 18:47:40'),
(16, 4, 'Dokumen Legalitas / Rekening Bank', 'belum_lengkap', 'Buku rekening masih menunggu konfirmasi nama BKM', NULL, NULL, '2026-12-06 18:47:40', '2026-12-06 18:47:40'),
(17, 5, 'KTP Pengurus', 'lengkap', 'Lengkap dan terverifikasi', NULL, NULL, '2026-12-06 18:47:40', '2026-12-06 18:47:40'),
(18, 5, 'Invoice / Tagihan', 'lengkap', 'Lengkap dan terverifikasi', NULL, NULL, '2026-12-06 18:47:40', '2026-12-06 18:47:40'),
(19, 5, 'Kuitansi Bermaterai', 'lengkap', 'Lengkap dan terverifikasi', NULL, NULL, '2026-12-06 18:47:40', '2026-12-06 18:47:40'),
(20, 5, 'Dokumen Legalitas / Rekening Bank', 'lengkap', 'Lengkap dan terverifikasi', NULL, NULL, '2026-12-06 18:47:40', '2026-12-06 18:47:40');

-- --------------------------------------------------------

--
-- Table structure for table `proposal_status_histories`
--

CREATE TABLE `proposal_status_histories` (
  `id` bigint UNSIGNED NOT NULL,
  `proposal_id` bigint UNSIGNED NOT NULL,
  `status_sebelum` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status_sesudah` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `catatan_internal` text COLLATE utf8mb4_unicode_ci,
  `catatan_publik` text COLLATE utf8mb4_unicode_ci,
  `tampil_publik` tinyint(1) NOT NULL DEFAULT '1',
  `changed_by_name` varchar(150) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `changed_by` bigint UNSIGNED DEFAULT NULL,
  `changed_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `proposal_status_histories`
--

INSERT INTO `proposal_status_histories` (`id`, `proposal_id`, `status_sebelum`, `status_sesudah`, `catatan_internal`, `catatan_publik`, `tampil_publik`, `changed_by_name`, `changed_by`, `changed_at`, `created_at`, `updated_at`) VALUES
(1, 1, NULL, 'Diterima', 'Proposal hardfile diterima Admin loket.', 'Berkas fisik proposal telah diterima oleh Sekretariat CSR.', 1, 'Admin TJSL', NULL, '2026-12-07 01:47:39', '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(2, 2, 'Dalam Pemeriksaan', 'Perlu Perbaikan', 'RAB & foto fisik belum lengkap, dihubungi via WA.', 'Berkas memerlukan perbaikan / kelengkapan tambahan dari pengaju.', 1, 'Admin TJSL', NULL, '2026-12-07 01:47:39', '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(3, 3, 'Menunggu Pemeriksaan Manager', 'Disetujui Manager', 'Persetujuan berjenjang selesai. Kode pelacakan diterbitkan: TJSL-98214', 'Proposal telah disetujui untuk tahap survei lokasi lapangan.', 1, 'Admin TJSL', NULL, '2026-12-07 01:47:39', '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(4, 4, 'Surat Persetujuan', 'Pemeriksaan Berkas SPB', 'Surat Persetujuan terbit Rp30.000.000. Sedang verifikasi checklist SPB.', 'Penerbitan Surat Persetujuan Bantuan telah selesai, sedang verifikasi administrasi SPB.', 1, 'Admin TJSL', NULL, '2026-12-07 01:47:40', '2026-12-06 18:47:40', '2026-12-06 18:47:40'),
(5, 5, 'Menunggu Transfer', 'Transfer Terkonfirmasi', 'Dana bantuan Rp20.000.000 sukses ditransfer ke rekening BNI Madrasah.', 'Penyaluran dana bantuan telah selesai dan terkonfirmasi berhasil ditransfer.', 1, 'Admin TJSL', NULL, '2026-12-07 01:47:40', '2026-12-06 18:47:40', '2026-12-06 18:47:40');

-- --------------------------------------------------------

--
-- Table structure for table `proposal_surveys`
--

CREATE TABLE `proposal_surveys` (
  `id` bigint UNSIGNED NOT NULL,
  `proposal_id` bigint UNSIGNED NOT NULL,
  `putaran` int NOT NULL DEFAULT '1',
  `nama_petugas` varchar(150) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `jadwal` date DEFAULT NULL,
  `tanggal_pelaksanaan` date DEFAULT NULL,
  `hasil` text COLLATE utf8mb4_unicode_ci,
  `rekomendasi` text COLLATE utf8mb4_unicode_ci,
  `nominal_rekomendasi` decimal(18,2) NOT NULL DEFAULT '0.00',
  `path_bukti` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `recorded_by` bigint UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `proposal_surveys`
--

INSERT INTO `proposal_surveys` (`id`, `proposal_id`, `putaran`, `nama_petugas`, `jadwal`, `tanggal_pelaksanaan`, `hasil`, `rekomendasi`, `nominal_rekomendasi`, `path_bukti`, `recorded_by`, `created_at`, `updated_at`) VALUES
(1, 4, 1, 'Budi Santoso & Tim Lapangan', '2026-11-09', '2026-11-09', 'Kondisi tanggul memang terancam abrasi parah sepanjang 20 meter.', 'Bantuan sangat mendesak untuk bronjong kawat dan batu karang.', '30000000.00', '/images/survey_tanggul.jpg', NULL, '2026-12-06 18:47:39', '2026-12-06 18:47:39'),
(2, 5, 1, 'Dedi Iskandar', '2026-10-27', '2026-10-27', 'Madrasah memiliki 120 murid dengan laboratorium komputer yang belum memadai.', 'Rekomendasi bantuan penuh 4 unit PC.', '20000000.00', NULL, NULL, '2026-12-06 18:47:40', '2026-12-06 18:47:40');

-- --------------------------------------------------------

--
-- Table structure for table `scene_360`
--

CREATE TABLE `scene_360` (
  `id` bigint UNSIGNED NOT NULL,
  `wilayah_id` bigint UNSIGNED NOT NULL,
  `nama_scene` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `foto_panorama` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `default_pitch` double NOT NULL DEFAULT '0',
  `default_yaw` double NOT NULL DEFAULT '0',
  `default_hfov` double NOT NULL DEFAULT '100',
  `urutan` int NOT NULL DEFAULT '0',
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `scene_360`
--

INSERT INTO `scene_360` (`id`, `wilayah_id`, `nama_scene`, `slug`, `foto_panorama`, `default_pitch`, `default_yaw`, `default_hfov`, `urutan`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 1, 'Gerbang Utama Kawasan', 'gerbang-utama', 'https://pannellum.org/images/alma.jpg', 0, 0, 100, 1, 1, '2026-12-06 18:47:47', '2026-12-06 18:47:47'),
(2, 1, 'Sentra Produksi & Kebun Binaan', 'sentra-produksi', 'https://pannellum.org/images/cerro-toco-0.jpg', 0, 0, 100, 2, 1, '2026-12-06 18:47:47', '2026-12-06 18:47:47');

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` bigint UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_agent` text COLLATE utf8mb4_unicode_ci,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_activity` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `sistem_csr`
--

CREATE TABLE `sistem_csr` (
  `id` bigint UNSIGNED NOT NULL,
  `kode_sistem` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nama_sistem` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `badge_label` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'SISTEM DIGITAL CSR',
  `deskripsi` text COLLATE utf8mb4_unicode_ci,
  `gambar_cover` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `deskripsi_lengkap` longtext COLLATE utf8mb4_unicode_ci,
  `url_portal` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `fitur_keunggulan` json DEFAULT NULL,
  `logo_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `api_base_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `api_token_key` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `urutan` int NOT NULL DEFAULT '0',
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sistem_csr`
--

INSERT INTO `sistem_csr` (`id`, `kode_sistem`, `nama_sistem`, `badge_label`, `deskripsi`, `gambar_cover`, `deskripsi_lengkap`, `url_portal`, `fitur_keunggulan`, `logo_url`, `api_base_url`, `api_token_key`, `urutan`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'siminah', 'SiMinah', 'SIRKULARITAS MINYAK JELANTAH', 'Sistem Informasi Pengelolaan Minyak Jelantah Berbasis Komunitas dan Digitalisasi Bank Sampah.', 'https://www.pertamina.com/file/files/2025/05/publikasi-laporan-tahunan-hero-alt.webp', 'SiMinah (Sistem Informasi Minyak Jelantah) merupakan platform digital inovatif hasil kolaborasi CSR PT Pertamina Patra Niaga bersama Politeknik Caltex Riau.\n\nPlatform ini memfasilitasi sirkularitas ekonomi limbah minyak jelantah dari rumah tangga, pelaku UMKM kuliner, dan komunitas masyarakat pesisir di sekitar wilayah operasi Dumai. Melalui aplikasi SiMinah, masyarakat dapat mendaftarkan diri sebagai donatur, memantau jadwal penjemputan jeriken jelantah secara terjadwal, dan mengonversi sedekah jelantah menjadi tabungan lingkungan atau insentif bernilai ekonomis.\n\nMinyak jelantah yang terkumpul disalurkan secara bertanggung jawab ke rantai pasok industri pengolahan energi terbarukan (biofuel/biodiesel), sekaligus mencegah pencemaran saluran air tanah dan ekosistem perairan pesisir.', 'https://siminah.id', '[\"Pencatatan Donatur & Bank Jelantah Digital\", \"Tracking Logistik Penjemputan Jeriken Real-Time\", \"Konversi Saldo Sedekah & Tabungan Komunitas\", \"Kalkulator Reduksi Emisi Karbon Lingkungan\"]', '/images/logocsr.jpeg', 'https://api.siminah.example.com', NULL, 1, 1, '2026-12-06 18:47:23', '2026-12-06 18:47:23'),
(2, 'simon_plus', 'Simon+', 'MONITORING & EVALUASI TJSL', 'Sistem Monitoring dan Evaluasi Kinerja Ketercapaian Program CSR Terpadu.', 'https://www.pertamina.com/file/files/2025/05/publikasi-laporan-tahunan-hero-alt.webp', 'Simon+ (Sistem Monitoring dan Evaluasi CSR) adalah platform terintegrasi manajemen program Tanggung Jawab Sosial dan Lingkungan (TJSL) PT Pertamina Patra Niaga.\n\nSistem ini dirancang bersama Politeknik Caltex Riau untuk menyajikan transparansi data, memantau indikator capaian Social Return on Investment (SROI), serta mengukur efektivitas intervensi program pemberdayaan masyarakat di berbagai pilar (Pendidikan, Kesehatan, Lingkungan, dan Kemandirian Ekonomi).\n\nSimon+ memudahkan seluruh pemangku kepentingan dalam memvalidasi penerima manfaat, merekam progres fisik dan keuangan bantuan, serta menghasilkan laporan akuntabilitas keberlanjutan yang sesuai dengan standar ISO 26000 dan target SDGs.', 'https://simonplus.pertamina.com', '[\"Dashboard Executive Ketercapaian SDGs & ESG\", \"Kalkulasi Skor Dampak & SROI Terotomasi\", \"Verifikasi Multi-Layer Penerima Manfaat\", \"Ekspor Laporan Kinerja TJSL Standar ISO 26000\"]', '/images/Logo Pertamina Patra Niaga Horizontal.png', 'https://api.simonplus.example.com', NULL, 2, 1, '2026-12-06 18:47:23', '2026-12-06 18:47:23');

-- --------------------------------------------------------

--
-- Table structure for table `tjsl_programs`
--

CREATE TABLE `tjsl_programs` (
  `id` bigint UNSIGNED NOT NULL,
  `kategori` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'TJSL Terprogram',
  `tahun` smallint UNSIGNED NOT NULL DEFAULT '2026',
  `nama_program` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pic` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `nilai_anggaran` decimal(18,2) NOT NULL DEFAULT '0.00',
  `vendor` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `kegiatan` text COLLATE utf8mb4_unicode_ci,
  `tanggal_pencairan` date DEFAULT NULL,
  `link_dokumen` text COLLATE utf8mb4_unicode_ci,
  `created_by` bigint UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `tjsl_programs`
--

INSERT INTO `tjsl_programs` (`id`, `kategori`, `tahun`, `nama_program`, `pic`, `nilai_anggaran`, `vendor`, `kegiatan`, `tanggal_pencairan`, `link_dokumen`, `created_by`, `created_at`, `updated_at`) VALUES
(1, 'TJSL Terprogram', 2026, 'Program Pesisir', 'Iwed', '132350000.00', NULL, NULL, '2026-09-16', NULL, NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(2, 'TJSL Terprogram', 2026, 'Program Pertanian Lahan Gambut', 'Iwed', '179000000.00', NULL, NULL, '2026-10-03', NULL, NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(3, 'TJSL Terprogram', 2026, 'Program Edu-Agrowisata Buah Mekar Sejati', 'Seto', '100000000.00', NULL, NULL, '2026-09-24', NULL, NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(4, 'TJSL Terprogram', 2026, 'Program LENTERA (Layanan Nutrisi Terpadu untuk Ibu dan Anak Sejahtera)', 'Dinda', '70500000.00', NULL, NULL, '2026-09-26', NULL, NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(5, 'TJSL Terprogram', 2026, 'Program SERAMBI (Sejahtera Ekonomi Rakyat melalui Makanan Bergizi Inovatif)', 'Dinda', '98300000.00', NULL, NULL, '2026-09-07', NULL, NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(6, 'TJSL Terprogram', 2026, 'Program Pertanian Tuah Jaya', 'Dzaky', '165000000.00', NULL, NULL, '2026-09-21', NULL, NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(7, 'TJSL Terprogram', 2026, 'Program SATRIA (Sains Talenta Riset Anak Bangsa)', 'Dzaky', '104100000.00', NULL, NULL, NULL, NULL, NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(8, 'TJSL Terprogram', 2026, 'Gerak Lestari Pesisir dan Rimba', 'Imran', '95000000.00', NULL, NULL, '2026-09-17', NULL, NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(9, 'TJSL Terprogram', 2026, 'Green Laundry', 'Julian', '97200000.00', NULL, NULL, '2026-09-09', NULL, NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(10, 'TJSL Terprogram', 2026, 'Program SEPAKAT (Sistem Ekonomi Persampahan Kreatif dan Terintegrasi)', 'Farid', '121500000.00', NULL, NULL, NULL, NULL, NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(11, 'TJSL Tidak Terprogram', 2026, 'Revitalisasi Sarana dan Prasarana Umum', 'Gatra, Imran', '300000000.00', 'Koperasi', 'Bantuan Prasarana', NULL, NULL, NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(12, 'TJSL Tidak Terprogram', 2026, 'Penghidupan Berkelanjutan Buffer Zone', 'Audina, Julian', '200000000.00', 'LAMR Dumai', NULL, NULL, '2026_SOW & RAB Penghidupan Berkelanjutan Buffer Zone.docx', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(13, 'TJSL Tidak Terprogram', 2026, 'Persada (Pertamina Sehat untuk Dumai)', 'Naufal, Julian, Imran', '100000000.00', 'Koperasi', 'Senam, Cek Kesehatan (3kali/bulan)', NULL, NULL, NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(14, 'TJSL Tidak Terprogram', 2026, 'Community Talent Program', 'Seto, Zaki, Farid, Imran', '300000000.00', 'LPMK Tj. Palas', 'Pengadaan Bantuan Paket Belajar', NULL, NULL, NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(15, 'TJSL Tidak Terprogram', 2026, 'Brandan Berdaya', 'Zaki, Farid, Seto', '150000000.00', 'Koperasi', NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(16, 'TJSL Tidak Terprogram', 2026, 'Social Mapping', 'Iwed, Naufal', '200000000.00', 'YOSAE', NULL, NULL, 'https://docs.google.com/document/d/1_VH_KoXWVnjcg75F6WjEgwvNLc2mr47y/edit', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(17, 'TJSL Tidak Terprogram', 2026, 'Tanggap Kebencanaan', 'Julian, Audina', '100000000.00', 'Koperasi', NULL, NULL, 'https://docs.google.com/document/d/1dfx4Glqbcg0CfwZ--3W2B8U3PL3acAGP/edit?rtpof=true', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(18, 'TJSL Tidak Terprogram', 2026, 'Community Development Officer', 'Gatra', '1450000000.00', 'PTC', NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(19, 'TJSL Tidak Terprogram', 2026, 'Publikasi Nasional & Internasional', 'Gatra, Iwed', '44000000.00', 'YOSAE', NULL, NULL, 'https://drive.google.com/drive/u/0/folders/1WTwL4WG3akmSLeJwGoOIAxlyLXobwHis', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(20, 'TJSL Tidak Terprogram', 2026, 'Kajian Dampak Lingkungan', 'Gatra, Iwed, Khairi', '100000000.00', 'Lembaga Riset Ekologi/Koperasi', NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(21, 'Support', 2026, 'Pengecatan Kanstin dan Perbaikan Taman', 'Gatra', '299800000.00', NULL, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(22, 'Support', 2026, 'Dumai HARMONI', 'Julian', '598725000.00', 'Koperasi', NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(23, 'Support', 2026, 'Kebutuhan Dokumen Social Mapping 2026', NULL, '0.00', NULL, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(24, 'Support', 2026, 'Tanggap Kebencanaan 2026', NULL, '0.00', NULL, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(25, 'Support', 2026, 'Community Development Officer (5 Orang)', NULL, '0.00', NULL, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(26, 'Support', 2026, 'Publikasi Nasional dan Internasional', NULL, '0.00', NULL, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(27, 'Support', 2026, 'Kajian Dampak Lingkungan TJSL', NULL, '0.00', NULL, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06');

-- --------------------------------------------------------

--
-- Table structure for table `tjsl_program_steps`
--

CREATE TABLE `tjsl_program_steps` (
  `id` bigint UNSIGNED NOT NULL,
  `tjsl_program_id` bigint UNSIGNED NOT NULL,
  `workflow_step_id` bigint UNSIGNED NOT NULL,
  `is_completed` tinyint(1) NOT NULL DEFAULT '0',
  `completed_at` timestamp NULL DEFAULT NULL,
  `updated_by` bigint UNSIGNED DEFAULT NULL,
  `updated_by_name` varchar(150) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `catatan` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `tjsl_program_steps`
--

INSERT INTO `tjsl_program_steps` (`id`, `tjsl_program_id`, `workflow_step_id`, `is_completed`, `completed_at`, `updated_by`, `updated_by_name`, `catatan`, `created_at`, `updated_at`) VALUES
(1, 1, 1, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(2, 1, 2, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(3, 1, 3, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(4, 1, 4, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(5, 1, 5, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(6, 1, 6, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(7, 1, 7, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(8, 1, 8, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(9, 2, 1, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(10, 2, 2, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(11, 2, 3, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(12, 2, 4, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(13, 2, 5, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(14, 2, 6, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(15, 2, 7, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(16, 2, 8, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(17, 3, 1, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(18, 3, 2, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(19, 3, 3, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(20, 3, 4, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(21, 3, 5, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(22, 3, 6, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(23, 3, 7, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(24, 3, 8, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(25, 4, 1, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(26, 4, 2, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(27, 4, 3, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(28, 4, 4, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(29, 4, 5, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(30, 4, 6, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(31, 4, 7, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(32, 4, 8, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(33, 5, 1, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(34, 5, 2, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(35, 5, 3, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(36, 5, 4, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(37, 5, 5, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(38, 5, 6, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(39, 5, 7, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(40, 5, 8, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(41, 6, 1, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(42, 6, 2, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(43, 6, 3, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(44, 6, 4, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(45, 6, 5, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(46, 6, 6, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(47, 6, 7, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(48, 6, 8, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(49, 7, 1, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(50, 7, 2, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(51, 7, 3, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(52, 7, 4, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(53, 7, 5, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(54, 7, 6, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(55, 7, 7, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(56, 7, 8, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(57, 8, 1, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(58, 8, 2, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(59, 8, 3, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(60, 8, 4, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(61, 8, 5, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(62, 8, 6, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(63, 8, 7, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(64, 8, 8, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(65, 9, 1, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(66, 9, 2, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(67, 9, 3, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(68, 9, 4, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(69, 9, 5, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(70, 9, 6, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(71, 9, 7, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(72, 9, 8, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(73, 10, 1, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(74, 10, 2, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(75, 10, 3, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(76, 10, 4, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(77, 10, 5, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(78, 10, 6, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(79, 10, 7, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(80, 10, 8, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(81, 11, 1, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(82, 11, 2, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(83, 11, 3, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(84, 11, 4, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(85, 11, 5, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(86, 11, 6, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(87, 11, 7, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(88, 11, 8, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(89, 12, 1, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(90, 12, 2, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(91, 12, 3, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(92, 12, 4, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(93, 12, 5, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(94, 12, 6, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(95, 12, 7, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(96, 12, 8, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(97, 13, 1, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(98, 13, 2, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(99, 13, 3, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(100, 13, 4, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(101, 13, 5, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(102, 13, 6, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(103, 13, 7, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(104, 13, 8, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(105, 14, 1, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(106, 14, 2, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(107, 14, 3, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(108, 14, 4, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(109, 14, 5, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(110, 14, 6, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(111, 14, 7, 1, '2026-12-06 22:25:05', NULL, 'Seeder', NULL, '2026-12-06 22:25:05', '2026-12-06 22:25:05'),
(112, 14, 8, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(113, 15, 1, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(114, 15, 2, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(115, 15, 3, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(116, 15, 4, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(117, 15, 5, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(118, 15, 6, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(119, 15, 7, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(120, 15, 8, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(121, 16, 1, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(122, 16, 2, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(123, 16, 3, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(124, 16, 4, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(125, 16, 5, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(126, 16, 6, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(127, 16, 7, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(128, 16, 8, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(129, 17, 1, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(130, 17, 2, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(131, 17, 3, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(132, 17, 4, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(133, 17, 5, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(134, 17, 6, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(135, 17, 7, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(136, 17, 8, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(137, 18, 1, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(138, 18, 2, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(139, 18, 3, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(140, 18, 4, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(141, 18, 5, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(142, 18, 6, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(143, 18, 7, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(144, 18, 8, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(145, 19, 1, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(146, 19, 2, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(147, 19, 3, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(148, 19, 4, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(149, 19, 5, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(150, 19, 6, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(151, 19, 7, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(152, 19, 8, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(153, 20, 1, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(154, 20, 2, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(155, 20, 3, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(156, 20, 4, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(157, 20, 5, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(158, 20, 6, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(159, 20, 7, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(160, 20, 8, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(161, 21, 1, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(162, 21, 2, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(163, 21, 3, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(164, 21, 4, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(165, 21, 5, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(166, 21, 6, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(167, 21, 7, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(168, 21, 8, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(169, 22, 1, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(170, 22, 2, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(171, 22, 3, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(172, 22, 4, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(173, 22, 5, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(174, 22, 6, 1, '2026-12-06 22:25:06', NULL, 'Seeder', NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(175, 22, 7, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(176, 22, 8, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(177, 23, 1, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(178, 23, 2, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(179, 23, 3, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(180, 23, 4, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(181, 23, 5, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(182, 23, 6, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(183, 23, 7, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(184, 23, 8, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(185, 24, 1, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(186, 24, 2, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(187, 24, 3, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(188, 24, 4, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(189, 24, 5, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(190, 24, 6, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(191, 24, 7, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(192, 24, 8, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(193, 25, 1, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(194, 25, 2, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(195, 25, 3, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(196, 25, 4, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(197, 25, 5, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(198, 25, 6, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(199, 25, 7, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(200, 25, 8, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(201, 26, 1, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(202, 26, 2, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(203, 26, 3, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(204, 26, 4, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(205, 26, 5, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(206, 26, 6, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(207, 26, 7, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(208, 26, 8, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(209, 27, 1, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(210, 27, 2, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(211, 27, 3, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(212, 27, 4, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(213, 27, 5, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(214, 27, 6, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(215, 27, 7, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06'),
(216, 27, 8, 0, NULL, NULL, NULL, NULL, '2026-12-06 22:25:06', '2026-12-06 22:25:06');

-- --------------------------------------------------------

--
-- Table structure for table `transfer_orders`
--

CREATE TABLE `transfer_orders` (
  `id` bigint UNSIGNED NOT NULL,
  `proposal_id` bigint UNSIGNED NOT NULL,
  `nomor_spb` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tanggal_spb` date NOT NULL,
  `nominal` decimal(18,2) NOT NULL DEFAULT '0.00',
  `path_spb` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `gdrive_archived` tinyint(1) NOT NULL DEFAULT '0',
  `gdrive_reference` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `archived_at` timestamp NULL DEFAULT NULL,
  `issued_by` bigint UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `transfer_orders`
--

INSERT INTO `transfer_orders` (`id`, `proposal_id`, `nomor_spb`, `tanggal_spb`, `nominal`, `path_spb`, `gdrive_archived`, `gdrive_reference`, `archived_at`, `issued_by`, `created_at`, `updated_at`) VALUES
(1, 5, 'SPB/CSR-DUMAI/XI/2026/015', '2026-11-02', '20000000.00', NULL, 1, 'https://drive.google.com/drive/folders/pertamina-tjsl-koperasi-015', '2026-11-03 07:00:00', NULL, '2026-12-06 18:47:40', '2026-12-06 18:47:40');

-- --------------------------------------------------------

--
-- Table structure for table `transfer_records`
--

CREATE TABLE `transfer_records` (
  `id` bigint UNSIGNED NOT NULL,
  `transfer_order_id` bigint UNSIGNED NOT NULL,
  `status` enum('tertunda','gagal','terkonfirmasi') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'tertunda',
  `tanggal` date DEFAULT NULL,
  `nominal_aktual` decimal(18,2) NOT NULL DEFAULT '0.00',
  `referensi` varchar(150) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `path_bukti` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `catatan_kendala` text COLLATE utf8mb4_unicode_ci,
  `recorded_by` bigint UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `transfer_records`
--

INSERT INTO `transfer_records` (`id`, `transfer_order_id`, `status`, `tanggal`, `nominal_aktual`, `referensi`, `path_bukti`, `catatan_kendala`, `recorded_by`, `created_at`, `updated_at`) VALUES
(1, 1, 'terkonfirmasi', '2026-11-04', '20000000.00', 'TRF-BNI-9921820491', '/storage/transfers/bukti-trf-015.pdf', NULL, NULL, '2026-12-06 18:47:40', '2026-12-06 18:47:40');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint UNSIGNED NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'admin',
  `remember_token` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `created_by` bigint UNSIGNED DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `email_verified_at`, `password`, `role`, `remember_token`, `created_at`, `updated_at`, `created_by`, `is_active`) VALUES
(1, 'Super Admin CSR', 'admin@csr.pertamina.com', NULL, '$2y$12$higpLiR8IAZESxhenkhkH.03OFLOa7J0EB..RrnFjsXtCzlJ9Asdm', 'superadmin', NULL, '2026-12-06 18:47:21', '2026-12-06 18:47:21', NULL, 1),
(2, 'Admin TJSL Pertamina', 'admin.tjsl@pertamina.com', NULL, '$2y$12$wIjQOprZ0zmQmRM6wADTE.vPy3DgTzieUUJ2JbxfdYrKltOrzgvl.', 'admin_tjsl', NULL, '2026-12-06 18:47:22', '2026-12-06 18:47:22', NULL, 1),
(3, 'Bapak Manager / Atasan CSR', 'atasan@pertamina.com', NULL, '$2y$12$mvkct2R4nItJn0pJBMHIVeZ2wWNrKcwo6S2ik4/yBsv7b8fOa87By', 'atasan', NULL, '2026-12-06 18:47:23', '2026-12-06 18:47:23', NULL, 1);

-- --------------------------------------------------------

--
-- Table structure for table `user_tokens`
--

CREATE TABLE `user_tokens` (
  `id` bigint UNSIGNED NOT NULL,
  `user_id` bigint UNSIGNED NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'admin-token',
  `token` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `user_tokens`
--

INSERT INTO `user_tokens` (`id`, `user_id`, `name`, `token`, `last_used_at`, `expires_at`, `created_at`, `updated_at`) VALUES
(3, 2, 'browser-session', '31ff24f720bd89add4d78866b944b4005aa3347d20ceeb99a31484784bc04a5f', '2026-12-07 22:30:13', '2027-01-06 20:09:07', '2026-12-07 20:09:07', '2026-12-07 22:30:13'),
(4, 2, 'browser-session', '644efd4eb5d3804b5e8bfcd2205a84450a62bf50fa192460d023b27bbc195edb', '2026-12-07 22:13:11', '2027-01-06 21:35:54', '2026-12-07 21:35:54', '2026-12-07 22:13:11'),
(5, 2, 'browser-session', '9f5ba3891d8c5accc5e4a8124038b1177e0f8ad8ff03b109eadcd3a597817fa3', '2026-12-09 01:59:46', '2027-01-08 01:30:50', '2026-12-09 01:30:50', '2026-12-09 01:59:46'),
(7, 2, 'browser-session', '320efb4effb24ed8e7bc5ca52dac31c6e8c827128fcb18c04043e490e36b1a8e', '2026-12-14 20:25:58', '2027-01-13 19:59:40', '2026-12-14 19:59:40', '2026-12-14 20:25:58'),
(8, 2, 'browser-session', '4dbd1059be2ab7d08474c010c271c196b59d480cfb0197bfac64b873578f190c', '2026-12-14 20:50:45', '2027-01-13 20:10:00', '2026-12-14 20:10:00', '2026-12-14 20:50:45'),
(9, 3, 'browser-session', 'bd6c4b10dbfd1d3ca9c0b6c26b6520bc628847f01d44ce3b5b056b2405e7e76b', '2026-12-14 20:50:33', '2027-01-13 20:50:32', '2026-12-14 20:50:32', '2026-12-14 20:50:33');

-- --------------------------------------------------------

--
-- Table structure for table `visi_misi_csr`
--

CREATE TABLE `visi_misi_csr` (
  `id` bigint UNSIGNED NOT NULL,
  `eyebrow` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'VISI & MISI CSR',
  `judul_utama` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `deskripsi_pengantar` text COLLATE utf8mb4_unicode_ci,
  `visi` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `misi` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `logo_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `url_selengkapnya` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `visi_misi_csr`
--

INSERT INTO `visi_misi_csr` (`id`, `eyebrow`, `judul_utama`, `deskripsi_pengantar`, `visi`, `misi`, `logo_url`, `url_selengkapnya`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'VISI & MISI CSR', 'Mewujudkan Kemandirian dan Keberlanjutan Komunitas', 'Komitmen terpadu kami dalam memberdayakan masyarakat, mendorong ekonomi sirkular, dan menjaga kelestarian lingkungan melalui integrasi data digital yang transparan dan akuntabel.', 'Menjadi pionir pemberdayaan masyarakat dan pelestarian lingkungan hidup berkelanjutan yang menciptakan kemandirian sosial-ekonomi bagi generasi kini dan masa depan.', '1. Mendorong kemandirian ekonomi masyarakat melalui pelatihan keterampilan, penguatan UMKM, dan rantai pasok lokal.\n2. Mengakselerasi transisi hijau dan pengelolaan lingkungan hidup berbasis circular economy.\n3. Mengimplementasikan tata kelola program CSR yang adaptif, transparan, dan terukur berbasis teknologi pemetaan digital 360.', '/assets/images/csr-logo.png', '#program', 1, '2026-12-06 18:47:23', '2026-12-06 18:47:23');

-- --------------------------------------------------------

--
-- Table structure for table `wilayah_360`
--

CREATE TABLE `wilayah_360` (
  `id` bigint UNSIGNED NOT NULL,
  `nama_wilayah` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `deskripsi` text COLLATE utf8mb4_unicode_ci,
  `gambar_cover` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `lokasi_koordinat` varchar(150) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `initial_scene_id` bigint UNSIGNED DEFAULT NULL,
  `urutan` int NOT NULL DEFAULT '0',
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `wilayah_360`
--

INSERT INTO `wilayah_360` (`id`, `nama_wilayah`, `slug`, `deskripsi`, `gambar_cover`, `lokasi_koordinat`, `initial_scene_id`, `urutan`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'Mundam Jaya', 'mundam-jaya', 'Kawasan binaan program CSR terpadu PT Pertamina Patra Niaga di Kelurahan Mundam Jaya, Dumai, Riau.', 'https://www.pertamina.com/file/files/2025/05/publikasi-laporan-tahunan-hero-alt.webp', 'Dumai, Riau', 1, 1, 1, '2026-12-06 18:47:47', '2026-12-06 18:47:47');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `artikel_csr`
--
ALTER TABLE `artikel_csr`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `bantuan_csr`
--
ALTER TABLE `bantuan_csr`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_expiration_index` (`expiration`);

--
-- Indexes for table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_locks_expiration_index` (`expiration`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`),
  ADD KEY `failed_jobs_connection_queue_failed_at_index` (`connection`,`queue`,`failed_at`);

--
-- Indexes for table `hero_panorama_360`
--
ALTER TABLE `hero_panorama_360`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `hotspot_360`
--
ALTER TABLE `hotspot_360`
  ADD PRIMARY KEY (`id`),
  ADD KEY `hotspot_360_scene_id_foreign` (`scene_id`),
  ADD KEY `hotspot_360_target_scene_id_foreign` (`target_scene_id`),
  ADD KEY `hotspot_360_program_id_foreign` (`program_id`);

--
-- Indexes for table `internal_pics`
--
ALTER TABLE `internal_pics`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `internal_pics_nama_unique` (`nama`);

--
-- Indexes for table `internal_programs`
--
ALTER TABLE `internal_programs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `internal_programs_jenis_kelompok_tahun_index` (`jenis`,`kelompok`,`tahun`);

--
-- Indexes for table `internal_program_steps`
--
ALTER TABLE `internal_program_steps`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_program_workflow_step` (`internal_program_id`,`workflow_step_id`),
  ADD KEY `internal_program_steps_workflow_step_id_foreign` (`workflow_step_id`);

--
-- Indexes for table `internal_workflow_steps`
--
ALTER TABLE `internal_workflow_steps`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `internal_workflow_steps_jenis_kode_unique` (`jenis`,`kode`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indexes for table `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `kelompok_umkm`
--
ALTER TABLE `kelompok_umkm`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `kelompok_umkm_slug_unique` (`slug`),
  ADD KEY `kelompok_umkm_kecamatan_index` (`kecamatan`),
  ADD KEY `kelompok_umkm_is_active_index` (`is_active`);

--
-- Indexes for table `metrik_dampak_digital`
--
ALTER TABLE `metrik_dampak_digital`
  ADD PRIMARY KEY (`id`),
  ADD KEY `metrik_dampak_digital_sistem_csr_id_foreign` (`sistem_csr_id`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `page_heroes`
--
ALTER TABLE `page_heroes`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `page_heroes_page_key_unique` (`page_key`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `produk_umkm`
--
ALTER TABLE `produk_umkm`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `produk_umkm_slug_unique` (`slug`),
  ADD KEY `produk_umkm_kelompok_umkm_id_is_tersedia_index` (`kelompok_umkm_id`,`is_tersedia`),
  ADD KEY `produk_umkm_kategori_index` (`kategori`),
  ADD KEY `produk_umkm_harga_index` (`harga`);

--
-- Indexes for table `program_csr`
--
ALTER TABLE `program_csr`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `program_csr_slug_unique` (`slug`);

--
-- Indexes for table `proposals`
--
ALTER TABLE `proposals`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `proposals_nomor_agenda_unique` (`nomor_agenda`),
  ADD UNIQUE KEY `proposals_kode_pelacakan_unique` (`kode_pelacakan`);

--
-- Indexes for table `proposal_approvals`
--
ALTER TABLE `proposal_approvals`
  ADD PRIMARY KEY (`id`),
  ADD KEY `proposal_approvals_proposal_id_foreign` (`proposal_id`);

--
-- Indexes for table `proposal_initial_requirements`
--
ALTER TABLE `proposal_initial_requirements`
  ADD PRIMARY KEY (`id`),
  ADD KEY `proposal_initial_requirements_proposal_id_foreign` (`proposal_id`);

--
-- Indexes for table `proposal_pre_survey_decisions`
--
ALTER TABLE `proposal_pre_survey_decisions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `proposal_pre_survey_decisions_proposal_id_foreign` (`proposal_id`);

--
-- Indexes for table `proposal_spb_requirements`
--
ALTER TABLE `proposal_spb_requirements`
  ADD PRIMARY KEY (`id`),
  ADD KEY `proposal_spb_requirements_proposal_id_foreign` (`proposal_id`);

--
-- Indexes for table `proposal_status_histories`
--
ALTER TABLE `proposal_status_histories`
  ADD PRIMARY KEY (`id`),
  ADD KEY `proposal_status_histories_proposal_id_foreign` (`proposal_id`);

--
-- Indexes for table `proposal_surveys`
--
ALTER TABLE `proposal_surveys`
  ADD PRIMARY KEY (`id`),
  ADD KEY `proposal_surveys_proposal_id_foreign` (`proposal_id`);

--
-- Indexes for table `scene_360`
--
ALTER TABLE `scene_360`
  ADD PRIMARY KEY (`id`),
  ADD KEY `scene_360_wilayah_id_foreign` (`wilayah_id`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indexes for table `sistem_csr`
--
ALTER TABLE `sistem_csr`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `sistem_csr_kode_sistem_unique` (`kode_sistem`);

--
-- Indexes for table `tjsl_programs`
--
ALTER TABLE `tjsl_programs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `tjsl_programs_kategori_tahun_index` (`kategori`,`tahun`);

--
-- Indexes for table `tjsl_program_steps`
--
ALTER TABLE `tjsl_program_steps`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `tjsl_program_steps_tjsl_program_id_workflow_step_id_unique` (`tjsl_program_id`,`workflow_step_id`),
  ADD KEY `tjsl_program_steps_workflow_step_id_foreign` (`workflow_step_id`);

--
-- Indexes for table `transfer_orders`
--
ALTER TABLE `transfer_orders`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `transfer_orders_nomor_spb_unique` (`nomor_spb`),
  ADD KEY `transfer_orders_proposal_id_foreign` (`proposal_id`);

--
-- Indexes for table `transfer_records`
--
ALTER TABLE `transfer_records`
  ADD PRIMARY KEY (`id`),
  ADD KEY `transfer_records_transfer_order_id_foreign` (`transfer_order_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`),
  ADD KEY `users_created_by_foreign` (`created_by`);

--
-- Indexes for table `user_tokens`
--
ALTER TABLE `user_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `user_tokens_token_unique` (`token`),
  ADD KEY `user_tokens_user_id_token_index` (`user_id`,`token`);

--
-- Indexes for table `visi_misi_csr`
--
ALTER TABLE `visi_misi_csr`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `wilayah_360`
--
ALTER TABLE `wilayah_360`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `wilayah_360_slug_unique` (`slug`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `artikel_csr`
--
ALTER TABLE `artikel_csr`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `bantuan_csr`
--
ALTER TABLE `bantuan_csr`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `hero_panorama_360`
--
ALTER TABLE `hero_panorama_360`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `hotspot_360`
--
ALTER TABLE `hotspot_360`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `internal_pics`
--
ALTER TABLE `internal_pics`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `internal_programs`
--
ALTER TABLE `internal_programs`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=29;

--
-- AUTO_INCREMENT for table `internal_program_steps`
--
ALTER TABLE `internal_program_steps`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=225;

--
-- AUTO_INCREMENT for table `internal_workflow_steps`
--
ALTER TABLE `internal_workflow_steps`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `kelompok_umkm`
--
ALTER TABLE `kelompok_umkm`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `metrik_dampak_digital`
--
ALTER TABLE `metrik_dampak_digital`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=26;

--
-- AUTO_INCREMENT for table `page_heroes`
--
ALTER TABLE `page_heroes`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `produk_umkm`
--
ALTER TABLE `produk_umkm`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `program_csr`
--
ALTER TABLE `program_csr`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `proposals`
--
ALTER TABLE `proposals`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `proposal_approvals`
--
ALTER TABLE `proposal_approvals`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `proposal_initial_requirements`
--
ALTER TABLE `proposal_initial_requirements`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=26;

--
-- AUTO_INCREMENT for table `proposal_pre_survey_decisions`
--
ALTER TABLE `proposal_pre_survey_decisions`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `proposal_spb_requirements`
--
ALTER TABLE `proposal_spb_requirements`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT for table `proposal_status_histories`
--
ALTER TABLE `proposal_status_histories`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `proposal_surveys`
--
ALTER TABLE `proposal_surveys`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `scene_360`
--
ALTER TABLE `scene_360`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `sistem_csr`
--
ALTER TABLE `sistem_csr`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `tjsl_programs`
--
ALTER TABLE `tjsl_programs`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=28;

--
-- AUTO_INCREMENT for table `tjsl_program_steps`
--
ALTER TABLE `tjsl_program_steps`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=217;

--
-- AUTO_INCREMENT for table `transfer_orders`
--
ALTER TABLE `transfer_orders`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `transfer_records`
--
ALTER TABLE `transfer_records`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `user_tokens`
--
ALTER TABLE `user_tokens`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `visi_misi_csr`
--
ALTER TABLE `visi_misi_csr`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `wilayah_360`
--
ALTER TABLE `wilayah_360`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `hotspot_360`
--
ALTER TABLE `hotspot_360`
  ADD CONSTRAINT `hotspot_360_program_id_foreign` FOREIGN KEY (`program_id`) REFERENCES `program_csr` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `hotspot_360_scene_id_foreign` FOREIGN KEY (`scene_id`) REFERENCES `scene_360` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `hotspot_360_target_scene_id_foreign` FOREIGN KEY (`target_scene_id`) REFERENCES `scene_360` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `internal_program_steps`
--
ALTER TABLE `internal_program_steps`
  ADD CONSTRAINT `internal_program_steps_internal_program_id_foreign` FOREIGN KEY (`internal_program_id`) REFERENCES `internal_programs` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `internal_program_steps_workflow_step_id_foreign` FOREIGN KEY (`workflow_step_id`) REFERENCES `internal_workflow_steps` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `metrik_dampak_digital`
--
ALTER TABLE `metrik_dampak_digital`
  ADD CONSTRAINT `metrik_dampak_digital_sistem_csr_id_foreign` FOREIGN KEY (`sistem_csr_id`) REFERENCES `sistem_csr` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `produk_umkm`
--
ALTER TABLE `produk_umkm`
  ADD CONSTRAINT `produk_umkm_kelompok_umkm_id_foreign` FOREIGN KEY (`kelompok_umkm_id`) REFERENCES `kelompok_umkm` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `proposal_approvals`
--
ALTER TABLE `proposal_approvals`
  ADD CONSTRAINT `proposal_approvals_proposal_id_foreign` FOREIGN KEY (`proposal_id`) REFERENCES `proposals` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `proposal_initial_requirements`
--
ALTER TABLE `proposal_initial_requirements`
  ADD CONSTRAINT `proposal_initial_requirements_proposal_id_foreign` FOREIGN KEY (`proposal_id`) REFERENCES `proposals` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `proposal_pre_survey_decisions`
--
ALTER TABLE `proposal_pre_survey_decisions`
  ADD CONSTRAINT `proposal_pre_survey_decisions_proposal_id_foreign` FOREIGN KEY (`proposal_id`) REFERENCES `proposals` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `proposal_spb_requirements`
--
ALTER TABLE `proposal_spb_requirements`
  ADD CONSTRAINT `proposal_spb_requirements_proposal_id_foreign` FOREIGN KEY (`proposal_id`) REFERENCES `proposals` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `proposal_status_histories`
--
ALTER TABLE `proposal_status_histories`
  ADD CONSTRAINT `proposal_status_histories_proposal_id_foreign` FOREIGN KEY (`proposal_id`) REFERENCES `proposals` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `proposal_surveys`
--
ALTER TABLE `proposal_surveys`
  ADD CONSTRAINT `proposal_surveys_proposal_id_foreign` FOREIGN KEY (`proposal_id`) REFERENCES `proposals` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `scene_360`
--
ALTER TABLE `scene_360`
  ADD CONSTRAINT `scene_360_wilayah_id_foreign` FOREIGN KEY (`wilayah_id`) REFERENCES `wilayah_360` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `tjsl_program_steps`
--
ALTER TABLE `tjsl_program_steps`
  ADD CONSTRAINT `tjsl_program_steps_tjsl_program_id_foreign` FOREIGN KEY (`tjsl_program_id`) REFERENCES `tjsl_programs` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `tjsl_program_steps_workflow_step_id_foreign` FOREIGN KEY (`workflow_step_id`) REFERENCES `internal_workflow_steps` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `transfer_orders`
--
ALTER TABLE `transfer_orders`
  ADD CONSTRAINT `transfer_orders_proposal_id_foreign` FOREIGN KEY (`proposal_id`) REFERENCES `proposals` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `transfer_records`
--
ALTER TABLE `transfer_records`
  ADD CONSTRAINT `transfer_records_transfer_order_id_foreign` FOREIGN KEY (`transfer_order_id`) REFERENCES `transfer_orders` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `users_created_by_foreign` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `user_tokens`
--
ALTER TABLE `user_tokens`
  ADD CONSTRAINT `user_tokens_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
