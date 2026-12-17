import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/user/HomePage.jsx';
import ProgramDetailPage from './pages/user/ProgramDetailPage.jsx';
import Tour360ViewerPage from './pages/user/Tour360ViewerPage.jsx';
import TentangKamiPage from './pages/user/TentangKamiPage.jsx';
import SistemDetailPage from './pages/user/SistemDetailPage.jsx';
import TjslPage from './pages/user/TjslPage.jsx';
import KatalogProdukPage from './pages/user/KatalogProdukPage.jsx';
import DirektoriUmkmPage from './pages/user/DirektoriUmkmPage.jsx';
import DetailKelompokUmkmPage from './pages/user/DetailKelompokUmkmPage.jsx';
import BeritaCsrPage from './pages/user/BeritaCsrPage.jsx';
import { CartProvider } from './context/CartContext.jsx';

// Auth & Protection
import LoginPage from './pages/auth/LoginPage.jsx';
import ProtectedRoute from './components/auth/ProtectedRoute.jsx';
import RoleProtectedRoute from './components/auth/RoleProtectedRoute.jsx';

// Admin Layout & Pages
import AdminLayout from './components/admin/AdminLayout.jsx';
import DashboardOverviewPage from './pages/admin/DashboardOverviewPage.jsx';
import HeroVisiMisiPage from './pages/admin/HeroVisiMisiPage.jsx';
import MetrikDampakPage from './pages/admin/MetrikDampakPage.jsx';
import ProgramUnggulanPage from './pages/admin/ProgramUnggulanPage.jsx';
import PenyaluranBantuanPage from './pages/admin/PenyaluranBantuanPage.jsx';
import PublikasiPage from './pages/admin/PublikasiPage.jsx';
import PenggunaAdminPage from './pages/admin/PenggunaAdminPage.jsx';
import KonfigurasiUmumPage from './pages/admin/KonfigurasiUmumPage.jsx';
import TourWilayahPage from './pages/admin/TourWilayahPage.jsx';
import TourScenesPage from './pages/admin/TourScenesPage.jsx';
import TourSceneEditorPage from './pages/admin/TourSceneEditorPage.jsx';
import Hero360SettingsPage from './pages/admin/Hero360SettingsPage.jsx';
import UmkmAdminPage from './pages/admin/UmkmAdminPage.jsx';
import PageHeroAdminPage from './pages/admin/PageHeroAdminPage.jsx';
import PageTransition from './components/common/PageTransition.jsx';

// Admin TJSL Layout & Pages (PRD v2.4 Sistem Informasi Pengelolaan Proposal TJSL)
import TjslAdminLayout from './components/admin/tjsl/TjslAdminLayout.jsx';
import TjslDashboardOverviewPage from './pages/admin/tjsl/TjslDashboardOverviewPage.jsx';
import TjslProposalsListPage from './pages/admin/tjsl/TjslProposalsListPage.jsx';
import TjslProposalDetailPage from './pages/admin/tjsl/TjslProposalDetailPage.jsx';
import TjslInternalProgramPage from './pages/admin/tjsl/TjslInternalProgramPage.jsx';
import TjslPicPage from './pages/admin/tjsl/TjslPicPage.jsx';

// Atasan (Eksekutif) Layout & Pages (PRD v2.4 FR-09 Monitoring & Read-Only)
import AtasanLayout from './components/atasan/AtasanLayout.jsx';
import AtasanDashboardOverviewPage from './pages/atasan/AtasanDashboardOverviewPage.jsx';
import AtasanProposalsListPage from './pages/atasan/AtasanProposalsListPage.jsx';
import AtasanProposalDetailPage from './pages/atasan/AtasanProposalDetailPage.jsx';
import AtasanInternalProgramPage from './pages/atasan/AtasanInternalProgramPage.jsx';

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Routes>
          {/* Halaman Publik */}
          <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
          <Route path="/tentang-kami" element={<PageTransition><TentangKamiPage /></PageTransition>} />
          <Route path="/program/:slug" element={<PageTransition><ProgramDetailPage /></PageTransition>} />
          <Route path="/sistem/:slug" element={<PageTransition><SistemDetailPage /></PageTransition>} />
          <Route path="/tjsl" element={<PageTransition><TjslPage /></PageTransition>} />
          <Route path="/pelacakan-bantuan" element={<PageTransition><TjslPage /></PageTransition>} />
          <Route path="/bantuan/tjsl" element={<Navigate to="/tjsl" replace />} />
          <Route path="/ppid" element={<PageTransition><ProgramDetailPage /></PageTransition>} />
          <Route path="/tour-360" element={<PageTransition><Tour360ViewerPage /></PageTransition>} />
          <Route path="/tour-360/:slug" element={<PageTransition><Tour360ViewerPage /></PageTransition>} />
          <Route path="/berita-csr" element={<PageTransition><BeritaCsrPage /></PageTransition>} />

          {/* Halaman UMKM Binaan */}
          <Route path="/katalog-produk" element={<PageTransition><KatalogProdukPage /></PageTransition>} />
          <Route path="/produk" element={<Navigate to="/katalog-produk" replace />} />
          <Route path="/direktori-umkm" element={<PageTransition><DirektoriUmkmPage /></PageTransition>} />
          <Route path="/direktori-umkm/:slug" element={<PageTransition><DetailKelompokUmkmPage /></PageTransition>} />
          <Route path="/umkm" element={<Navigate to="/direktori-umkm" replace />} />
          <Route path="/umkm/:slug" element={<PageTransition><DetailKelompokUmkmPage /></PageTransition>} />

          {/* Autentikasi Admin */}
          <Route path="/admin/login" element={<PageTransition><LoginPage /></PageTransition>} />
          <Route path="/login" element={<Navigate to="/admin/login" replace />} />

          {/* =========================================
            Dashboard Admin CSR (Terproteksi Khusus Role CSR)
           ========================================= */}
          <Route
            path="/admin"
            element={
              <RoleProtectedRoute allowedRoles={['superadmin', 'admin']}>
                <AdminLayout />
              </RoleProtectedRoute>
            }
          >
            <Route index element={<DashboardOverviewPage />} />
            <Route path="hero-visi-misi" element={<HeroVisiMisiPage />} />
            <Route path="metrik-dampak" element={<MetrikDampakPage />} />
            <Route path="program" element={<ProgramUnggulanPage />} />
            <Route path="bantuan" element={<PenyaluranBantuanPage />} />
            <Route path="artikel" element={<PublikasiPage />} />
            <Route path="umkm" element={<UmkmAdminPage />} />
            <Route path="page-heroes" element={<PageHeroAdminPage />} />
            <Route path="tour-360" element={<TourWilayahPage />} />
            <Route path="tour-360/hero-settings" element={<Hero360SettingsPage />} />
            <Route path="tour-360/:wilayahId/scenes" element={<TourScenesPage />} />
            <Route path="tour-360/:wilayahId/scenes/:sceneId/editor" element={<TourSceneEditorPage />} />
            <Route path="pengguna" element={<PenggunaAdminPage />} />
            <Route path="pengaturan" element={<KonfigurasiUmumPage />} />
          </Route>

          {/* =========================================
            Dashboard Khusus Admin TJSL (Sistem Informasi TJSL PRD v2.4)
           ========================================= */}
          <Route
            path="/admin/tjsl"
            element={
              <RoleProtectedRoute allowedRoles={['admin_tjsl', 'superadmin', 'admin']}>
                <TjslAdminLayout />
              </RoleProtectedRoute>
            }
          >
            <Route index element={<TjslDashboardOverviewPage />} />
            <Route path="proposals" element={<TjslProposalsListPage />} />
            <Route path="proposals/:id" element={<TjslProposalDetailPage />} />
            <Route path="program" element={<Navigate to="/admin/tjsl/program/terprogram" replace />} />
            <Route path="program/:kelompok" element={<TjslInternalProgramPage />} />
            <Route path="pic" element={<TjslPicPage />} />
          </Route>

          {/* =========================================
            Dashboard Khusus Atasan / Eksekutif CSR (PRD v2.4 FR-09 Read-Only)
           ========================================= */}
          <Route
            path="/atasan"
            element={
              <RoleProtectedRoute allowedRoles={['atasan', 'atasan_tjsl', 'superadmin']}>
                <AtasanLayout />
              </RoleProtectedRoute>
            }
          >
            <Route index element={<AtasanDashboardOverviewPage />} />
            <Route path="proposals" element={<AtasanProposalsListPage />} />
            <Route path="proposals/:id" element={<AtasanProposalDetailPage />} />
            <Route path="program" element={<Navigate to="/atasan/program/terprogram" replace />} />
            <Route path="program/:kelompok" element={<AtasanInternalProgramPage />} />
          </Route>

          {/* Fallback jika route tidak dikenal */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
