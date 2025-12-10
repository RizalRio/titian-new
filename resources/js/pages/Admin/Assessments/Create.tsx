import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Image as ImageIcon, Save } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Asesmen', href: '/admin/assessments' },
    { title: 'Buat Baru', href: '#' },
];

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        description: '',
        image: null as File | null,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('admin.assessments.store'));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Buat Asesmen" />
            <div className="mx-auto flex h-full w-full max-w-3xl flex-1 flex-col gap-6 p-4">
                <div className="flex items-center gap-4">
                    <Link
                        href={route('admin.assessments.index')}
                        className="rounded-full border border-sidebar-border/70 bg-white p-2 text-neutral-500 transition-colors hover:bg-neutral-50 hover:text-neutral-900 dark:border-sidebar-border dark:bg-sidebar-accent/10 dark:text-neutral-400 dark:hover:text-white"
                    >
                        <ArrowLeft size={18} />
                    </Link>
                    <h1 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                        Buat Asesmen Baru
                    </h1>
                </div>

                <form onSubmit={submit} className="space-y-6">
                    <div className="space-y-4 rounded-xl border border-sidebar-border/70 bg-white p-6 shadow-sm dark:border-sidebar-border dark:bg-sidebar-accent/10">
                        <div>
                            <label className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                                Judul Asesmen
                            </label>
                            <input
                                type="text"
                                className="flex h-10 w-full rounded-md border border-neutral-200 bg-white px-3 py-2 text-sm placeholder:text-neutral-500 focus:ring-2 focus:ring-neutral-950 focus:outline-none dark:border-neutral-800 dark:bg-neutral-950 dark:placeholder:text-neutral-400"
                                value={data.title}
                                onChange={(e) =>
                                    setData('title', e.target.value)
                                }
                                placeholder="Misal: Cek Kesiapan Karir"
                            />
                            {errors.title && (
                                <p className="mt-1 text-xs text-red-500">
                                    {errors.title}
                                </p>
                            )}
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                                Deskripsi
                            </label>
                            <textarea
                                rows={3}
                                className="flex w-full rounded-md border border-neutral-200 bg-white px-3 py-2 text-sm placeholder:text-neutral-500 focus:ring-2 focus:ring-neutral-950 focus:outline-none dark:border-neutral-800 dark:bg-neutral-950 dark:placeholder:text-neutral-400"
                                value={data.description}
                                onChange={(e) =>
                                    setData('description', e.target.value)
                                }
                                placeholder="Penjelasan singkat tentang tes ini..."
                            ></textarea>
                            {errors.description && (
                                <p className="mt-1 text-xs text-red-500">
                                    {errors.description}
                                </p>
                            )}
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                                Cover Image
                            </label>
                            <label className="flex h-32 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-neutral-300 bg-neutral-50 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900/50 dark:hover:bg-neutral-800">
                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                    <ImageIcon className="mb-2 h-8 w-8 text-neutral-400" />
                                    <p className="text-xs text-neutral-500">
                                        Upload (Max 2MB)
                                    </p>
                                </div>
                                <input
                                    type="file"
                                    className="hidden"
                                    onChange={(e) =>
                                        setData(
                                            'image',
                                            e.target.files
                                                ? e.target.files[0]
                                                : null,
                                        )
                                    }
                                />
                            </label>
                            {data.image && (
                                <p className="mt-2 truncate text-xs text-green-600">
                                    File: {data.image.name}
                                </p>
                            )}
                        </div>
                    </div>
                    <button
                        onClick={submit}
                        disabled={processing}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white shadow transition-colors hover:bg-neutral-800 disabled:opacity-50 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
                    >
                        <Save size={16} />{' '}
                        {processing
                            ? 'Menyimpan...'
                            : 'Simpan & Lanjut Isi Soal'}
                    </button>
                </form>
            </div>
        </AppLayout>
    );
}
