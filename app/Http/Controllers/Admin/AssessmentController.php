<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Assessment;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class AssessmentController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->input('search');

        $assessments = Assessment::query()
            ->withCount('questions') // Hitung jumlah soal
            ->when($search, function ($query, $search) {
                $query->where('title', 'like', "%{$search}%");
            })
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Admin/Assessments/Index', [
            'assessments' => $assessments,
            'filters' => $request->only(['search']),
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Assessments/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'image' => 'nullable|image|max:2048',
        ]);

        $validated['slug'] = Str::slug($validated['title']);

        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('assessments', 'public');
        }

        Assessment::create($validated);

        return redirect()->route('admin.assessments.index')->with('message', 'Asesmen berhasil dibuat.');
    }

    public function edit(Assessment $assessment)
    {
        $assessment->load([
            'questions' => function ($query) {
                $query->orderBy('order', 'asc');
            },
            'questions.options',
            'outcomes'
        ]);

        return Inertia::render('Admin/Assessments/Edit', [
            'assessment' => $assessment
        ]);
    }

    public function update(Request $request, Assessment $assessment)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'image' => 'nullable|image|max:2048',
        ]);

        if ($assessment->title !== $validated['title']) {
            $validated['slug'] = Str::slug($validated['title']);
        }

        if ($request->hasFile('image')) {
            if ($assessment->image) {
                Storage::disk('public')->delete($assessment->image);
            }
            $validated['image'] = $request->file('image')->store('assessments', 'public');
        }

        $assessment->update($validated);

        return redirect()->route('admin.assessments.index')->with('message', 'Asesmen diperbarui.');
    }

    public function destroy(Assessment $assessment)
    {
        if ($assessment->image) {
            Storage::disk('public')->delete($assessment->image);
        }
        $assessment->delete();
        return redirect()->back()->with('message', 'Asesmen dihapus.');
    }
}
