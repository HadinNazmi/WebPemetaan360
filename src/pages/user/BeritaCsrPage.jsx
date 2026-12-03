import React, { useEffect, useRef, useState } from 'react';
import Navbar from '../../components/Navbar.jsx';
import Footer from '../../components/Footer.jsx';
import PageHero from '../../components/common/PageHero.jsx';
import BackToHomeBar from '../../components/common/BackToHomeBar.jsx';
import ArticleRowList from '../../components/common/ArticleRowList.jsx';
import { programService } from '../../services/programService.js';
import { Search, X } from 'lucide-react';

export default function BeritaCsrPage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const debounceRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    async function loadArticles() {
      setLoading(true);
      try {
        const res = await programService.getArticles();
        if (res?.success && Array.isArray(res.data)) {
          setArticles(res.data);
        }
      } catch (err) {
        console.error('Gagal memuat daftar artikel CSR:', err);
      } finally {
        setLoading(false);
      }
    }
    loadArticles();
  }, []);

  // Terapkan filter setelah user berhenti mengetik (debounce 800ms)
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setAppliedSearch(searchInput);
    }, 800);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [searchInput]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (debounceRef.current) clearTimeout(debounceRef.current);
    setAppliedSearch(searchInput);
  };

  const handleClearSearch = () => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    setSearchInput('');
    setAppliedSearch('');
  };

  const filteredArticles = articles.filter((art) => {
    if (!appliedSearch.trim()) return true;
    const q = appliedSearch.toLowerCase();
    return (
      (art.judul || '').toLowerCase().includes(q) ||
      (art.sumber_media || '').toLowerCase().includes(q) ||
      (art.kategori_tag || '').toLowerCase().includes(q)
    );
  });

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Berita CSR' },
  ];

  const heroImage =
    articles[0]?.gambar ||
    'https://www.pertamina.com/file/files/2025/05/publikasi-laporan-tahunan-hero-alt.webp';

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 flex flex-col font-sans">
      <Navbar />

      <PageHero
        pageKey="berita_csr"
        breadcrumbs={breadcrumbs}
        title="Berita & Publikasi CSR"
        subtitle="PUBLIKASI & LIPUTAN MEDIA"
        backgroundImage={heroImage}
      />

      <BackToHomeBar to="/" label="Back to Homepage" />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Header Bar Pencarian & Total Artikel */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              Semua Artikel Berita CSR
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Menampilkan {filteredArticles.length} dari {articles.length} publikasi liputan media
            </p>
          </div>

          <form onSubmit={handleSearchSubmit} className="relative w-full sm:w-80">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Cari judul atau sumber (tekan Enter)..."
              className="w-full pl-9 pr-9 py-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-[#00529C] focus:ring-2 focus:ring-[#00529C]/15 transition"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            {searchInput && (
              <button
                type="button"
                onClick={handleClearSearch}
                title="Bersihkan pencarian"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </form>
        </div>

        {/* Daftar Artikel Susunan Row Ke Bawah */}
        {loading ? (
          <div className="py-16 text-center bg-white rounded-2xl border border-slate-200 text-slate-400 flex flex-col items-center gap-3">
            <div className="w-7 h-7 border-3 border-[#00529C] border-t-transparent rounded-full animate-spin" />
            <span className="text-xs font-medium">Memuat daftar artikel CSR...</span>
          </div>
        ) : (
          <ArticleRowList items={filteredArticles} />
        )}
      </main>

      <Footer />
    </div>
  );
}
