<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Assessment;
use Illuminate\Support\Str;

class AssessmentSeeder extends Seeder
{
    public function run()
    {
        // 1. Buat Judul Asesmen
        $quiz = Assessment::create([
            'title' => 'Cek Kesiapan Karir Kamu',
            'slug' => 'cek-kesiapan-karir',
            'description' => 'Jawab pertanyaan berikut untuk mengetahui seberapa siap kamu memasuki dunia kerja profesional.',
            'image' => 'career-assessment.jpg',
        ]);

        // 2. Buat Pertanyaan & Opsi Jawaban
        // Soal 1
        $q1 = $quiz->questions()->create([
            'question_text' => 'Apakah kamu sudah memiliki CV yang terupdate?',
            'order' => 1,
        ]);
        $q1->options()->createMany([
            ['option_text' => 'Sudah, sangat lengkap & bagus', 'score' => 10],
            ['option_text' => 'Sudah, tapi biasa saja', 'score' => 5],
            ['option_text' => 'Belum punya', 'score' => 0],
        ]);

        // Soal 2
        $q2 = $quiz->questions()->create([
            'question_text' => 'Seberapa sering kamu melatih skill public speaking?',
            'order' => 2,
        ]);
        $q2->options()->createMany([
            ['option_text' => 'Setiap hari/minggu', 'score' => 10],
            ['option_text' => 'Jarang sekali', 'score' => 5],
            ['option_text' => 'Tidak pernah, saya pemalu', 'score' => 0],
        ]);

        // 3. Buat Kemungkinan Hasil (Logic Penilaian)
        // Skor maksimal 2 soal x 10 = 20 poin.

        // Hasil Buruk (0 - 10)
        $quiz->outcomes()->create([
            'min_score' => 0,
            'max_score' => 10,
            'result_title' => 'Perlu Banyak Persiapan',
            'result_description' => 'Kamu belum siap terjun ke dunia kerja. Yuk ikuti program Titian Karir untuk bimbingan intensif!',
        ]);

        // Hasil Bagus (11 - 20)
        $quiz->outcomes()->create([
            'min_score' => 11,
            'max_score' => 20,
            'result_title' => 'Kamu Siap Juara!',
            'result_description' => 'Hebat! Modal dasar kamu sudah kuat. Tinggal poles sedikit strategi interview bersama kami.',
        ]);
    }
}
