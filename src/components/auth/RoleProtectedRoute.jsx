import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import authService from '../../services/authService';

/**
 * Wrapper that checks the logged‑in user's role before rendering children.
 * If the user does not have one of the allowedRoles, they are redirected to
 * the generic admin dashboard (or login if not authenticated).
 */
export default function RoleProtectedRoute({ allowedRoles, children }) {
  const location = useLocation();

  // Not logged in – send to login page preserving intended location
  if (!authService.isAuthenticated()) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  const user = authService.getCurrentUser();
  const hasRole = user && allowedRoles.includes(user.role);

  if (!hasRole) {
    // Jika user tersimpan tidak punya role yang valid atau role mismatch
    if (user?.role === 'admin_tjsl') {
      return <Navigate to="/admin/tjsl" replace />;
    } else if (user?.role === 'atasan' || user?.role === 'atasan_tjsl') {
      return <Navigate to="/atasan" replace />;
    } else if (user?.role === 'superadmin' || user?.role === 'admin') {
      return <Navigate to="/admin" replace />;
    } else {
      // Role asing / rusak / tidak dikenal -> jangan loop ke /admin, hapus sesi dan arahkan ke login
      authService.clearSession();
      return <Navigate to="/admin/login" replace />;
    }
  }

  return children || <>{null}</>;
}

