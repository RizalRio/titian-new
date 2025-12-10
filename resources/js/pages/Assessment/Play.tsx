import { Head, router } from '@inertiajs/react';
import { ArrowLeft, CheckCircle2, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export default function Play({ assessment }: any) {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState<Record<number, number>>({}); // Format: { question_id: option_id }
    const [isSubmitting, setIsSubmitting] = useState(false);

    const questions = assessment.questions;
    const currentQuestion = questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

    // Handle pilih jawaban
    const handleSelectOption = (questionId: number, optionId: number) => {
        setAnswers((prev) => ({
            ...prev,
            [questionId]: optionId,
        }));
    };

    // Navigasi
    const nextQuestion = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex((prev) => prev + 1);
        } else {
            submitQuiz();
        }
    };

    const prevQuestion = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex((prev) => prev - 1);
        }
    };

    // Submit Data
    const submitQuiz = () => {
        if (confirm('Yakin ingin menyelesaikan tes ini?')) {
            setIsSubmitting(true);
            router.post(`/assessment/${assessment.slug}/submit`, {
                answers: answers,
            });
        }
    };

    const isAnswered = answers[currentQuestion.id] !== undefined;

    return (
        <div className="flex min-h-screen flex-col bg-slate-50">
            <Head title={`Tes: ${assessment.title}`} />

            {/* --- TOP BAR (Progress) --- */}
            <div className="fixed top-0 z-50 flex h-16 w-full items-center border-b border-slate-200 bg-white px-4">
                <div className="mx-auto flex w-full max-w-3xl items-center gap-4">
                    <button
                        onClick={() => window.history.back()}
                        className="p-2 text-slate-400 hover:text-slate-700"
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <div className="flex-1">
                        <div className="mb-1.5 flex justify-between text-xs font-bold tracking-wide text-slate-500 uppercase">
                            <span>Progress</span>
                            <span>
                                {currentQuestionIndex + 1} / {questions.length}
                            </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                            <div
                                className="h-full bg-blue-600 transition-all duration-500 ease-out"
                                style={{ width: `${progress}%` }}
                            ></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- MAIN CONTENT (Quiz Area) --- */}
            <div className="flex flex-1 items-center justify-center px-4 pt-20 pb-24">
                <div className="w-full max-w-2xl">
                    {/* Question Card */}
                    <div className="animate-in duration-500 fade-in slide-in-from-bottom-4">
                        <h2 className="mb-8 text-2xl leading-tight font-bold text-slate-900 md:text-3xl">
                            {currentQuestion.question_text}
                        </h2>

                        <div className="space-y-4">
                            {currentQuestion.options.map((option: any) => {
                                const isSelected =
                                    answers[currentQuestion.id] === option.id;

                                return (
                                    <button
                                        key={option.id}
                                        onClick={() =>
                                            handleSelectOption(
                                                currentQuestion.id,
                                                option.id,
                                            )
                                        }
                                        className={`group flex w-full items-center justify-between rounded-2xl border-2 p-5 text-left transition-all duration-200 ${
                                            isSelected
                                                ? 'border-blue-600 bg-blue-50 ring-4 ring-blue-100'
                                                : 'border-white bg-white shadow-sm hover:border-blue-200 hover:shadow-md'
                                        }`}
                                    >
                                        <span
                                            className={`text-lg font-medium ${isSelected ? 'text-blue-700' : 'text-slate-700'}`}
                                        >
                                            {option.option_text}
                                        </span>

                                        <div
                                            className={`flex h-6 w-6 items-center justify-center rounded-full border-2 transition-colors ${
                                                isSelected
                                                    ? 'border-blue-600 bg-blue-600'
                                                    : 'border-slate-300 group-hover:border-blue-400'
                                            }`}
                                        >
                                            {isSelected && (
                                                <CheckCircle2
                                                    size={14}
                                                    className="text-white"
                                                />
                                            )}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {/* --- BOTTOM BAR (Navigation) --- */}
            <div className="fixed bottom-0 left-0 z-50 w-full border-t border-slate-200 bg-white p-4">
                <div className="mx-auto flex max-w-2xl items-center justify-between">
                    <button
                        onClick={prevQuestion}
                        disabled={currentQuestionIndex === 0}
                        className="rounded-xl px-6 py-3 font-bold text-slate-500 transition hover:bg-slate-100 disabled:opacity-30"
                    >
                        Sebelumnya
                    </button>

                    <button
                        onClick={nextQuestion}
                        disabled={!isAnswered}
                        className={`flex items-center gap-2 rounded-xl px-8 py-3 font-bold text-white shadow-lg transition-all ${
                            isAnswered
                                ? 'bg-blue-600 shadow-blue-200 hover:-translate-y-1 hover:bg-blue-700'
                                : 'cursor-not-allowed bg-slate-300'
                        }`}
                    >
                        {currentQuestionIndex === questions.length - 1 ? (
                            isSubmitting ? (
                                'Memproses...'
                            ) : (
                                'Selesai'
                            )
                        ) : (
                            <>
                                Lanjut <ChevronRight size={20} />
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
