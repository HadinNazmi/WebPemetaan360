<?php

use App\Models\PageHero;
use Illuminate\Database\Migrations\Migration;

return new class extends Migration
{
    public function up(): void
    {
        PageHero::firstOrCreate(
            ['page_key' => 'berita_csr'],
            [
                'page_name' => 'Berita & Publikasi CSR',
                'title' => 'Berita & Publikasi CSR',
                'subtitle' => 'PUBLIKASI & LIPUTAN MEDIA',
                'background_image' => 'https://www.pertamina.com/file/files/2025/05/publikasi-laporan-tahunan-hero-alt.webp',
            ]
        );
    }

    public function down(): void
    {
        PageHero::where('page_key', 'berita_csr')->delete();
    }
};
