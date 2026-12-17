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
        // 1. Master proposals
        if (!Schema::hasTable('proposals')) {
            Schema::create('proposals', function (Blueprint $table) {
                $table->id();
                $table->string('jalur', 50)->default('Non Program'); // Non Program, Program TJSL, PROPER
                $table->string('nomor_agenda', 100)->unique(); // nomor agenda fisik/internal
                $table->string('judul', 255);
                $table->string('perihal', 255)->nullable();
                $table->string('nama_pengaju', 200);
                $table->string('kontak_pengaju', 50); // no whatsapp
                $table->text('alamat')->nullable();
                $table->string('nama_bank', 100)->nullable();
                $table->string('nomor_rekening', 100)->nullable();
                $table->string('nama_rekening', 200)->nullable();
                $table->date('tanggal_terima');
                $table->string('referensi_arsip', 150)->nullable(); // kode rak / fisik
                $table->decimal('nominal_usulan', 18, 2)->default(0);
                $table->decimal('nominal_disetujui', 18, 2)->default(0);
                $table->string('status', 100)->default('Diterima');
                // Status Non Program:
                // Diterima, Dalam Pemeriksaan, Perlu Perbaikan, Menunggu Persetujuan Officer,
                // Menunggu Pemeriksaan Manager, Disetujui Manager, Survei Dijadwalkan,
                // Survei Berlangsung, Hasil Survei Diterima, Survei Ulang, Ditolak,
                // Surat Persetujuan, Pemeriksaan Berkas SPB, SPB Terbit, GDrive Koperasi,
                // Menunggu Transfer, Transfer Terkonfirmasi
                $table->string('kode_pelacakan', 50)->nullable()->unique();
                $table->timestamp('kode_issued_at')->nullable();
                $table->unsignedBigInteger('created_by')->nullable();
                $table->timestamps();
            });
        }

        // 2. proposal_initial_requirements (Kelengkapan Berkas Awal)
        if (!Schema::hasTable('proposal_initial_requirements')) {
            Schema::create('proposal_initial_requirements', function (Blueprint $table) {
                $table->id();
                $table->foreignId('proposal_id')->constrained('proposals')->cascadeOnDelete();
                $table->string('nama_syarat', 150);
                $table->enum('status', ['lengkap', 'belum_lengkap', 'perlu_perbaikan'])->default('belum_lengkap');
                $table->text('catatan')->nullable();
                $table->unsignedBigInteger('checked_by')->nullable();
                $table->timestamp('checked_at')->nullable();
                $table->timestamps();
            });
        }

        // 3. proposal_pre_survey_decisions (Persetujuan Officer 1, Officer 2, Manager)
        if (!Schema::hasTable('proposal_pre_survey_decisions')) {
            Schema::create('proposal_pre_survey_decisions', function (Blueprint $table) {
                $table->id();
                $table->foreignId('proposal_id')->constrained('proposals')->cascadeOnDelete();
                $table->string('tahap', 50); // 'Officer 1', 'Officer 2', 'Manager'
                $table->string('nama_pejabat', 150)->nullable();
                $table->enum('keputusan', ['menunggu', 'setuju', 'perlu_perbaikan', 'tolak'])->default('menunggu');
                $table->text('catatan')->nullable();
                $table->timestamp('decided_at')->nullable();
                $table->unsignedBigInteger('recorded_by')->nullable();
                $table->timestamps();
            });
        }

        // 4. proposal_surveys (Survei Lokasi)
        if (!Schema::hasTable('proposal_surveys')) {
            Schema::create('proposal_surveys', function (Blueprint $table) {
                $table->id();
                $table->foreignId('proposal_id')->constrained('proposals')->cascadeOnDelete();
                $table->integer('putaran')->default(1);
                $table->string('nama_petugas', 150)->nullable();
                $table->date('jadwal')->nullable();
                $table->date('tanggal_pelaksanaan')->nullable();
                $table->text('hasil')->nullable();
                $table->text('rekomendasi')->nullable();
                $table->decimal('nominal_rekomendasi', 18, 2)->default(0);
                $table->string('path_bukti', 255)->nullable();
                $table->unsignedBigInteger('recorded_by')->nullable();
                $table->timestamps();
            });
        }

        // 5. proposal_approvals (Surat Persetujuan & Nominal Final)
        if (!Schema::hasTable('proposal_approvals')) {
            Schema::create('proposal_approvals', function (Blueprint $table) {
                $table->id();
                $table->foreignId('proposal_id')->constrained('proposals')->cascadeOnDelete();
                $table->decimal('nominal_final', 18, 2)->default(0);
                $table->string('nomor_surat', 150)->nullable();
                $table->date('tanggal_surat')->nullable();
                $table->string('path_surat', 255)->nullable();
                $table->string('pejabat_penetap', 150)->nullable();
                $table->unsignedBigInteger('recorded_by')->nullable();
                $table->timestamp('approved_at')->nullable();
                $table->timestamps();
            });
        }

        // 6. proposal_spb_requirements (Checklist Berkas SPB: KTP, Invoice, Kuitansi, Dokumen Pendukung)
        if (!Schema::hasTable('proposal_spb_requirements')) {
            Schema::create('proposal_spb_requirements', function (Blueprint $table) {
                $table->id();
                $table->foreignId('proposal_id')->constrained('proposals')->cascadeOnDelete();
                $table->string('nama_syarat', 150); // 'KTP', 'Invoice', 'Kuitansi', 'Dokumen Pendukung'
                $table->enum('status', ['lengkap', 'belum_lengkap', 'perlu_perbaikan'])->default('belum_lengkap');
                $table->text('catatan')->nullable();
                $table->unsignedBigInteger('verified_by')->nullable();
                $table->timestamp('verified_at')->nullable();
                $table->timestamps();
            });
        }

        // 7. transfer_orders (Surat Perintah Bayar / SPB & GDrive Koperasi)
        if (!Schema::hasTable('transfer_orders')) {
            Schema::create('transfer_orders', function (Blueprint $table) {
                $table->id();
                $table->foreignId('proposal_id')->constrained('proposals')->cascadeOnDelete();
                $table->string('nomor_spb', 150)->unique();
                $table->date('tanggal_spb');
                $table->decimal('nominal', 18, 2)->default(0);
                $table->string('path_spb', 255)->nullable();
                $table->boolean('gdrive_archived')->default(false);
                $table->string('gdrive_reference', 255)->nullable();
                $table->timestamp('archived_at')->nullable();
                $table->unsignedBigInteger('issued_by')->nullable();
                $table->timestamps();
            });
        }

        // 8. transfer_records (Realisasi & Bukti Transfer)
        if (!Schema::hasTable('transfer_records')) {
            Schema::create('transfer_records', function (Blueprint $table) {
                $table->id();
                $table->foreignId('transfer_order_id')->constrained('transfer_orders')->cascadeOnDelete();
                $table->enum('status', ['tertunda', 'gagal', 'terkonfirmasi'])->default('tertunda');
                $table->date('tanggal')->nullable();
                $table->decimal('nominal_aktual', 18, 2)->default(0);
                $table->string('referensi', 150)->nullable(); // No transaksi / Ref bank
                $table->string('path_bukti', 255)->nullable();
                $table->text('catatan_kendala')->nullable();
                $table->unsignedBigInteger('recorded_by')->nullable();
                $table->timestamps();
            });
        }

        // 9. proposal_status_histories (Riwayat Status & Audit Trail)
        if (!Schema::hasTable('proposal_status_histories')) {
            Schema::create('proposal_status_histories', function (Blueprint $table) {
                $table->id();
                $table->foreignId('proposal_id')->constrained('proposals')->cascadeOnDelete();
                $table->string('status_sebelum', 100)->nullable();
                $table->string('status_sesudah', 100);
                $table->text('catatan_internal')->nullable();
                $table->text('catatan_publik')->nullable();
                $table->boolean('tampil_publik')->default(true);
                $table->string('changed_by_name', 150)->nullable();
                $table->unsignedBigInteger('changed_by')->nullable();
                $table->timestamp('changed_at')->useCurrent();
                $table->timestamps();
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('proposal_status_histories');
        Schema::dropIfExists('transfer_records');
        Schema::dropIfExists('transfer_orders');
        Schema::dropIfExists('proposal_spb_requirements');
        Schema::dropIfExists('proposal_approvals');
        Schema::dropIfExists('proposal_surveys');
        Schema::dropIfExists('proposal_pre_survey_decisions');
        Schema::dropIfExists('proposal_initial_requirements');
        Schema::dropIfExists('proposals');
    }
};
