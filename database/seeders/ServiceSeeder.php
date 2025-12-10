<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Service;
use Illuminate\Support\Str;

class ServiceSeeder extends Seeder
{
    public function run()
    {
        $services = [
            [
                'title' => 'Titian Integritas (TITAS)',
                'description' => 'Layanan pengembangan integritas individu untuk mencegah korupsi dan meningkatkan komitmen kerja.',
                'icon' => 'shield-check', // Nanti kita pakai icon library kayak Lucide/Heroicons
            ],
            [
                'title' => 'Titian Pendidikan (TINDIK)',
                'description' => 'Peningkatan kualitas pendidikan melalui asesmen Numerasi dan Literasi (Dasar, Keuangan, Digital).',
                'icon' => 'book-open',
            ],
            [
                'title' => 'Titian Karir (TIKAR)',
                'description' => 'Pengembangan karir berbasis teknologi (ICT) untuk menemukan jalur karir paling tepat.',
                'icon' => 'briefcase',
            ],
            [
                'title' => 'Titian Kesehatan (TIKES)',
                'description' => 'Layanan perawatan kesehatan mental dan jasmani berbasis internet.',
                'icon' => 'heart-pulse',
            ],
        ];

        foreach ($services as $service) {
            Service::create([
                'title' => $service['title'],
                'slug' => Str::slug($service['title']),
                'description' => $service['description'],
                'content' => '<p>Ini adalah detail panjang mengenai layanan ' . $service['title'] . '.</p>',
                'icon' => $service['icon'],
            ]);
        }
    }
}
