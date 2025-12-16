-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 16, 2025 at 05:57 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `uts3`
--

-- --------------------------------------------------------

--
-- Table structure for table `absensi`
--

CREATE TABLE `absensi` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `karyawan_id` bigint(20) UNSIGNED NOT NULL,
  `tanggal` date NOT NULL,
  `waktu_masuk` time DEFAULT NULL,
  `waktu_keluar` time DEFAULT NULL,
  `status_absensi` enum('hadir','izin','sakit','alpha') NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cuti`
--

CREATE TABLE `cuti` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `karyawan_id` bigint(20) UNSIGNED NOT NULL,
  `tanggal_mulai` date NOT NULL,
  `tanggal_selesai` date NOT NULL,
  `jenis_cuti` varchar(50) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `cuti`
--

INSERT INTO `cuti` (`id`, `karyawan_id`, `tanggal_mulai`, `tanggal_selesai`, `jenis_cuti`, `created_at`, `updated_at`) VALUES
(11, 12, '2024-12-01', '2024-12-31', 'Cuti Sebulan', '2024-12-03 01:41:06', '2024-12-03 01:41:06');

-- --------------------------------------------------------

--
-- Table structure for table `departemen`
--

CREATE TABLE `departemen` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `nama_departemen` varchar(100) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `departemen`
--

INSERT INTO `departemen` (`id`, `nama_departemen`, `created_at`, `updated_at`) VALUES
(8, 'Keuangan', '2024-12-02 10:34:55', '2024-12-02 10:34:55'),
(9, 'Sumber Daya Manusia', '2024-12-02 10:35:02', '2024-12-03 02:47:07'),
(10, 'Teknologi Informasi', '2024-12-02 10:35:13', '2024-12-02 10:35:13'),
(11, 'Pemasaran', '2024-12-02 10:35:19', '2024-12-02 10:35:19'),
(12, 'Operasional', '2024-12-02 10:35:33', '2024-12-02 10:35:33');

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `gaji`
--

CREATE TABLE `gaji` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `karyawan_id` bigint(20) UNSIGNED NOT NULL,
  `bulan` varchar(10) NOT NULL,
  `gaji_pokok` decimal(10,2) NOT NULL,
  `tunjangan` decimal(10,2) DEFAULT NULL,
  `potongan` decimal(10,2) DEFAULT NULL,
  `total_gaji` decimal(10,2) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `gaji`
--

INSERT INTO `gaji` (`id`, `karyawan_id`, `bulan`, `gaji_pokok`, `tunjangan`, `potongan`, `total_gaji`, `created_at`, `updated_at`) VALUES
(15, 10, 'Desember', 4500000.00, 800000.00, 4000000.00, 1300000.00, '2024-12-02 13:20:32', '2024-12-02 13:20:32'),
(16, 11, 'November', 7000000.00, 1200000.00, 700000.00, 7500000.00, '2024-12-02 13:21:18', '2024-12-02 13:21:18'),
(17, 12, 'Okober', 6000000.00, 1500000.00, 600000.00, 6900000.00, '2024-12-02 13:21:43', '2024-12-02 13:21:43'),
(18, 13, 'September', 4000000.00, 600000.00, 300000.00, 4300000.00, '2024-12-02 13:22:29', '2024-12-02 13:22:29'),
(19, 14, 'Agustus', 5500000.00, 1000000.00, 500000.00, 6000000.00, '2024-12-02 13:23:20', '2024-12-02 13:23:20'),
(20, 15, 'Juli', 4500000.00, 700000.00, 350000.00, 4850000.00, '2024-12-02 13:23:41', '2024-12-02 13:23:41'),
(22, 17, 'Mei', 5200000.00, 1100000.00, 450000.00, 5850000.00, '2024-12-02 13:25:50', '2024-12-02 13:25:50'),
(23, 18, 'April', 6000000.00, 1500000.00, 600000.00, 6900000.00, '2024-12-02 13:26:45', '2024-12-02 13:26:45');

-- --------------------------------------------------------

--
-- Table structure for table `jabatan`
--

CREATE TABLE `jabatan` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `nama_jabatan` varchar(100) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `jabatan`
--

INSERT INTO `jabatan` (`id`, `nama_jabatan`, `created_at`, `updated_at`) VALUES
(7, 'Manajer', '2024-12-02 10:54:15', '2024-12-02 10:54:15'),
(8, 'Staff Administrasi', '2024-12-02 10:54:22', '2024-12-02 10:54:22'),
(9, 'Programmer', '2024-12-02 10:54:26', '2024-12-02 10:54:26'),
(10, 'Marketing', '2024-12-02 10:54:31', '2024-12-02 10:54:31'),
(11, 'Customer Service', '2024-12-02 10:54:40', '2024-12-02 10:54:40');

-- --------------------------------------------------------

--
-- Table structure for table `karyawan`
--

CREATE TABLE `karyawan` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `nama_lengkap` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `nomor_telepon` varchar(15) DEFAULT NULL,
  `tanggal_lahir` date DEFAULT NULL,
  `alamat` text DEFAULT NULL,
  `tanggal_masuk` date NOT NULL,
  `departemen_id` bigint(20) UNSIGNED NOT NULL,
  `jabatan_id` bigint(20) UNSIGNED NOT NULL,
  `status` enum('aktif','nonaktif') NOT NULL DEFAULT 'aktif',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `karyawan`
--

INSERT INTO `karyawan` (`id`, `nama_lengkap`, `email`, `nomor_telepon`, `tanggal_lahir`, `alamat`, `tanggal_masuk`, `departemen_id`, `jabatan_id`, `status`, `created_at`, `updated_at`) VALUES
(9, 'Agus Santoso', 'santosoagus@gmail.com', '081234567890', '1990-12-03', 'Jalan Merdeka No.11', '2015-06-18', 11, 7, 'aktif', '2024-12-02 10:59:09', '2024-12-02 10:59:09'),
(10, 'Budi Prasetyo', 'prasetyobudi@gmail.com', '082134567890', '1988-08-11', 'Jalan Pahlawan No. 20', '2017-07-19', 8, 8, 'aktif', '2024-12-02 11:09:14', '2024-12-02 11:09:14'),
(11, 'Citra Dewi', 'dewicitra@gmail.com', '083123456789', '1991-08-03', 'Jalan Panglima Sudirman No.15', '2018-07-15', 10, 11, 'nonaktif', '2024-12-02 11:11:35', '2024-12-03 01:38:58'),
(12, 'Dedi Pranata', 'pranatadedi@gmail.com', '084123456789', '1985-10-09', 'Jalan Kebon Sari No. 07', '2018-12-26', 12, 10, 'aktif', '2024-12-02 12:58:38', '2024-12-03 02:44:04'),
(13, 'Evi Susanti', 'susantievi@gmail.com', '085123456789', '1993-01-13', 'Jalan Pramuka No. 18', '2016-05-23', 9, 9, 'aktif', '2024-12-02 13:03:37', '2024-12-03 02:44:15'),
(14, 'Galih Pratama', 'pratamagalih@gmail.com', '086123456789', '1993-06-16', 'Jalan Maharani No. 12', '2018-01-25', 11, 11, 'nonaktif', '2024-12-02 13:06:00', '2024-12-03 02:51:49'),
(15, 'Hani Lestari', 'lestarihani@gmail.com', '089123456789', '1995-09-05', 'Jalan Merpati No. 33', '2017-06-04', 8, 11, 'aktif', '2024-12-02 13:08:09', '2024-12-02 13:08:09'),
(16, 'Irfan Saputra', 'saputrairfan@gmail.com', '089712345678', '1994-08-03', 'Jalan Cendana No.17', '2014-07-24', 9, 9, 'aktif', '2024-12-02 13:09:40', '2024-12-02 13:09:40'),
(17, 'Joko Santoso', 'santosojoko@gmail.com', '087612345678', '1997-05-10', 'Jalan Mawar No. 19', '2009-07-16', 10, 7, 'aktif', '2024-12-02 13:13:22', '2024-12-02 13:13:22'),
(18, 'Amira Safitri', 'safitriamira@gmail.com', '089578102541', '1986-08-02', 'Jalan Kenari No. 15', '2022-12-07', 8, 7, 'aktif', '2024-12-02 13:17:40', '2024-12-02 13:17:40'),
(19, 'Shaifana Humaira', 'humairashaifana@gmail.com', '089615298745', '1995-06-18', 'Jalan Mangkubumi No. 22', '2020-08-11', 10, 9, 'aktif', '2024-12-02 15:37:26', '2024-12-03 02:43:27'),
(20, 'Nia Amalia', 'amaliania@gmail.com', '085278106253', '1997-07-07', 'Jalan Bahari No. 43', '2016-05-04', 8, 10, 'aktif', '2024-12-02 16:03:10', '2024-12-03 02:51:31');

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '2014_10_12_000000_create_users_table', 1),
(2, '2014_10_12_100000_create_password_reset_tokens_table', 1),
(3, '2019_08_19_000000_create_failed_jobs_table', 1),
(4, '2019_12_14_000001_create_personal_access_tokens_table', 1),
(5, '2024_10_14_235339_create_departemen_table', 1),
(6, '2024_10_14_235357_create_jabatan_table', 1),
(7, '2024_10_14_235405_create_karyawan_table', 1),
(8, '2024_10_14_235413_create_gaji_table', 1),
(9, '2024_10_14_235421_create_absensi_table', 1),
(10, '2024_12_02_123537_create_cuti_table', 2),
(11, '2024_12_02_133714_create_cuti_table', 3);

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `personal_access_tokens`
--

CREATE TABLE `personal_access_tokens` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `tokenable_type` varchar(255) NOT NULL,
  `tokenable_id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `token` varchar(64) NOT NULL,
  `abilities` text DEFAULT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `absensi`
--
ALTER TABLE `absensi`
  ADD PRIMARY KEY (`id`),
  ADD KEY `absensi_karyawan_id_foreign` (`karyawan_id`);

--
-- Indexes for table `cuti`
--
ALTER TABLE `cuti`
  ADD PRIMARY KEY (`id`),
  ADD KEY `cuti_karyawan_id_foreign` (`karyawan_id`);

--
-- Indexes for table `departemen`
--
ALTER TABLE `departemen`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indexes for table `gaji`
--
ALTER TABLE `gaji`
  ADD PRIMARY KEY (`id`),
  ADD KEY `gaji_karyawan_id_foreign` (`karyawan_id`);

--
-- Indexes for table `jabatan`
--
ALTER TABLE `jabatan`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `karyawan`
--
ALTER TABLE `karyawan`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `karyawan_email_unique` (`email`),
  ADD KEY `karyawan_departemen_id_foreign` (`departemen_id`),
  ADD KEY `karyawan_jabatan_id_foreign` (`jabatan_id`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  ADD KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `absensi`
--
ALTER TABLE `absensi`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=56;

--
-- AUTO_INCREMENT for table `cuti`
--
ALTER TABLE `cuti`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `departemen`
--
ALTER TABLE `departemen`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `gaji`
--
ALTER TABLE `gaji`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=24;

--
-- AUTO_INCREMENT for table `jabatan`
--
ALTER TABLE `jabatan`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `karyawan`
--
ALTER TABLE `karyawan`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `absensi`
--
ALTER TABLE `absensi`
  ADD CONSTRAINT `absensi_karyawan_id_foreign` FOREIGN KEY (`karyawan_id`) REFERENCES `karyawan` (`id`);

--
-- Constraints for table `cuti`
--
ALTER TABLE `cuti`
  ADD CONSTRAINT `cuti_karyawan_id_foreign` FOREIGN KEY (`karyawan_id`) REFERENCES `karyawan` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `gaji`
--
ALTER TABLE `gaji`
  ADD CONSTRAINT `gaji_karyawan_id_foreign` FOREIGN KEY (`karyawan_id`) REFERENCES `karyawan` (`id`);

--
-- Constraints for table `karyawan`
--
ALTER TABLE `karyawan`
  ADD CONSTRAINT `karyawan_departemen_id_foreign` FOREIGN KEY (`departemen_id`) REFERENCES `departemen` (`id`),
  ADD CONSTRAINT `karyawan_jabatan_id_foreign` FOREIGN KEY (`jabatan_id`) REFERENCES `jabatan` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
