<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Assessment;
use App\Models\AssessmentOutcome;
use Illuminate\Http\Request;

class OutcomeController extends Controller
{
    public function store(Request $request, Assessment $assessment)
    {
        $validated = $request->validate([
            'id' => 'nullable|integer',
            'min_score' => 'required|integer',
            'max_score' => 'required|integer|gte:min_score', // Max harus >= Min
            'result_title' => 'required|string',
            'result_description' => 'required|string',
        ]);

        AssessmentOutcome::updateOrCreate(
            ['id' => $validated['id'] ?? null],
            [
                'assessment_id' => $assessment->id,
                'min_score' => $validated['min_score'],
                'max_score' => $validated['max_score'],
                'result_title' => $validated['result_title'],
                'result_description' => $validated['result_description'],
            ]
        );

        return redirect()->back()->with('message', 'Logic hasil berhasil disimpan.');
    }

    public function destroy(AssessmentOutcome $outcome)
    {
        $outcome->delete();
        return redirect()->back()->with('message', 'Logic hasil dihapus.');
    }
}
