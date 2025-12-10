import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { ArrowLeft, Award, Edit2, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import OutcomeForm from './Partials/OutcomeForm';
import QuestionForm from './Partials/QuestionForm'; // Import komponen tadi

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Asesmen', href: '/admin/assessments' },
    { title: 'Edit & Soal', href: '#' },
];

export default function Edit({ assessment }: { assessment: any }) {
    const [activeTab, setActiveTab] = useState<
        'settings' | 'questions' | 'outcomes'
    >('questions');

    const [editingQuestion, setEditingQuestion] = useState<any>(null); // State untuk mode edit
    const [isCreatingQuestion, setIsCreatingQuestion] = useState(false);

    // State baru untuk outcome
    const [editingOutcome, setEditingOutcome] = useState<any>(null);
    const [isCreatingOutcome, setIsCreatingOutcome] = useState(false);

    // Form Utama (Data Induk)
    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        title: assessment.title,
        description: assessment.description,
        image: null as File | null,
    });

    const submitSettings = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('admin.assessments.update', assessment.id));
    };

    const deleteQuestion = (id: number) => {
        if (confirm('Yakin hapus soal ini?')) {
            router.delete(route('admin.questions.destroy', id));
        }
    };

    // Fungsi delete outcome
    const deleteOutcome = (id: number) => {
        if (confirm('Hapus logic hasil ini?')) {
            router.delete(route('admin.outcomes.destroy', id));
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Edit ${assessment.title}`} />

            <div className="mx-auto flex h-full w-full max-w-5xl flex-1 flex-col gap-6 p-4">
                {/* Header Page */}
                <div className="flex flex-col justify-between gap-4 border-b border-sidebar-border/70 pb-6 md:flex-row md:items-center dark:border-sidebar-border">
                    <div className="flex items-center gap-4">
                        <Link
                            href={route('admin.assessments.index')}
                            className="rounded-full border border-sidebar-border/70 bg-white p-2 text-neutral-500 transition hover:text-neutral-900 dark:border-sidebar-border dark:bg-sidebar-accent/10 dark:text-neutral-400"
                        >
                            <ArrowLeft size={18} />
                        </Link>
                        <div>
                            <h1 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                                {assessment.title}
                            </h1>
                            <p className="text-sm text-neutral-500 dark:text-neutral-400">
                                Kelola konten asesmen.
                            </p>
                        </div>
                    </div>

                    {/* Tab Navigation */}
                    <div className="flex overflow-x-auto rounded-lg bg-neutral-100 p-1 dark:bg-neutral-900">
                        <button
                            onClick={() => setActiveTab('settings')}
                            className={`rounded-md px-4 py-2 text-sm font-bold whitespace-nowrap transition-all ${activeTab === 'settings' ? 'bg-white text-neutral-900 shadow dark:bg-neutral-800 dark:text-white' : 'text-neutral-500 hover:text-neutral-700'}`}
                        >
                            Pengaturan
                        </button>
                        <button
                            onClick={() => setActiveTab('questions')}
                            className={`rounded-md px-4 py-2 text-sm font-bold whitespace-nowrap transition-all ${activeTab === 'questions' ? 'bg-white text-neutral-900 shadow dark:bg-neutral-800 dark:text-white' : 'text-neutral-500 hover:text-neutral-700'}`}
                        >
                            Pertanyaan ({assessment.questions.length})
                        </button>
                        <button
                            onClick={() => setActiveTab('outcomes')}
                            className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-bold whitespace-nowrap transition-all ${activeTab === 'outcomes' ? 'bg-white text-neutral-900 shadow dark:bg-neutral-800 dark:text-white' : 'text-neutral-500 hover:text-neutral-700'}`}
                        >
                            <Award size={14} /> Logic Hasil (
                            {assessment.outcomes?.length || 0})
                        </button>
                    </div>
                </div>

                {/* --- TAB: SETTINGS --- */}
                {activeTab === 'settings' && (
                    <form
                        onSubmit={submitSettings}
                        className="grid animate-in grid-cols-1 gap-6 fade-in slide-in-from-bottom-2 lg:grid-cols-3"
                    >
                        <div className="space-y-6 lg:col-span-2">
                            <div className="rounded-xl border border-sidebar-border/70 bg-white p-6 shadow-sm dark:border-sidebar-border dark:bg-sidebar-accent/10">
                                <div className="space-y-4">
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                                            Judul
                                        </label>
                                        <input
                                            type="text"
                                            className="w-full rounded-md border border-neutral-200 bg-white px-3 py-2 text-sm dark:border-neutral-800 dark:bg-neutral-950 dark:text-white"
                                            value={data.title}
                                            onChange={(e) =>
                                                setData('title', e.target.value)
                                            }
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                                            Deskripsi
                                        </label>
                                        <textarea
                                            rows={4}
                                            className="w-full rounded-md border border-neutral-200 bg-white px-3 py-2 text-sm dark:border-neutral-800 dark:bg-neutral-950 dark:text-white"
                                            value={data.description}
                                            onChange={(e) =>
                                                setData(
                                                    'description',
                                                    e.target.value,
                                                )
                                            }
                                        ></textarea>
                                    </div>
                                </div>
                            </div>
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white shadow transition hover:bg-neutral-800 dark:bg-white dark:text-black"
                            >
                                Simpan Perubahan
                            </button>
                        </div>

                        <div className="space-y-6">
                            <div className="rounded-xl border border-sidebar-border/70 bg-white p-6 shadow-sm dark:border-sidebar-border dark:bg-sidebar-accent/10">
                                <h3 className="mb-4 text-xs font-bold tracking-wider text-neutral-500 uppercase">
                                    Cover Image
                                </h3>
                                {assessment.image && !data.image && (
                                    <img
                                        src={`/storage/${assessment.image}`}
                                        alt="Cover"
                                        className="mb-4 w-full rounded-lg border dark:border-neutral-700"
                                    />
                                )}
                                <input
                                    type="file"
                                    className="block w-full text-sm text-neutral-500 file:mr-4 file:rounded-full file:border-0 file:bg-neutral-100 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-neutral-700 hover:file:bg-neutral-200 dark:file:bg-neutral-800 dark:file:text-neutral-300"
                                    onChange={(e) =>
                                        setData(
                                            'image',
                                            e.target.files
                                                ? e.target.files[0]
                                                : null,
                                        )
                                    }
                                />
                            </div>
                        </div>
                    </form>
                )}

                {/* --- TAB: QUESTIONS (BUILDER) --- */}
                {activeTab === 'questions' && (
                    <div className="animate-in space-y-6 fade-in slide-in-from-bottom-2">
                        {/* Area Form Create/Edit */}
                        {(isCreatingQuestion || editingQuestion) && (
                            <QuestionForm
                                assessmentId={assessment.id}
                                question={editingQuestion} // Kalau null berarti create mode
                                onClose={() => {
                                    setIsCreatingQuestion(false);
                                    setEditingQuestion(null);
                                }}
                            />
                        )}

                        {/* Tombol Tambah Soal (Hanya muncul jika tidak sedang edit) */}
                        {!isCreatingQuestion && !editingQuestion && (
                            <button
                                onClick={() => setIsCreatingQuestion(true)}
                                className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-neutral-300 py-4 text-neutral-500 transition-all hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600 dark:border-neutral-700 dark:hover:bg-blue-900/10"
                            >
                                <Plus size={24} className="mb-1" />
                                <span className="font-bold">
                                    Tambah Pertanyaan Baru
                                </span>
                            </button>
                        )}

                        {/* List Soal */}
                        <div className="space-y-4">
                            {assessment.questions.length === 0 &&
                                !isCreatingQuestion && (
                                    <div className="py-10 text-center text-neutral-400">
                                        Belum ada pertanyaan.
                                    </div>
                                )}

                            {assessment.questions.map(
                                (q: any, index: number) => (
                                    <div
                                        key={q.id}
                                        className="group relative rounded-xl border border-sidebar-border/70 bg-white p-5 shadow-sm transition-all hover:shadow-md dark:border-sidebar-border dark:bg-sidebar-accent/10"
                                    >
                                        <div className="flex gap-4">
                                            <div className="flex h-10 w-10 flex-col items-center justify-center rounded-lg bg-neutral-100 font-bold text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400">
                                                {index + 1}
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="mb-2 text-lg font-medium text-neutral-900 dark:text-neutral-100">
                                                    {q.question_text}
                                                </h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {q.options.map(
                                                        (opt: any) => (
                                                            <span
                                                                key={opt.id}
                                                                className="inline-flex items-center rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs font-medium text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400"
                                                            >
                                                                {
                                                                    opt.option_text
                                                                }{' '}
                                                                <span className="ml-1.5 font-bold text-blue-600">
                                                                    +{opt.score}
                                                                </span>
                                                            </span>
                                                        ),
                                                    )}
                                                </div>
                                            </div>

                                            {/* Action Buttons */}
                                            <div className="flex flex-col gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                                                <button
                                                    onClick={() => {
                                                        setEditingQuestion(q);
                                                        setIsCreatingQuestion(
                                                            false,
                                                        );
                                                        window.scrollTo({
                                                            top: 0,
                                                            behavior: 'smooth',
                                                        });
                                                    }}
                                                    className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400"
                                                >
                                                    <Edit2 size={16} />
                                                </button>
                                                <button
                                                    onClick={() =>
                                                        deleteQuestion(q.id)
                                                    }
                                                    className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ),
                            )}
                        </div>
                    </div>
                )}

                {activeTab === 'outcomes' && (
                    <div className="animate-in space-y-6 fade-in slide-in-from-bottom-2">
                        {/* Form Create/Edit Outcome */}
                        {(isCreatingOutcome || editingOutcome) && (
                            <OutcomeForm
                                assessmentId={assessment.id}
                                outcome={editingOutcome}
                                onClose={() => {
                                    setIsCreatingOutcome(false);
                                    setEditingOutcome(null);
                                }}
                            />
                        )}

                        {/* Tombol Tambah Logic */}
                        {!isCreatingOutcome && !editingOutcome && (
                            <button
                                onClick={() => setIsCreatingOutcome(true)}
                                className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-neutral-300 py-4 text-neutral-500 transition-all hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600 dark:border-neutral-700 dark:hover:bg-blue-900/10"
                            >
                                <Plus size={24} className="mb-1" />
                                <span className="font-bold">
                                    Tambah Logic Hasil Baru
                                </span>
                            </button>
                        )}

                        {/* List Outcomes */}
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            {assessment.outcomes?.length === 0 &&
                                !isCreatingOutcome && (
                                    <div className="col-span-2 py-10 text-center text-neutral-400">
                                        Belum ada logic hasil.
                                    </div>
                                )}

                            {assessment.outcomes?.map((outcome: any) => (
                                <div
                                    key={outcome.id}
                                    className="group relative rounded-xl border border-sidebar-border/70 bg-white p-5 shadow-sm transition-all hover:shadow-md dark:border-sidebar-border dark:bg-sidebar-accent/10"
                                >
                                    <div className="absolute top-4 right-4 flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                                        <button
                                            onClick={() => {
                                                setEditingOutcome(outcome);
                                                setIsCreatingOutcome(false);
                                            }}
                                            className="rounded bg-blue-50 p-1.5 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400"
                                        >
                                            <Edit2 size={14} />
                                        </button>
                                        <button
                                            onClick={() =>
                                                deleteOutcome(outcome.id)
                                            }
                                            className="rounded bg-red-50 p-1.5 text-red-600 hover:bg-red-100 dark:bg-red-900/30 dark:text-red-400"
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    </div>

                                    <div className="mb-3">
                                        <span className="inline-block rounded-lg bg-neutral-900 px-3 py-1 text-xs font-bold text-white dark:bg-white dark:text-black">
                                            Skor: {outcome.min_score} -{' '}
                                            {outcome.max_score}
                                        </span>
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold text-neutral-900 dark:text-neutral-100">
                                        {outcome.result_title}
                                    </h4>
                                    <p className="line-clamp-2 text-sm text-neutral-500 dark:text-neutral-400">
                                        {outcome.result_description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
