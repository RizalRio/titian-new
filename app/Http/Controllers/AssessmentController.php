<?php

namespace App\Http\Controllers;

use App\Models\Assessment;
use App\Models\AssessmentOption;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AssessmentController extends Controller
{
    // Halaman List (Sudah ada sebelumnya, kita rapikan dikit)
    public function index()
    {
        $assessments = Assessment::whereHas('questions') // Cuma tampilkan yg punya soal
            ->withCount('questions')
            ->latest()
            ->get();

        return Inertia::render('Assessment/Index', [
            'assessments' => $assessments
        ]);
    }

    // Halaman Intro (Detail sebelum mulai)
    public function show($slug)
    {
        $assessment = Assessment::where('slug', $slug)
            ->withCount('questions')
            ->firstOrFail();

        return Inertia::render('Assessment/Show', [
            'assessment' => $assessment
        ]);
    }

    // Halaman Main (Interface Soal)
    public function play($slug)
    {
        $assessment = Assessment::where('slug', $slug)
            ->with(['questions' => function ($q) {
                $q->orderBy('order', 'asc');
            }, 'questions.options'])
            ->firstOrFail();

        return Inertia::render('Assessment/Play', [
            'assessment' => $assessment
        ]);
    }

    // Logic Submit & Hitung Skor
    public function store(Request $request, $slug)
    {
        $assessment = Assessment::where('slug', $slug)->with('outcomes')->firstOrFail();

        // Data jawaban dari frontend: { question_id: option_id, ... }
        $answers = $request->input('answers', []);

        $totalScore = 0;

        // Hitung Skor
        foreach ($answers as $qId => $oId) {
            $option = AssessmentOption::find($oId);
            if ($option && $option->assessment_question_id == $qId) {
                $totalScore += $option->score;
            }
        }

        // Cari Outcome yang cocok (Logic: Min <= Score <= Max)
        $outcome = $assessment->outcomes()
            ->where('min_score', '<=', $totalScore)
            ->where('max_score', '>=', $totalScore)
            ->first();

        // Jika tidak ada outcome yg pas, ambil default (misal skor 0)
        if (!$outcome) {
            $outcome = $assessment->outcomes()->orderBy('min_score', 'asc')->first();
        }

        return Inertia::render('Assessment/Result', [
            'assessment' => $assessment,
            'score' => $totalScore,
            'outcome' => $outcome,
        ]);
    }
}
