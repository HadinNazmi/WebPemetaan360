<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasColumn('proposals', 'alamat')) {
            Schema::table('proposals', function (Blueprint $table) {
                $table->text('alamat')->nullable()->after('kontak_pengaju');
            });
        }
    }

    public function down(): void
    {
        Schema::table('proposals', function (Blueprint $table) {
            $table->dropColumn('alamat');
        });
    }
};
