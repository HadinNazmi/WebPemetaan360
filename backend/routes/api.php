<?php

use App\Http\Controllers\Api\AdminContentController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\InternalPicController;
use App\Http\Controllers\Api\InternalProgramController;
use App\Http\Controllers\Api\PageHeroController;
use App\Http\Controllers\Api\PublicContentController;
use App\Http\Controllers\Api\TjslAdminController;
use App\Http\Controllers\Api\Tour360AdminController;
use App\Http\Controllers\Api\Tour360PublicController;
use App\Http\Controllers\Api\UmkmAdminController;
use App\Http\Controllers\Api\UmkmPublicController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Public API Routes (Frontend Web Pemetaan 360)
|--------------------------------------------------------------------------
*/

Route::prefix('v1')->group(function () {
    // Bundle semua data halaman beranda dalam 1 request
    Route::get('/home', [PublicContentController::class, 'getHomeBundle']);

    // Endpoint per modul / seksi publik
    Route::get('/visi-misi', [PublicContentController::class, 'getVisiMisi']);
    Route::get('/metrik-dampak', [PublicContentController::class, 'getMetrikDampak']);
    Route::get('/sistem-csr', [PublicContentController::class, 'getSistemList']);
    Route::get('/sistem-csr/{slug}', [PublicContentController::class, 'getSistemDetail']);
    Route::get('/program', [PublicContentController::class, 'getProgram']);
    Route::get('/program/{slug}', [PublicContentController::class, 'getProgramDetail']);
    Route::get('/bantuan', [PublicContentController::class, 'getBantuan']);
    Route::get('/artikel', [PublicContentController::class, 'getArtikel']);
    Route::get('/proposal/{nomor}', [TjslAdminController::class, 'publicTrackProposal']);
    Route::post('/proposal/track', [TjslAdminController::class, 'publicTrackProposal']);

    // Virtual Tour 360 Public API
    Route::get('/tour-360', [Tour360PublicController::class, 'getWilayahList']);
    Route::get('/tour-360-hero', [Tour360PublicController::class, 'getHeroPanorama']);
    Route::get('/tour-360/{slug}', [Tour360PublicController::class, 'getTourDetail']);

    // UMKM Binaan CSR Public API
    Route::get('/umkm/produk', [UmkmPublicController::class, 'getProduk']);
    Route::get('/umkm/kelompok', [UmkmPublicController::class, 'getKelompok']);
    Route::get('/umkm/kelompok/{slug}', [UmkmPublicController::class, 'getKelompokDetail']);
    Route::get('/umkm/kategori-meta', [UmkmPublicController::class, 'getKategoriMeta']);

    // Page Heroes Public API
    Route::get('/page-heroes', [PageHeroController::class, 'index']);
    Route::get('/page-heroes/{pageKey}', [PageHeroController::class, 'show']);

    // ==========================================
    // Auth Routes (Login Admin CMS)
    // ==========================================
    Route::post('/login', [AuthController::class, 'login']);

    // ==========================================
    // Admin CRUD Routes (CMS Dashboard Terproteksi)
    // ==========================================
    Route::prefix('admin')->middleware('auth.admin')->group(function () {
        // Auth Session & Profile (Dapat diakses semua akun admin terautentikasi)
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::get('/me', [AuthController::class, 'me']);
        Route::post('/upload', [AdminContentController::class, 'uploadImage']);

        // ==========================================
        // KHUSUS ROLE ADMIN CSR & SUPERADMIN
        // ==========================================
        Route::middleware('role:superadmin,admin')->group(function () {
            // Overview Stats
            Route::get('/stats', [AdminContentController::class, 'getDashboardStats']);

            // 1. Hero & Visi Misi
            Route::get('/visi-misi', [AdminContentController::class, 'getVisiMisi']);
            Route::post('/visi-misi', [AdminContentController::class, 'updateVisiMisi']);

            // 2. Metrik Dampak Digital & Profil Sistem CSR
            Route::get('/metrik-dampak', [AdminContentController::class, 'getMetrikDampak']);
            Route::post('/metrik-dampak', [AdminContentController::class, 'storeMetrikDampak']);
            Route::put('/metrik-dampak/{id}', [AdminContentController::class, 'updateMetrikDampak']);
            Route::delete('/metrik-dampak/{id}', [AdminContentController::class, 'deleteMetrikDampak']);
            Route::get('/sistem-csr', [AdminContentController::class, 'getSistemCsr']);
            Route::put('/sistem-csr/{id}', [AdminContentController::class, 'updateSistemCsr']);

            // 3. Program Unggulan CSR
            Route::get('/program', [AdminContentController::class, 'getPrograms']);
            Route::post('/program', [AdminContentController::class, 'storeProgram']);
            Route::put('/program/{id}', [AdminContentController::class, 'updateProgram']);
            Route::delete('/program/{id}', [AdminContentController::class, 'deleteProgram']);

            // 4. Penyaluran Bantuan CSR
            Route::get('/bantuan', [AdminContentController::class, 'getBantuan']);
            Route::post('/bantuan', [AdminContentController::class, 'storeBantuan']);
            Route::put('/bantuan/{id}', [AdminContentController::class, 'updateBantuan']);
            Route::delete('/bantuan/{id}', [AdminContentController::class, 'deleteBantuan']);

            // 5. Artikel & Publikasi Media
            Route::get('/artikel', [AdminContentController::class, 'getArtikel']);
            Route::post('/artikel', [AdminContentController::class, 'storeArtikel']);
            Route::put('/artikel/{id}', [AdminContentController::class, 'updateArtikel']);
            Route::delete('/artikel/{id}', [AdminContentController::class, 'deleteArtikel']);

            // 6. Kelola Pengguna Admin
            Route::get('/users', [AuthController::class, 'getUsers']);
            Route::post('/users', [AuthController::class, 'storeUser']);
            Route::delete('/users/{id}', [AuthController::class, 'deleteUser']);

            // 8. Virtual Tour 360 Admin
            Route::prefix('tour-360')->group(function () {
                Route::post('/upload', [Tour360AdminController::class, 'uploadMedia']);
                Route::get('/hero', [Tour360AdminController::class, 'getHeroSettings']);
                Route::put('/hero', [Tour360AdminController::class, 'updateHeroSettings']);
                Route::get('/wilayah', [Tour360AdminController::class, 'listWilayah']);
                Route::post('/wilayah', [Tour360AdminController::class, 'storeWilayah']);
                Route::get('/wilayah/{id}', [Tour360AdminController::class, 'showWilayah']);
                Route::put('/wilayah/{id}', [Tour360AdminController::class, 'updateWilayah']);
                Route::delete('/wilayah/{id}', [Tour360AdminController::class, 'destroyWilayah']);
                Route::get('/wilayah/{wilayahId}/scenes', [Tour360AdminController::class, 'listScenes']);
                Route::post('/wilayah/{wilayahId}/scenes', [Tour360AdminController::class, 'storeScene']);
                Route::get('/scenes/{id}', [Tour360AdminController::class, 'showScene']);
                Route::put('/scenes/{id}', [Tour360AdminController::class, 'updateScene']);
                Route::delete('/scenes/{id}', [Tour360AdminController::class, 'destroyScene']);
                Route::post('/scenes/{id}/set-initial', [Tour360AdminController::class, 'setInitialScene']);
                Route::get('/scenes/{sceneId}/hotspots', [Tour360AdminController::class, 'listHotspots']);
                Route::post('/scenes/{sceneId}/hotspots', [Tour360AdminController::class, 'storeHotspot']);
                Route::put('/hotspots/{id}', [Tour360AdminController::class, 'updateHotspot']);
                Route::delete('/hotspots/{id}', [Tour360AdminController::class, 'destroyHotspot']);
            });

            // 9. Kelola UMKM & Produk
            Route::prefix('umkm')->group(function () {
                Route::get('/kelompok', [UmkmAdminController::class, 'getKelompokList']);
                Route::post('/kelompok', [UmkmAdminController::class, 'storeKelompok']);
                Route::put('/kelompok/{id}', [UmkmAdminController::class, 'updateKelompok']);
                Route::delete('/kelompok/{id}', [UmkmAdminController::class, 'deleteKelompok']);
                Route::get('/produk', [UmkmAdminController::class, 'getProdukList']);
                Route::post('/produk', [UmkmAdminController::class, 'storeProduk']);
                Route::put('/produk/{id}', [UmkmAdminController::class, 'updateProduk']);
                Route::delete('/produk/{id}', [UmkmAdminController::class, 'deleteProduk']);
            });
        });

        // ==========================================
        // KHUSUS ROLE ADMIN TJSL & ATASAN (Sistem Informasi TJSL PRD v2.4)
        // ==========================================
        Route::prefix('tjsl')->middleware('role:admin_tjsl,atasan,atasan_tjsl,superadmin')->group(function () {
            // Dashboard Overview Non Program & Monitoring (Akses Baca: Admin & Atasan)
            Route::get('/stats', [TjslAdminController::class, 'getDashboardStats']);
            Route::get('/proposals', [TjslAdminController::class, 'getProposals']);
            Route::get('/proposals/{id}', [TjslAdminController::class, 'showProposalDetail']);

            // Program TJSL & PROPER (Jalur Internal - Akses Baca: Admin & Atasan)
            Route::get('/internal-programs', [InternalProgramController::class, 'index']);
            Route::get('/internal-pics', [InternalPicController::class, 'index']);

            // Mutasi Data (Hanya Khusus Role Admin TJSL / Superadmin, Atasan TIDAK BISA)
            Route::middleware('role:admin_tjsl,superadmin')->group(function () {
                Route::post('/internal-pics', [InternalPicController::class, 'store']);
                Route::patch('/internal-pics/{id}', [InternalPicController::class, 'update']);
                Route::delete('/internal-pics/{id}', [InternalPicController::class, 'destroy']);

                Route::post('/internal-programs', [InternalProgramController::class, 'store']);
                Route::patch('/internal-programs/{id}', [InternalProgramController::class, 'update']);
                Route::delete('/internal-programs/{id}', [InternalProgramController::class, 'destroy']);
                Route::patch('/internal-programs/{id}/steps/{stepId}', [InternalProgramController::class, 'updateStep']);

                Route::post('/proposals', [TjslAdminController::class, 'storeProposal']);
                Route::patch('/proposals/{id}/syarat-awal', [TjslAdminController::class, 'updateInitialRequirements']);
                Route::post('/proposals/{id}/keputusan', [TjslAdminController::class, 'recordDecision']);
                Route::post('/proposals/{id}/survei', [TjslAdminController::class, 'recordSurvey']);
                Route::post('/proposals/{id}/surat-persetujuan', [TjslAdminController::class, 'recordApproval']);
                Route::patch('/proposals/{id}/syarat-spb', [TjslAdminController::class, 'updateSpbRequirements']);
                Route::post('/proposals/{id}/spb', [TjslAdminController::class, 'storeSpb']);
                Route::post('/proposals/{id}/gdrive-koperasi', [TjslAdminController::class, 'recordKoperasiArchive']);
                Route::post('/proposals/{id}/realisasi', [TjslAdminController::class, 'recordTransfer']);
            });
        });

        // 10. Kelola Hero & Banner Halaman
        Route::prefix('page-heroes')->group(function () {
            Route::get('/', [PageHeroController::class, 'index']);
            Route::get('/{pageKey}', [PageHeroController::class, 'show']);
            Route::post('/{pageKey}', [PageHeroController::class, 'update']);
            Route::put('/{pageKey}', [PageHeroController::class, 'update']);
        });
    });
});

// Fallback alias tanpa prefix v1 untuk fleksibilitas frontend
Route::get('/home', [PublicContentController::class, 'getHomeBundle']);
Route::get('/visi-misi', [PublicContentController::class, 'getVisiMisi']);
Route::get('/metrik-dampak', [PublicContentController::class, 'getMetrikDampak']);
Route::get('/program', [PublicContentController::class, 'getProgram']);
Route::get('/program/{slug}', [PublicContentController::class, 'getProgramDetail']);
Route::get('/bantuan', [PublicContentController::class, 'getBantuan']);
Route::get('/artikel', [PublicContentController::class, 'getArtikel']);
Route::get('/proposal/{nomor}', [PublicContentController::class, 'trackProposal']);
Route::get('/tour-360', [Tour360PublicController::class, 'getWilayahList']);
Route::get('/tour-360-hero', [Tour360PublicController::class, 'getHeroPanorama']);
Route::get('/tour-360/{slug}', [Tour360PublicController::class, 'getTourDetail']);
