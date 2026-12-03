import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

/**
 * Reusable BackToHomeBar Component
 * Bar navigasi atas clean dengan tombol '← Back to Homepage' dan garis pemisah horizontal tipis.
 *
 * @param {string} [to='/'] - URL tujuan (default '/')
 * @param {string} [label='Back to Homepage'] - Teks tombol
 */
export default function BackToHomeBar({
  to = '/',
  label = 'Back to Homepage',
  className = '',
}) {
  return (
    <div className={`w-full bg-white border-b border-slate-200 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
        {/* Tombol Kembali ke Beranda */}
        <Link
          to={to}
          className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-slate-800 hover:text-[#00529C] transition-colors group select-none"
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 text-slate-800 group-hover:-translate-x-0.5 transition-transform" />
          <span>{label}</span>
        </Link>
      </div>
    </div>
  );
}
