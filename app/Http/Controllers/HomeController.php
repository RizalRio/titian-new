<?php

namespace App\Http\Controllers;

use App\Models\Service;
use App\Models\Assessment;
use Illuminate\Http\Request;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index()
    {
        // 1. Ambil data layanan (4 pilar utama)
        $services = Service::where('is_active', true)->get();

        // 2. Ambil 1 contoh kuis untuk ditampilkan di depan (Featured Tool)
        // Kita ambil kuis 'Karir' yang sudah kita seed tadi
        $featuredAssessment = Assessment::where('slug', 'cek-kesiapan-karir')->first();

        // 3. Render tampilan 'Welcome' sambil bawa data
        return Inertia::render('Welcome', [
            'services' => $services,
            'featuredAssessment' => $featuredAssessment
        ]);
    }
}
