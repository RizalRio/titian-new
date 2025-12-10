<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PostController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->input('search');
        $category = $request->input('category');

        $posts = Post::query()
            ->with('author')
            ->where('is_published', true) // Hanya tampilkan yang published
            ->when($search, function ($query, $search) {
                $query->where('title', 'like', "%{$search}%")
                    ->orWhere('content', 'like', "%{$search}%");
            })
            ->when($category, function ($query, $category) {
                $query->where('category', $category);
            })
            ->latest()
            ->paginate(9) // 9 artikel per halaman
            ->withQueryString();

        return Inertia::render('Article/Index', [
            'posts' => $posts,
            'filters' => $request->only(['search', 'category']),
        ]);
    }

    public function show($slug)
    {
        $post = Post::where('slug', $slug)
            ->where('is_published', true)
            ->with('author')
            ->firstOrFail();

        // Rekomendasi artikel lain (selain ini)
        $relatedPosts = Post::where('id', '!=', $post->id)
            ->where('is_published', true)
            ->where('category', $post->category)
            ->limit(3)
            ->get();

        return Inertia::render('Article/Show', [
            'post' => $post,
            'relatedPosts' => $relatedPosts
        ]);
    }
}
