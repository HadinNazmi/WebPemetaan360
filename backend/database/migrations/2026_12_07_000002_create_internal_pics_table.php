<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('internal_pics')) {
            Schema::create('internal_pics', function (Blueprint $table) {
                $table->id();
                $table->string('nama', 100)->unique();
                $table->string('jabatan', 150)->nullable();
                $table->boolean('aktif')->default(true);
                $table->timestamps();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('internal_pics');
    }
};
