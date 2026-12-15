import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

const navItemsAtasan = [
  {
    to: '/atasan',
    label: 'Dashboard Monitoring',
    icon: 'monitoring',
    end: true,
  },
  {
    to: '/atasan/proposals',
    label: 'Data Pengajuan Proposal',
    icon: 'folder_shared',
  },
];

const navItemsAtasanProgram = [
  {
    to: '/atasan/program/terprogram',
    label: 'TJSL Terprogram',
    icon: 'event_available',
  },
  {
    to: '/atasan/program/tidak-terprogram',
    label: 'TJSL Tidak Terprogram',
    icon: 'fact_check',
  },
  {
    to: '/atasan/program/support',
    label: 'Support',
    icon: 'support_agent',
  },
];

export default function AtasanSidebar({ isOpen = false, onClose }) {
  const location = useLocation();
  const isProgramRoute = location.pathname.startsWith('/atasan/program');
  const [programOpen, setProgramOpen] = useState(isProgramRoute || true);

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive
      ? 'bg-[#00529C] text-white shadow-sm font-semibold'
      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  const subLinkClass = ({ isActive }) =>
    `flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors ${isActive
      ? 'bg-[#00529C] text-white shadow-sm font-semibold'
      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  return (
    <>
      {/* Backdrop mobile/tablet */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed left-0 top-0 h-screen w-[260px] bg-white z-50 flex flex-col border-r border-slate-200 shadow-[1px_0_4px_rgba(0,0,0,0.02)] transition-transform duration-300 lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        {/* Brand Header */}
        <div className="h-16 px-4 border-b border-slate-200 flex items-center bg-white justify-between">
          <NavLink to="/atasan" onClick={onClose} className="block py-1 hover:opacity-90 transition-opacity">
            <img
              src="/images/Logo Pertamina Patra Niaga Horizontal.png"
              alt="Logo Pertamina Patra Niaga"
              className="h-8 w-auto object-contain"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling.style.display = 'block';
              }}
            />
            <div className="hidden font-bold text-slate-800 text-sm tracking-tight leading-tight">
              PERTAMINA <br />
              <span className="text-[#ED1B24] text-xs font-semibold">PATRA NIAGA RU DUMAI</span>
            </div>
          </NavLink>
        </div>

        {/* Role Badge Info */}
        <div className="px-4 py-3 bg-blue-50/70 border-b border-blue-100 flex items-center gap-2.5">
          <span className="material-symbols-outlined text-[#00529C] text-[18px]">verified_user</span>
          <div>
            <div className="text-[11px] font-bold text-[#00529C] uppercase tracking-wider">Portal Eksekutif</div>
            <div className="text-[10px] text-slate-500 font-medium">Akses Monitoring Atasan (Read Only)</div>
          </div>
        </div>

        {/* Navigation Sections */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
          <div>
            <div className="px-3.5 mb-2 text-[10px] font-bold text-slate-400 tracking-wider uppercase">
              Menu Pemantauan
            </div>
            <nav className="space-y-1">
              {navItemsAtasan.map((item) => (
                <NavLink key={item.to} to={item.to} end={item.end} onClick={onClose} className={linkClass}>
                  <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                  <span>{item.label}</span>
                </NavLink>
              ))}

              {/* Menu Induk Program TJSL */}
              <div className="pt-0.5">
                <button
                  type="button"
                  onClick={() => setProgramOpen((v) => !v)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    isProgramRoute
                      ? 'bg-blue-50 text-[#00529C] font-semibold'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[20px]">workspaces</span>
                    <span>Program TJSL</span>
                  </span>
                  <span
                    className={`material-symbols-outlined text-[18px] transition-transform duration-200 ${
                      programOpen ? 'rotate-180' : ''
                    }`}
                  >
                    expand_more
                  </span>
                </button>

                {programOpen && (
                  <div className="mt-1 ml-4 pl-3 border-l border-slate-200 space-y-1">
                    {navItemsAtasanProgram.map((item) => (
                      <NavLink key={item.to} to={item.to} onClick={onClose} className={subLinkClass}>
                        <span className="material-symbols-outlined text-[18px]">{item.icon}</span>
                        <span>{item.label}</span>
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            </nav>
          </div>

          {/* <div className="pt-2">
            <div className="px-3.5 mb-2 text-[10px] font-bold text-slate-400 tracking-wider uppercase">
              Informasi Akses
            </div>
            <div className="px-3.5 py-3 rounded-lg bg-amber-50 border border-amber-200/60 text-xs text-amber-900 space-y-1.5">
              <div className="font-semibold flex items-center gap-1.5 text-amber-800 text-[11px]">
                <span className="material-symbols-outlined text-[15px]">lock</span>
                Mode Baca &amp; Verifikasi
              </div>
              <p className="text-[11px] leading-relaxed text-amber-800/90">
                Hak akses Atasan diperuntukkan memantau tahapan syarat, persentase kelengkapan, dan realisasi anggaran secara transparan tanpa mengubah data administratif.
              </p>
            </div>
          </div> */}
        </div>

        {/* Footer Info */}
        {/* <div className="p-3 border-t border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-2.5 px-2 py-1.5">
            <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></div>
            <span className="text-[11px] font-medium text-slate-600">Sesi Atasan Aktif</span>
          </div>
        </div> */}
      </aside>
    </>
  );
}
