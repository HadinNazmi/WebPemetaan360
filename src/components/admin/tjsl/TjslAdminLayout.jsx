import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import TjslAdminSidebar from './TjslAdminSidebar';
import TjslAdminHeader from './TjslAdminHeader';

export default function TjslAdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-['Montserrat',sans-serif] text-slate-800">
      {/* 1. Sidebar Navigasi Kiri Khusus TJSL */}
      <TjslAdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* 2. Topbar Header Atas Khusus TJSL */}
      <TjslAdminHeader onMenuClick={() => setSidebarOpen(true)} />

      {/* 3. Area Konten Halaman Dinamis */}
      <main className="pl-0 lg:pl-[260px] pt-16 min-h-screen">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

