<?php

namespace App\Http\Controllers;

use App\Models\Message;
use App\Models\Setting;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ContactController extends Controller
{
    public function index()
    {
        // Kita ambil setting kontak untuk ditampilkan di view (opsional, krn sudah ada di shared props)
        return Inertia::render('Contact/Index');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'subject' => 'nullable|string|max:255',
            'content' => 'required|string',
        ]);

        Message::create($validated);

        return redirect()->back()->with('message', 'Pesan Anda berhasil dikirim! Tim kami akan segera menghubungi Anda.');
    }
}
