import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { BrainCircuit, Briefcase, Clock, FileText, Mail } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
];

export default function Dashboard({
    stats,
    recent_messages,
    latest_posts,
}: any) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Admin Dashboard" />

            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-6">
                {/* 1. WELCOME BANNER */}
                <div className="relative overflow-hidden rounded-2xl bg-neutral-900 p-8 text-white shadow-xl dark:border dark:border-neutral-800">
                    <div className="relative z-10">
                        <h1 className="mb-2 text-2xl font-bold">
                            Selamat Datang, Admin! 👋
                        </h1>
                        <p className="max-w-xl text-neutral-400">
                            Ini adalah pusat kontrol website Titian Indonesia.
                            Pantau pesan masuk dan kelola konten terbaru dari
                            sini.
                        </p>
                    </div>
                    {/* Decor */}
                    <div className="pointer-events-none absolute top-0 right-0 h-64 w-64 translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-800 opacity-50 blur-3xl"></div>
                </div>

                {/* 2. STATS GRID */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Card Pesan */}
                    <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
                        <div className="flex items-center gap-4">
                            <div className="rounded-xl bg-blue-50 p-3 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                                <Mail size={24} />
                            </div>
                            <div>
                                <p className="text-xs font-bold tracking-wider text-neutral-500 uppercase dark:text-neutral-400">
                                    Pesan Masuk
                                </p>
                                <h3 className="text-2xl font-bold text-neutral-900 dark:text-white">
                                    {stats.messages}
                                </h3>
                            </div>
                        </div>
                    </div>

                    {/* Card Artikel */}
                    <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
                        <div className="flex items-center gap-4">
                            <div className="rounded-xl bg-purple-50 p-3 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400">
                                <FileText size={24} />
                            </div>
                            <div>
                                <p className="text-xs font-bold tracking-wider text-neutral-500 uppercase dark:text-neutral-400">
                                    Total Artikel
                                </p>
                                <h3 className="text-2xl font-bold text-neutral-900 dark:text-white">
                                    {stats.posts}
                                </h3>
                            </div>
                        </div>
                    </div>

                    {/* Card Layanan */}
                    <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
                        <div className="flex items-center gap-4">
                            <div className="rounded-xl bg-green-50 p-3 text-green-600 dark:bg-green-900/20 dark:text-green-400">
                                <Briefcase size={24} />
                            </div>
                            <div>
                                <p className="text-xs font-bold tracking-wider text-neutral-500 uppercase dark:text-neutral-400">
                                    Layanan Aktif
                                </p>
                                <h3 className="text-2xl font-bold text-neutral-900 dark:text-white">
                                    {stats.services}
                                </h3>
                            </div>
                        </div>
                    </div>

                    {/* Card Asesmen */}
                    <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
                        <div className="flex items-center gap-4">
                            <div className="rounded-xl bg-orange-50 p-3 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400">
                                <BrainCircuit size={24} />
                            </div>
                            <div>
                                <p className="text-xs font-bold tracking-wider text-neutral-500 uppercase dark:text-neutral-400">
                                    Alat Tes
                                </p>
                                <h3 className="text-2xl font-bold text-neutral-900 dark:text-white">
                                    {stats.assessments}
                                </h3>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    {/* 3. RECENT MESSAGES (KOLOM KIRI - LEBAR) */}
                    <div className="flex flex-col rounded-xl border border-neutral-200 bg-white shadow-sm lg:col-span-2 dark:border-neutral-800 dark:bg-neutral-950">
                        <div className="flex items-center justify-between border-b border-neutral-200 p-6 dark:border-neutral-800">
                            <h3 className="font-bold text-neutral-900 dark:text-white">
                                Pesan Terbaru
                            </h3>
                            <Link
                                href={route('admin.messages.index')}
                                className="text-sm font-bold text-blue-600 hover:text-blue-700 hover:underline"
                            >
                                Lihat Semua
                            </Link>
                        </div>

                        <div className="flex-1 divide-y divide-neutral-100 overflow-auto dark:divide-neutral-800">
                            {recent_messages.length === 0 ? (
                                <div className="p-8 text-center text-neutral-400">
                                    Belum ada pesan masuk.
                                </div>
                            ) : (
                                recent_messages.map((msg: any) => (
                                    <div
                                        key={msg.id}
                                        className="p-4 transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-900"
                                    >
                                        <div className="mb-1 flex items-start justify-between">
                                            <h4 className="text-sm font-bold text-neutral-900 dark:text-neutral-200">
                                                {msg.name}
                                            </h4>
                                            <span className="flex items-center gap-1 text-xs whitespace-nowrap text-neutral-400">
                                                <Clock size={10} />
                                                {new Date(
                                                    msg.created_at,
                                                ).toLocaleDateString('id-ID', {
                                                    day: 'numeric',
                                                    month: 'short',
                                                })}
                                            </span>
                                        </div>
                                        <p className="mb-1 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                                            {msg.subject || 'Tanpa Subjek'}
                                        </p>
                                        <p className="line-clamp-1 text-sm text-neutral-600 dark:text-neutral-400">
                                            {msg.content}
                                        </p>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* 4. LATEST POSTS (KOLOM KANAN) */}
                    <div className="flex flex-col rounded-xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
                        <div className="flex items-center justify-between border-b border-neutral-200 p-6 dark:border-neutral-800">
                            <h3 className="font-bold text-neutral-900 dark:text-white">
                                Artikel Terbaru
                            </h3>
                            <Link
                                href={route('admin.posts.create')}
                                className="text-sm font-bold text-blue-600 hover:text-blue-700 hover:underline"
                            >
                                + Tulis
                            </Link>
                        </div>

                        <div className="space-y-4 p-4">
                            {latest_posts.length === 0 ? (
                                <div className="py-4 text-center text-neutral-400">
                                    Belum ada artikel.
                                </div>
                            ) : (
                                latest_posts.map((post: any) => (
                                    <div
                                        key={post.id}
                                        className="group flex gap-4"
                                    >
                                        <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100 dark:border-neutral-800">
                                            {post.thumbnail ? (
                                                <img
                                                    src={`/storage/${post.thumbnail}`}
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-full w-full items-center justify-center text-neutral-300">
                                                    <FileText size={20} />
                                                </div>
                                            )}
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <h4 className="mb-1 line-clamp-2 text-sm font-bold text-neutral-900 transition-colors group-hover:text-blue-600 dark:text-neutral-200">
                                                <Link
                                                    href={route(
                                                        'admin.posts.edit',
                                                        post.id,
                                                    )}
                                                >
                                                    {post.title}
                                                </Link>
                                            </h4>
                                            <span className="inline-flex items-center rounded-md bg-neutral-100 px-2 py-0.5 text-[10px] font-medium text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400">
                                                {post.category}
                                            </span>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
