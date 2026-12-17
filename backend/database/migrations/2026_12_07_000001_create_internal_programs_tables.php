<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('internal_workflow_steps')) {
            Schema::create('internal_workflow_steps', function (Blueprint $table) {
                $table->id();
                $table->string('jenis', 50)->default('TJSL');
                $table->string('kode', 50);
                $table->string('nama', 100);
                $table->unsignedInteger('urutan')->default(1);
                $table->boolean('aktif')->default(true);
                $table->timestamps();
                $table->unique(['jenis', 'kode']);
            });
        }

        if (!Schema::hasTable('internal_programs')) {
            Schema::create('internal_programs', function (Blueprint $table) {
                $table->id();
                $table->string('jenis', 30)->default('TJSL'); // TJSL | PROPER
                $table->string('kelompok', 60); // TJSL Terprogram | TJSL Tidak Terprogram | Support
                $table->unsignedSmallInteger('tahun')->default(2026);
                $table->string('nama_program', 255);
                $table->string('pic', 255)->nullable();
                $table->decimal('nilai_anggaran', 18, 2)->default(0);
                $table->string('vendor', 255)->nullable();
                $table->text('kegiatan')->nullable();
                $table->date('tanggal_pencairan')->nullable();
                $table->text('link_dokumen')->nullable();
                $table->unsignedInteger('urutan')->default(0);
                $table->timestamps();

                $table->index(['jenis', 'kelompok', 'tahun']);
            });
        }

        if (!Schema::hasTable('internal_program_steps')) {
            Schema::create('internal_program_steps', function (Blueprint $table) {
                $table->id();
                $table->foreignId('internal_program_id')->constrained('internal_programs')->cascadeOnDelete();
                $table->foreignId('workflow_step_id')->constrained('internal_workflow_steps')->cascadeOnDelete();
                $table->enum('status', ['belum', 'kendala', 'selesai'])->default('belum');
                $table->string('nomor_referensi', 150)->nullable();
                $table->text('link_dokumen')->nullable();
                $table->text('catatan')->nullable();
                $table->timestamp('completed_at')->nullable();
                $table->timestamps();

                $table->unique(['internal_program_id', 'workflow_step_id'], 'uq_program_workflow_step');
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('internal_program_steps');
        Schema::dropIfExists('internal_programs');
        Schema::dropIfExists('internal_workflow_steps');
    }
};
