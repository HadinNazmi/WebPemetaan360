import React from 'react';
import { Outlet } from 'react-router-dom';
import AtasanSidebar from './AtasanSidebar';
import AtasanHeader from './AtasanHeader';

export default function AtasanLayout() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex font-sans antialiased text-slate-800">
      {/* Sidebar Khusus Atasan (Read Only) */}
      <AtasanSidebar />

      {/* Main Content Area */}
      <div className="flex-1 ml-[260px] flex flex-col min-w-0 min-h-screen">
        <AtasanHeader />
        <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
