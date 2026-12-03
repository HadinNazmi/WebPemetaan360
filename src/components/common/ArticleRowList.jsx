import React from 'react';
import { ExternalLink, Calendar } from 'lucide-react';

const PLACEHOLDER_IMG =
  'https://www.pertamina.com/file/files/2025/05/publikasi-laporan-tahunan-hero-alt.webp';

/**
 * Reusable ArticleRowList Component
 * Menampilkan daftar artikel dalam susunan baris memanjang ke bawah (clean Gmail-style list).
 *
 * @param {Array} items - Daftar artikel yang sudah dinormalisasi
 */
export default function ArticleRowList({ items = [] }) {
  if (!items || items.length === 0) {
    return (
      <div className="py-16 text-center bg-white rounded-2xl border border-slate-200 text-slate-400">
        <p className="text-sm font-semibold text-slate-600">Belum ada artikel yang tersedia</p>
        <p className="text-xs text-slate-400 mt-1">
          Artikel publikasi akan otomatis muncul setelah ditambahkan melalui panel admin.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 divide-y divide-slate-200/80 overflow-hidden shadow-2xs">
      {items.map((art, idx) => (
        <a
          key={art.id || idx}
          href={art.url || '#'}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 px-4 sm:px-5 py-3.5 hover:bg-slate-50/90 transition-colors"
        >
          {/* Thumbnail kecil */}
          <div className="w-full sm:w-16 h-36 sm:h-11 rounded-lg overflow-hidden bg-slate-100 shrink-0 border border-slate-200/60">
            <img
              src={art.gambar || PLACEHOLDER_IMG}
              alt={art.judul}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              onError={(e) => {
                e.currentTarget.src = PLACEHOLDER_IMG;
              }}
            />
          </div>

          {/* Sumber / Tag Kategori (kolom kiri seperti pengirim di Gmail) */}
          <div className="sm:w-40 shrink-0 flex items-center gap-2">
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-[#00529C] shrink-0">
              {art.kategori_tag || 'BERITA CSR'}
            </span>
            {art.sumber_media && (
              <span className="text-xs font-semibold text-slate-600 truncate hidden md:inline">
                {art.sumber_media}
              </span>
            )}
          </div>

          {/* Judul Artikel */}
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold text-slate-800 group-hover:text-[#00529C] transition-colors truncate">
              {art.judul}
            </h3>
            {art.sumber_media && (
              <span className="text-[11px] text-slate-400 md:hidden block mt-0.5">
                {art.sumber_media}
              </span>
            )}
          </div>

          {/* Tanggal & Ikon Buka Tautan */}
          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5 font-medium tabular-nums">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <span>{art.published_at || 'Terbaru'}</span>
            </span>
            <ExternalLink className="w-4 h-4 text-slate-300 group-hover:text-[#00529C] transition-colors" />
          </div>
        </a>
      ))}
    </div>
  );
}
