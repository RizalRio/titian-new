import Pagination from '@/components/Pagination';
import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { Calendar, Mail, Search, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';

const breadcrumbs = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Pesan Masuk', href: '/admin/messages' },
];

export default function Index({
    messages,
    filters,
}: {
    messages: any;
    filters: any;
}) {
    const [search, setSearch] = useState(filters.search || '');

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            router.get(
                route('admin.messages.index'),
                { search: search },
                { preserveState: true, replace: true },
            );
        }, 500);
        return () => clearTimeout(delayDebounceFn);
    }, [search]);

    const handleDelete = (id: number) => {
        if (confirm('Hapus pesan ini permanen?')) {
            router.delete(route('admin.messages.destroy', id));
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Kotak Masuk" />

            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                {/* HEADER */}
                <div className="flex flex-col gap-1">
                    <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
                        Kotak Masuk
                    </h1>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400">
                        Total {messages.total} pesan diterima.
                    </p>
                </div>

                {/* MAIN CARD */}
                <div className="flex flex-1 flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
                    {/* TOOLBAR SEARCH */}
                    <div className="flex items-center justify-between border-b border-neutral-200 bg-white px-4 py-3 dark:border-neutral-800 dark:bg-neutral-950">
                        <div className="relative w-full max-w-sm">
                            <Search className="absolute top-2.5 left-2.5 h-4 w-4 text-neutral-500 dark:text-neutral-400" />
                            <input
                                type="text"
                                placeholder="Cari pengirim..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="h-9 w-full rounded-lg border border-neutral-200 bg-neutral-50 pr-4 pl-9 text-sm transition-colors outline-none focus:border-neutral-400 focus:ring-1 focus:ring-neutral-400 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white dark:placeholder-neutral-500 dark:focus:border-neutral-500"
                            />
                        </div>
                    </div>

                    {/* MESSAGE LIST */}
                    <div className="flex-1 overflow-auto bg-neutral-50 dark:bg-black/20">
                        {messages.data.length === 0 ? (
                            <div className="flex h-64 flex-col items-center justify-center text-neutral-400 dark:text-neutral-600">
                                <Mail size={48} className="mb-4 opacity-20" />
                                <p className="text-sm font-medium">
                                    Kotak masuk kosong.
                                </p>
                            </div>
                        ) : (
                            <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
                                {messages.data.map((msg: any) => (
                                    <div
                                        key={msg.id}
                                        // PERBAIKAN HOVER DI SINI:
                                        className="group flex flex-col gap-4 bg-white p-5 transition-colors hover:bg-neutral-50 sm:flex-row dark:bg-neutral-950 dark:hover:bg-neutral-900"
                                    >
                                        {/* Avatar Initials */}
                                        <div className="flex-shrink-0">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-blue-200 bg-blue-100 text-sm font-bold text-blue-600 dark:border-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
                                                {msg.name
                                                    .charAt(0)
                                                    .toUpperCase()}
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="min-w-0 flex-1 space-y-1">
                                            <div className="flex items-center justify-between">
                                                <h4 className="truncate text-sm font-bold text-neutral-900 dark:text-neutral-100">
                                                    {msg.name}
                                                </h4>
                                                <span className="flex flex-shrink-0 items-center gap-1 text-xs whitespace-nowrap text-neutral-500 dark:text-neutral-500">
                                                    <Calendar size={12} />
                                                    {new Date(
                                                        msg.created_at,
                                                    ).toLocaleDateString(
                                                        'id-ID',
                                                        {
                                                            day: 'numeric',
                                                            month: 'short',
                                                            hour: '2-digit',
                                                            minute: '2-digit',
                                                        },
                                                    )}
                                                </span>
                                            </div>

                                            <div className="text-xs text-neutral-500 dark:text-neutral-400">
                                                {msg.email}
                                            </div>

                                            <p className="mt-2 text-sm font-medium text-neutral-800 dark:text-neutral-300">
                                                {msg.subject ||
                                                    '(Tanpa Subjek)'}
                                            </p>

                                            <p className="line-clamp-2 text-sm leading-relaxed text-neutral-600 transition-all group-hover:line-clamp-none dark:text-neutral-400">
                                                {msg.content}
                                            </p>
                                        </div>

                                        {/* Action Button (Delete) */}
                                        <div className="flex-shrink-0 self-start opacity-100 transition-opacity sm:self-center sm:opacity-0 sm:group-hover:opacity-100">
                                            <button
                                                onClick={() =>
                                                    handleDelete(msg.id)
                                                }
                                                className="rounded-lg p-2 text-neutral-400 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 dark:hover:text-red-400"
                                                title="Hapus Pesan"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* PAGINATION FOOTER */}
                    <div className="border-t border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950">
                        <Pagination links={messages.links} />
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
