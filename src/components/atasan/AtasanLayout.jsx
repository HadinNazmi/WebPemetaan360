import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import AtasanSidebar from './AtasanSidebar';
import AtasanHeader from './AtasanHeader';

export default function AtasanLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex font-sans antialiased text-slate-800">
      {/* Sidebar Khusus Atasan (Read Only) */}
      <AtasanSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Area */}
      <div className="flex-1 lg:ml-[260px] flex flex-col min-w-0 min-h-screen">
        <AtasanHeader onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 md:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
