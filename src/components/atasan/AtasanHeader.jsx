import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import LogoutModal from '../common/LogoutModal';

const atasanTitleMap = {
  '/atasan': 'Dashboard Monitoring',
  '/atasan/proposals': 'Data Pengajuan Proposal',
  '/atasan/program': 'Program TJSL',
  '/atasan/program/terprogram': 'Program TJSL / TJSL Terprogram',
  '/atasan/program/tidak-terprogram': 'Program TJSL / TJSL Tidak Terprogram',
  '/atasan/program/support': 'Program TJSL / Support',
};

function resolveAtasanTitle(pathname) {
  if (atasanTitleMap[pathname]) return atasanTitleMap[pathname];
  if (pathname.startsWith('/atasan/proposals/')) return 'Detail Pengajuan Proposal';
  return 'Dashboard Monitoring';
}

export default function AtasanHeader({ onMenuClick }) {
  const location = useLocation();
  const navigate = useNavigate();
  const currentTitle = resolveAtasanTitle(location.pathname);
  const user = authService.getCurrentUser();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleConfirmLogout = async () => {
    setLoggingOut(true);
    try {
      await authService.logout();
      navigate('/admin/login', { replace: true });
    } finally {
      setLoggingOut(false);
      setShowLogoutModal(false);
    }
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          type="button"
          onClick={onMenuClick}
          className="lg:hidden p-2 -ml-1 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Buka menu"
        >
          <span className="material-symbols-outlined text-[22px]">menu</span>
        </button>
        <span className="hidden sm:inline text-slate-500 font-medium text-sm">Portal Monitoring TJSL</span>
        <span className="hidden sm:inline text-slate-300 font-bold">/</span>
        <span className="font-semibold text-[#00529C] text-sm truncate">{currentTitle}</span>
        <span className="hidden md:inline text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-[#00529C] font-semibold border border-blue-200 whitespace-nowrap">
          Executive Dashboard
        </span>
      </div>

      <div className="flex items-center gap-4">
        {/* User Profile */}
        <div className="flex items-center gap-3 pl-3 border-l border-slate-200">
          <div className="w-8 h-8 rounded-full bg-[#00529C]/10 text-[#00529C] flex items-center justify-center font-bold text-xs border border-[#00529C]/20">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
          </div>
          <div className="hidden sm:flex flex-col text-left">
            <span className="text-xs font-bold text-slate-800 leading-tight">
              {user?.name || 'Bapak Manager / Atasan'}
            </span>
            <span className="text-[10px] text-slate-500 font-medium">
              Role: Atasan CSR
            </span>
          </div>

          <button
            onClick={() => setShowLogoutModal(true)}
            title="Keluar dari akun"
            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors ml-1 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">logout</span>
          </button>
        </div>
      </div>

      {/* Modal Popup Konfirmasi Logout */}
      <LogoutModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={handleConfirmLogout}
        loading={loggingOut}
      />
    </header>
  );
}
