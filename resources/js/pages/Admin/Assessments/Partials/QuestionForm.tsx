import { useForm } from '@inertiajs/react';
import { Plus, Save, Trash2, X } from 'lucide-react';

interface Option {
    id?: number;
    option_text: string;
    score: number;
}

interface Question {
    id?: number;
    question_text: string;
    type: string;
    order: number;
    options: Option[];
}

export default function QuestionForm({
    assessmentId,
    question,
    onClose,
}: {
    assessmentId: number;
    question?: Question;
    onClose: () => void;
}) {
    // Setup form default atau data existing
    const { data, setData, post, processing, errors, reset } = useForm({
        id: question?.id || null,
        question_text: question?.question_text || '',
        type: question?.type || 'single_choice',
        order: question?.order || 0,
        options: question?.options || [
            { option_text: '', score: 0 },
            { option_text: '', score: 0 },
        ],
    });

    const addOption = () => {
        setData('options', [...data.options, { option_text: '', score: 0 }]);
    };

    const removeOption = (index: number) => {
        const newOptions = [...data.options];
        newOptions.splice(index, 1);
        setData('options', newOptions);
    };

    const updateOption = (index: number, field: keyof Option, value: any) => {
        const newOptions = [...data.options];
        newOptions[index] = { ...newOptions[index], [field]: value };
        setData('options', newOptions);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('admin.questions.store', assessmentId), {
            onSuccess: () => {
                reset();
                onClose();
            },
        });
    };

    return (
        <div className="mb-6 rounded-xl border border-sidebar-border/70 bg-slate-50 p-6 dark:bg-slate-900">
            <div className="mb-4 flex items-center justify-between">
                <h3 className="font-bold text-neutral-900 dark:text-neutral-100">
                    {question ? 'Edit Pertanyaan' : 'Tambah Pertanyaan Baru'}
                </h3>
                <button
                    onClick={onClose}
                    className="text-neutral-500 hover:text-red-500"
                >
                    <X size={20} />
                </button>
            </div>

            <form onSubmit={submit} className="space-y-6">
                {/* Teks Pertanyaan */}
                <div>
                    <label className="mb-2 block text-sm font-medium dark:text-neutral-300">
                        Pertanyaan
                    </label>
                    <textarea
                        rows={2}
                        className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
                        value={data.question_text}
                        onChange={(e) =>
                            setData('question_text', e.target.value)
                        }
                        placeholder="Tulis pertanyaan di sini..."
                    ></textarea>
                    {errors.question_text && (
                        <div className="mt-1 text-xs text-red-500">
                            {errors.question_text}
                        </div>
                    )}
                </div>

                {/* Opsi Jawaban */}
                <div>
                    <label className="mb-2 block text-sm font-medium dark:text-neutral-300">
                        Opsi Jawaban & Skor
                    </label>
                    <div className="space-y-3">
                        {data.options.map((opt, idx) => (
                            <div key={idx} className="flex items-center gap-3">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-200 text-xs font-bold text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400">
                                    {String.fromCharCode(65 + idx)}
                                </div>
                                <input
                                    type="text"
                                    className="flex-1 rounded-lg border border-neutral-300 px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
                                    placeholder={`Jawaban ${String.fromCharCode(65 + idx)}`}
                                    value={opt.option_text}
                                    onChange={(e) =>
                                        updateOption(
                                            idx,
                                            'option_text',
                                            e.target.value,
                                        )
                                    }
                                />
                                <input
                                    type="number"
                                    className="w-20 rounded-lg border border-neutral-300 px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
                                    placeholder="Skor"
                                    value={opt.score}
                                    onChange={(e) =>
                                        updateOption(
                                            idx,
                                            'score',
                                            parseInt(e.target.value) || 0,
                                        )
                                    }
                                />
                                <button
                                    type="button"
                                    onClick={() => removeOption(idx)}
                                    className="text-neutral-400 transition hover:text-red-500"
                                    disabled={data.options.length <= 2}
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        ))}
                    </div>
                    {errors.options && (
                        <div className="mt-1 text-xs text-red-500">
                            {errors.options}
                        </div>
                    )}

                    <button
                        type="button"
                        onClick={addOption}
                        className="mt-3 flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
                    >
                        <Plus size={16} /> Tambah Opsi Lain
                    </button>
                </div>

                <div className="flex justify-end gap-3 border-t border-neutral-200 pt-4 dark:border-neutral-800">
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg px-4 py-2 text-sm font-medium text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800"
                    >
                        Batal
                    </button>
                    <button
                        type="submit"
                        disabled={processing}
                        className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-700"
                    >
                        <Save size={16} /> Simpan Pertanyaan
                    </button>
                </div>
            </form>
        </div>
    );
}
