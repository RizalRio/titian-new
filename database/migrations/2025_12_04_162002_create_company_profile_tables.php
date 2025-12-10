<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
    {
        // 1. Tabel Layanan (Services)
        Schema::create('services', function (Blueprint $table) {
            $table->id();
            $table->string('title');        // Judul: "Titian Karir"
            $table->string('slug')->unique(); // URL: "titian-karir"
            $table->text('description');    // Penjelas singkat
            $table->longText('content')->nullable(); // Penjelasan lengkap (HTML)
            $table->string('icon')->nullable(); // Path gambar icon
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // 2. Tabel Tim / Testimoni (Social Proof)
        Schema::create('testimonials', function (Blueprint $table) {
            $table->id();
            $table->string('name');         // Nama Client/Tokoh
            $table->string('role')->nullable(); // Jabatan: "HRD PT Maju Mundur"
            $table->text('message');        // Isi testimoni
            $table->string('photo')->nullable();
            $table->integer('rating')->default(5); // Bintang 1-5
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('services');
        Schema::dropIfExists('testimonials');
    }
};
