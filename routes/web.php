<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\ServiceController;
use App\Http\Controllers\AssessmentController;
use App\Http\Controllers\PageController;
use App\Http\Controllers\PostController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\Admin\DashboardController;

use App\Http\Controllers\Admin\ServiceController as AdminServiceController;
use App\Http\Controllers\Admin\AssessmentController as AdminAssessmentController;
use App\Http\Controllers\Admin\QuestionController as AdminQuestionController;
use App\Http\Controllers\Admin\PostController as AdminPostController;
use App\Http\Controllers\Admin\SettingController as AdminSettingController;

Route::get('/', [HomeController::class, 'index'])->name('home');

Route::get('/about', [PageController::class, 'about'])->name('about');
Route::get('/contact', [PageController::class, 'contact'])->name('contact');

Route::get('/services', [ServiceController::class, 'index'])->name('services.index');
Route::get('/assessments', [AssessmentController::class, 'index'])->name('assessments.index');

// Route Detail Layanan
Route::get('/service/{slug}', [ServiceController::class, 'show'])->name('service.show');

// Route Assessment
Route::get('/assessment/{slug}', [AssessmentController::class, 'show'])->name('assessment.show');
Route::get('/assessment/{slug}/play', [AssessmentController::class, 'play'])->name('assessment.play');
Route::post('/assessment/{slug}/submit', [AssessmentController::class, 'store'])->name('assessment.store');

Route::get('/articles', [PostController::class, 'index'])->name('posts.index'); // Halaman List
Route::get('/article/{slug}', [PostController::class, 'show'])->name('posts.show'); // Halaman Baca

Route::get('/contact', [ContactController::class, 'index'])->name('contact.index');
Route::post('/contact', [ContactController::class, 'store'])
    ->middleware('throttle:3,1')
    ->name('contact.store');

Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

Route::middleware(['auth', 'verified'])->prefix('admin')->name('admin.')->group(function () {
    // CRUD Services
    Route::resource('services', AdminServiceController::class);
    Route::resource('assessments', AdminAssessmentController::class);
    Route::resource('posts', AdminPostController::class);

    Route::get('/settings', [AdminSettingController::class, 'index'])->name('settings.index');
    Route::post('/settings', [AdminSettingController::class, 'update'])->name('settings.update');

    // Route untuk simpan soal (create/update)
    Route::post('/assessments/{assessment}/questions', [AdminQuestionController::class, 'store'])
        ->name('questions.store');

    // Route untuk hapus soal
    Route::delete('/questions/{question}', [AdminQuestionController::class, 'destroy'])
        ->name('questions.destroy');

    Route::post('/assessments/{assessment}/outcomes', [App\Http\Controllers\Admin\OutcomeController::class, 'store'])
        ->name('outcomes.store');

    Route::delete('/outcomes/{outcome}', [App\Http\Controllers\Admin\OutcomeController::class, 'destroy'])
        ->name('outcomes.destroy');

    Route::resource('messages', \App\Http\Controllers\Admin\MessageController::class)
        ->only(['index', 'destroy']);
});

require __DIR__ . '/settings.php';
