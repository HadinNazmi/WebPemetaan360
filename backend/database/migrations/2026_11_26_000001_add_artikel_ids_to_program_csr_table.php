<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('program_csr', function (Blueprint $table) {
            $table->json('artikel_ids')->nullable()->after('link_eksternal');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('program_csr', function (Blueprint $table) {
            $table->dropColumn('artikel_ids');
        });
    }
};
