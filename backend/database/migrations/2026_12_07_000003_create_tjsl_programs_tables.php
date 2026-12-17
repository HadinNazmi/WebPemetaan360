<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('tjsl_programs')) {
            Schema::create('tjsl_programs', function (Blueprint $table) {
                $table->id();
                $table->string('kategori', 100)->default('TJSL Terprogram');
                $table->unsignedSmallInteger('tahun')->default(2026);
                $table->string('nama_program', 255);
                $table->string('pic', 255)->nullable();
                $table->decimal('nilai_anggaran', 18, 2)->default(0);
                $table->string('vendor', 255)->nullable();
                $table->text('kegiatan')->nullable();
                $table->date('tanggal_pencairan')->nullable();
                $table->text('link_dokumen')->nullable();
                $table->unsignedBigInteger('created_by')->nullable();
                $table->timestamps();
            });
        }

        if (! Schema::hasTable('tjsl_program_steps')) {
            Schema::create('tjsl_program_steps', function (Blueprint $table) {
                $table->id();
                $table->unsignedBigInteger('tjsl_program_id');
                $table->unsignedBigInteger('workflow_step_id');
                $table->boolean('is_completed')->default(false);
                $table->timestamp('completed_at')->nullable();
                $table->unsignedBigInteger('updated_by')->nullable();
                $table->string('updated_by_name', 150)->nullable();
                $table->text('catatan')->nullable();
                $table->timestamps();
                $table->foreign('tjsl_program_id')->references('id')->on('tjsl_programs')->cascadeOnDelete();
                $table->foreign('workflow_step_id')->references('id')->on('internal_workflow_steps')->cascadeOnDelete();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('tjsl_program_steps');
        Schema::dropIfExists('tjsl_programs');
    }
};
