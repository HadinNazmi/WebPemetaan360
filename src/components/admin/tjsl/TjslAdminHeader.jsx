import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import authService from '../../../services/authService';
import LogoutModal from '../../common/LogoutModal';

const routeTitleMap = {
  '/admin/tjsl': 'Dashboard Monitoring',
  '/admin/tjsl/proposals': 'Proposal Non Program',
  '/admin/tjsl/program': 'Program TJSL',
  '/admin/tjsl/program/terprogram': 'Program TJSL / TJSL Terprogram',
  '/admin/tjsl/program/tidak-terprogram': 'Program TJSL / TJSL Tidak Terprogram',
  '/admin/tjsl/program/support': 'Program TJSL / Support',
  '/admin/tjsl/pic': 'Master PIC',
  '/admin/tjsl/pilar': '4 Pilar Utama TJSL Pertamina',
  '/admin/tjsl/bantuan': 'Penyaluran Bantuan Komunitas TJSL',
  '/admin/tjsl/laporan': 'Laporan Akuntabilitas & Skor SROI',
  '/admin/tjsl/profil': 'Profil Regulasi & Standar ISO 26000',
};

function resolveHeaderTitle(pathname) {
  if (routeTitleMap[pathname]) return routeTitleMap[pathname];
  if (pathname.startsWith('/admin/tjsl/proposals/')) return 'Detail Proposal Non Program';
  return 'Dashboard Monitoring';
}

export default function TjslAdminHeader({ onMenuClick }) {
  const location = useLocation();
  const navigate = useNavigate();

  const [user, setUser] = useState(() => authService.getCurrentUser());
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
  }, []);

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

  const getInitials = (name) => {
    if (!name) return 'TJ';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  const currentTitle = resolveHeaderTitle(location.pathname);

  return (
    <header className="fixed top-0 left-0 lg:left-[260px] right-0 h-16 bg-white z-40 border-b border-slate-200 shadow-[0_1px_8px_rgba(0,0,0,0.03)] font-['Montserrat',sans-serif]">
        <div className="h-16 w-full px-3 sm:px-6 flex items-center justify-between gap-2">
          {/* Breadcrumb Area */}
            <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm min-w-0 flex-1">
              <button
                type="button"
                onClick={onMenuClick}
                className="lg:hidden p-1.5 sm:p-2 -ml-1 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
                aria-label="Buka menu"
              >
                <span className="material-symbols-outlined text-[20px] sm:text-[22px]">menu</span>
              </button>
              <span className="hidden sm:inline text-slate-500 font-medium shrink-0">Dashboard TJSL</span>
              <span className="hidden sm:inline text-slate-300 font-bold shrink-0">/</span>
              <span className="font-semibold text-[#00529C] truncate">{currentTitle}</span>
            </div>

            {/* Action Controls & Profile Area */}
              <div className="flex items-center gap-2 sm:gap-4 shrink-0">
                {/* User Profile Info */}
                    <div className="flex items-center gap-2 sm:gap-3 pl-2 sm:pl-3 border-l border-slate-200">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#ED1B24] text-white flex items-center justify-center font-bold text-[10px] sm:text-xs shadow-sm shrink-0">
                        {getInitials(user?.name)}
                      </div>
                        <div className="hidden sm:flex flex-col">
                          <span className="font-semibold text-xs text-slate-800 leading-tight">
                            {user?.name || 'Admin TJSL Pertamina'}
                          </span>
                          <span className="text-[10px] text-slate-500 leading-none">
                            Admin TJSL
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowLogoutModal(true)}
                          className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                          title="Keluar dari Sesi Admin TJSL"
                        >
                          <span className="material-symbols-outlined text-[18px]">logout</span>
                        </button>
                      </div>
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

