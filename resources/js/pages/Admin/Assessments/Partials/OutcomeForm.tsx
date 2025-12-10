import { useForm } from '@inertiajs/react';
import { Save, X } from 'lucide-react';

interface Outcome {
    id?: number;
    min_score: number;
    max_score: number;
    result_title: string;
    result_description: string;
}

export default function OutcomeForm({
    assessmentId,
    outcome,
    onClose,
}: {
    assessmentId: number;
    outcome?: Outcome;
    onClose: () => void;
}) {
    const { data, setData, post, processing, errors, reset } = useForm({
        id: outcome?.id || null,
        min_score: outcome?.min_score || 0,
        max_score: outcome?.max_score || 10,
        result_title: outcome?.result_title || '',
        result_description: outcome?.result_description || '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('admin.outcomes.store', assessmentId), {
            onSuccess: () => {
                reset();
                onClose();
            },
        });
    };

    return (
        <div className="mb-6 animate-in rounded-xl border border-sidebar-border/70 bg-neutral-50 p-6 fade-in slide-in-from-top-2 dark:bg-slate-900">
            <div className="mb-4 flex items-center justify-between">
                <h3 className="font-bold text-neutral-900 dark:text-neutral-100">
                    {outcome ? 'Edit Logic Hasil' : 'Tambah Logic Baru'}
                </h3>
                <button
                    onClick={onClose}
                    className="text-neutral-500 hover:text-red-500"
                >
                    <X size={20} />
                </button>
            </div>

            <form onSubmit={submit} className="space-y-4">
                {/* Range Skor */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="mb-1 block text-xs font-bold text-neutral-500 uppercase">
                            Min Skor
                        </label>
                        <input
                            type="number"
                            className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
                            value={data.min_score}
                            onChange={(e) =>
                                setData('min_score', parseInt(e.target.value))
                            }
                        />
                        {errors.min_score && (
                            <p className="mt-1 text-xs text-red-500">
                                {errors.min_score}
                            </p>
                        )}
                    </div>
                    <div>
                        <label className="mb-1 block text-xs font-bold text-neutral-500 uppercase">
                            Max Skor
                        </label>
                        <input
                            type="number"
                            className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
                            value={data.max_score}
                            onChange={(e) =>
                                setData('max_score', parseInt(e.target.value))
                            }
                        />
                        {errors.max_score && (
                            <p className="mt-1 text-xs text-red-500">
                                {errors.max_score}
                            </p>
                        )}
                    </div>
                </div>

                {/* Judul Hasil */}
                <div>
                    <label className="mb-2 block text-sm font-medium dark:text-neutral-300">
                        Judul Hasil
                    </label>
                    <input
                        type="text"
                        className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
                        placeholder="Contoh: Sangat Baik / Perlu Perbaikan"
                        value={data.result_title}
                        onChange={(e) =>
                            setData('result_title', e.target.value)
                        }
                    />
                    {errors.result_title && (
                        <p className="mt-1 text-xs text-red-500">
                            {errors.result_title}
                        </p>
                    )}
                </div>

                {/* Deskripsi */}
                <div>
                    <label className="mb-2 block text-sm font-medium dark:text-neutral-300">
                        Penjelasan Detail
                    </label>
                    <textarea
                        rows={3}
                        className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
                        placeholder="Apa arti dari skor ini? Berikan saran..."
                        value={data.result_description}
                        onChange={(e) =>
                            setData('result_description', e.target.value)
                        }
                    ></textarea>
                    {errors.result_description && (
                        <p className="mt-1 text-xs text-red-500">
                            {errors.result_description}
                        </p>
                    )}
                </div>

                <div className="flex justify-end gap-3 pt-2">
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg px-4 py-2 text-sm font-medium text-neutral-600 hover:bg-neutral-200 dark:text-neutral-400 dark:hover:bg-neutral-800"
                    >
                        Batal
                    </button>
                    <button
                        type="submit"
                        disabled={processing}
                        className="flex items-center gap-2 rounded-lg bg-neutral-900 px-4 py-2 text-sm font-bold text-white hover:bg-black dark:bg-white dark:text-black dark:hover:bg-neutral-200"
                    >
                        <Save size={16} /> Simpan Logic
                    </button>
                </div>
            </form>
        </div>
    );
}
