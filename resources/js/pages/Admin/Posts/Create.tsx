import RichEditor from '@/components/RichEditor'; // Pastikan path benar
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Image as ImageIcon, Save } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Artikel', href: '/admin/posts' },
    { title: 'Tulis Baru', href: '#' },
];

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        category: 'Umum',
        content: '',
        is_published: true,
        thumbnail: null as File | null,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('admin.posts.store'));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Tulis Artikel" />

            <div className="mx-auto flex h-full w-full max-w-6xl flex-1 flex-col gap-6 p-4">
                <div className="flex items-center gap-4">
                    <Link
                        href={route('admin.posts.index')}
                        className="rounded-full border border-sidebar-border/70 bg-white p-2 text-neutral-500 transition-colors hover:bg-neutral-50 hover:text-neutral-900 dark:border-sidebar-border dark:bg-sidebar-accent/10 dark:text-neutral-400 dark:hover:text-white"
                    >
                        <ArrowLeft size={18} />
                    </Link>
                    <div>
                        <h1 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                            Tulis Artikel Baru
                        </h1>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400">
                            Bagikan wawasan dan berita terbaru.
                        </p>
                    </div>
                </div>

                <form
                    onSubmit={submit}
                    className="grid grid-cols-1 gap-6 lg:grid-cols-3"
                >
                    {/* --- LEFT COLUMN (MAIN CONTENT) --- */}
                    <div className="space-y-6 lg:col-span-2">
                        <div className="rounded-xl border border-sidebar-border/70 bg-white p-6 shadow-sm dark:border-sidebar-border dark:bg-sidebar-accent/10">
                            <div className="space-y-4">
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                                        Judul Artikel
                                    </label>
                                    <input
                                        type="text"
                                        className="flex h-10 w-full rounded-md border border-neutral-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-neutral-500 focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:outline-none dark:border-neutral-800 dark:bg-neutral-950 dark:ring-offset-neutral-950 dark:placeholder:text-neutral-400 dark:focus-visible:ring-neutral-300"
                                        value={data.title}
                                        onChange={(e) =>
                                            setData('title', e.target.value)
                                        }
                                        placeholder="Judul yang menarik..."
                                    />
                                    {errors.title && (
                                        <p className="mt-1 text-xs text-red-500">
                                            {errors.title}
                                        </p>
                                    )}
                                </div>

                                {/* Rich Editor */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                                        Konten Artikel
                                    </label>
                                    <div className="min-h-[400px]">
                                        <RichEditor
                                            value={data.content}
                                            onChange={(html) =>
                                                setData('content', html)
                                            }
                                            placeholder="Mulai menulis cerita Anda..."
                                        />
                                    </div>
                                    {errors.content && (
                                        <p className="mt-1 text-xs text-red-500">
                                            {errors.content}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* --- RIGHT COLUMN (META) --- */}
                    <div className="space-y-6">
                        {/* Status */}
                        <div className="rounded-xl border border-sidebar-border/70 bg-white p-6 shadow-sm dark:border-sidebar-border dark:bg-sidebar-accent/10">
                            <h3 className="mb-4 text-xs font-bold tracking-wider text-neutral-500 uppercase">
                                Status
                            </h3>
                            <div className="mb-4 flex items-center justify-between">
                                <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                                    Publikasikan?
                                </span>
                                <label className="relative inline-flex cursor-pointer items-center">
                                    <input
                                        type="checkbox"
                                        className="peer sr-only"
                                        checked={data.is_published}
                                        onChange={(e) =>
                                            setData(
                                                'is_published',
                                                e.target.checked,
                                            )
                                        }
                                    />
                                    <div className="peer h-6 w-11 rounded-full bg-neutral-200 peer-checked:bg-neutral-900 peer-focus:outline-none after:absolute after:top-[2px] after:left-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:after:translate-x-full dark:bg-neutral-700 dark:peer-checked:bg-white dark:peer-checked:after:bg-black"></div>
                                </label>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                                    Kategori
                                </label>
                                <select
                                    className="flex h-10 w-full rounded-md border border-neutral-200 bg-white px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:outline-none dark:border-neutral-800 dark:bg-neutral-950 dark:text-white"
                                    value={data.category}
                                    onChange={(e) =>
                                        setData('category', e.target.value)
                                    }
                                >
                                    <option value="Umum">Umum</option>
                                    <option value="Tips Karir">
                                        Tips Karir
                                    </option>
                                    <option value="Pengembangan Diri">
                                        Pengembangan Diri
                                    </option>
                                    <option value="Berita">
                                        Berita & Event
                                    </option>
                                </select>
                            </div>
                        </div>

                        {/* Thumbnail */}
                        <div className="rounded-xl border border-sidebar-border/70 bg-white p-6 shadow-sm dark:border-sidebar-border dark:bg-sidebar-accent/10">
                            <h3 className="mb-4 text-xs font-bold tracking-wider text-neutral-500 uppercase">
                                Thumbnail
                            </h3>

                            <div>
                                <label className="flex h-40 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-neutral-300 bg-neutral-50 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900/50 dark:hover:bg-neutral-800">
                                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                        <ImageIcon className="mb-2 h-8 w-8 text-neutral-400" />
                                        <p className="text-xs text-neutral-500">
                                            Upload Cover (Max 2MB)
                                        </p>
                                    </div>
                                    <input
                                        type="file"
                                        className="hidden"
                                        onChange={(e) =>
                                            setData(
                                                'thumbnail',
                                                e.target.files
                                                    ? e.target.files[0]
                                                    : null,
                                            )
                                        }
                                    />
                                </label>
                                {data.thumbnail && (
                                    <p className="mt-2 truncate text-xs text-green-600">
                                        File: {data.thumbnail.name}
                                    </p>
                                )}
                                {errors.thumbnail && (
                                    <p className="mt-1 text-xs text-red-500">
                                        {errors.thumbnail}
                                    </p>
                                )}
                            </div>
                        </div>

                        <button
                            onClick={submit}
                            disabled={processing}
                            className="flex w-full items-center justify-center gap-2 rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white shadow transition-colors hover:bg-neutral-800 disabled:opacity-50 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
                        >
                            <Save size={16} />
                            {processing ? 'Menyimpan...' : 'Terbitkan Artikel'}
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
