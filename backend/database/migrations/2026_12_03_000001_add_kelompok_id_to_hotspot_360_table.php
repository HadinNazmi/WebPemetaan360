<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('hotspot_360', function (Blueprint $table) {
            if (! Schema::hasColumn('hotspot_360', 'kelompok_id')) {
                $table->foreignId('kelompok_id')
                    ->nullable()
                    ->after('program_id')
                    ->constrained('kelompok_umkm')
                    ->nullOnDelete();
            }
        });
    }

    public function down(): void
    {
        Schema::table('hotspot_360', function (Blueprint $table) {
            if (Schema::hasColumn('hotspot_360', 'kelompok_id')) {
                $table->dropForeign(['kelompok_id']);
                $table->dropColumn('kelompok_id');
            }
        });
    }
};
