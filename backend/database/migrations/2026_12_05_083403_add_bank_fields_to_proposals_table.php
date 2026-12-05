<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('proposals', function (Blueprint $table) {
            $table->string('nama_bank', 100)->nullable()->after('alamat');
            $table->string('nomor_rekening', 100)->nullable()->after('nama_bank');
            $table->string('nama_rekening', 200)->nullable()->after('nomor_rekening');
        });
    }

    public function down(): void
    {
        Schema::table('proposals', function (Blueprint $table) {
            $table->dropColumn(['nama_bank', 'nomor_rekening', 'nama_rekening']);
        });
    }
};
