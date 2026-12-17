<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        $missingColumns = array_values(array_filter(
            ['nama_bank', 'nomor_rekening', 'nama_rekening'],
            fn (string $column): bool => ! Schema::hasColumn('proposals', $column),
        ));

        if ($missingColumns !== []) {
            Schema::table('proposals', function (Blueprint $table) use ($missingColumns): void {
                foreach ($missingColumns as $column) {
                    match ($column) {
                        'nama_bank' => $table->string('nama_bank', 100)->nullable(),
                        'nomor_rekening' => $table->string('nomor_rekening', 100)->nullable(),
                        'nama_rekening' => $table->string('nama_rekening', 200)->nullable(),
                    };
                }
            });
        }
    }

    public function down(): void
    {
        Schema::table('proposals', function (Blueprint $table) {
            $table->dropColumn(['nama_bank', 'nomor_rekening', 'nama_rekening']);
        });
    }
};
