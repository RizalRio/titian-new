<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Message;
use App\Models\Post;
use App\Models\Service;
use App\Models\Assessment;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        return Inertia::render('Dashboard', [
            'stats' => [
                'messages' => Message::count(),
                'unread_messages' => Message::where('is_read', false)->count(), // Kalau nanti ada fitur read
                'posts' => Post::count(),
                'services' => Service::count(),
                'assessments' => Assessment::count(),
            ],
            'recent_messages' => Message::latest()->take(5)->get(), // 5 Pesan terakhir
            'latest_posts' => Post::with('author')->latest()->take(3)->get() // 3 Artikel terakhir
        ]);
    }
}
