<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Setting;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Buat 1 user admin biar bisa login nanti
        User::factory()->create([
            'name' => 'Admin Titian',
            'email' => 'admin@titian.id',
            'password' => bcrypt('password'), // passwordnya: password
        ]);

        Setting::insert([
            ['key' => 'site_name', 'value' => 'Titian Indonesia', 'type' => 'text'],
            ['key' => 'site_description', 'value' => 'Platform pengembangan karir dan potensi diri.', 'type' => 'text'],
            ['key' => 'contact_email', 'value' => 'halo@titian.id', 'type' => 'text'],
            ['key' => 'contact_phone', 'value' => '+62 812 3456 7890', 'type' => 'text'],
            ['key' => 'contact_address', 'value' => 'Jl. Merdeka No. 45, Jakarta Selatan', 'type' => 'text'],
            ['key' => 'social_instagram', 'value' => 'https://instagram.com/titianid', 'type' => 'text'],
            ['key' => 'social_linkedin', 'value' => 'https://linkedin.com/company/titian', 'type' => 'text'],
        ]);

        // Panggil seeder kita
        $this->call([
            ServiceSeeder::class,
            AssessmentSeeder::class,
        ]);
    }
}
