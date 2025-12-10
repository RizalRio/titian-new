<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Assessment;
use App\Models\AssessmentQuestion;
use App\Models\AssessmentOption;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class QuestionController extends Controller
{
    // Simpan atau Update Pertanyaan
    public function store(Request $request, Assessment $assessment)
    {
        $validated = $request->validate([
            'id' => 'nullable|integer', // Kalau ada ID berarti update, kalau null berarti create
            'question_text' => 'required|string',
            'type' => 'required|string|in:single_choice,multiple_choice',
            'order' => 'integer',
            'options' => 'required|array|min:2', // Minimal 2 opsi jawaban
            'options.*.id' => 'nullable|integer',
            'options.*.option_text' => 'required|string',
            'options.*.score' => 'required|integer',
        ]);

        DB::transaction(function () use ($validated, $assessment) {
            // 1. Simpan/Update Pertanyaan
            $question = AssessmentQuestion::updateOrCreate(
                ['id' => $validated['id'] ?? null],
                [
                    'assessment_id' => $assessment->id,
                    'question_text' => $validated['question_text'],
                    'type' => $validated['type'],
                    'order' => $validated['order'] ?? 0,
                ]
            );

            // 2. Simpan Opsi Jawaban
            // Kita ambil ID opsi yang dikirim dari form
            $submittedOptionIds = collect($validated['options'])->pluck('id')->filter()->toArray();

            // Hapus opsi lama yang tidak ada di form (artinya dihapus user)
            $question->options()->whereNotIn('id', $submittedOptionIds)->delete();

            // Update atau Create opsi baru
            foreach ($validated['options'] as $optionData) {
                AssessmentOption::updateOrCreate(
                    ['id' => $optionData['id'] ?? null],
                    [
                        'assessment_question_id' => $question->id,
                        'option_text' => $optionData['option_text'],
                        'score' => $optionData['score'],
                    ]
                );
            }
        });

        return redirect()->back()->with('message', 'Pertanyaan berhasil disimpan.');
    }

    // Hapus Pertanyaan
    public function destroy(AssessmentQuestion $question)
    {
        $question->delete();
        return redirect()->back()->with('message', 'Pertanyaan dihapus.');
    }
}
