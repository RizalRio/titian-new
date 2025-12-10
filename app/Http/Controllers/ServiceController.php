<?php

namespace App\Http\Controllers;

use App\Models\Service;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ServiceController extends Controller
{
    public function index()
    {
        $services = Service::where('is_active', true)->get();
        return Inertia::render('Service/Index', ['services' => $services]);
    }

    public function show($slug)
    {
        // 1. Cari layanan berdasarkan slug, kalau gak ada -> 404
        $service = Service::where('slug', $slug)->where('is_active', true)->firstOrFail();

        // 2. Ambil daftar layanan LAIN untuk ditaruh di Sidebar (Navigasi)
        $otherServices = Service::where('id', '!=', $service->id)
            ->where('is_active', true)
            ->get(['title', 'slug', 'icon']); // Ambil field penting aja biar ringan

        // 3. Render halaman Frontend
        return Inertia::render('Service/Show', [
            'service' => $service,
            'otherServices' => $otherServices,
        ]);
    }
}
