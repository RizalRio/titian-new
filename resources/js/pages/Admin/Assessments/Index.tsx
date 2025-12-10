import Pagination from '@/components/Pagination';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import {
    BrainCircuit,
    FileQuestion,
    Pencil,
    Plus,
    Search,
    Trash2,
} from 'lucide-react';
import { useEffect, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Asesmen', href: '/admin/assessments' },
];

export default function Index({
    assessments,
    filters,
}: {
    assessments: any;
    filters: any;
}) {
    const [search, setSearch] = useState(filters.search || '');

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            router.get(
                route('admin.assessments.index'),
                { search: search },
                { preserveState: true, replace: true },
            );
        }, 500);
        return () => clearTimeout(delayDebounceFn);
    }, [search]);

    const handleDelete = (id: number) => {
        if (confirm('Hapus asesmen ini beserta seluruh soalnya?')) {
            router.delete(route('admin.assessments.destroy', id));
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Kelola Asesmen" />

            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                            Daftar Asesmen
                        </h1>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400">
                            Total {assessments.total} alat tes tersedia.
                        </p>
                    </div>
                    <Link
                        href={route('admin.assessments.create')}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
                    >
                        <Plus size={16} /> Buat Kuis Baru
                    </Link>
                </div>

                <div className="flex flex-1 flex-col overflow-hidden rounded-xl border border-sidebar-border/70 bg-white shadow-sm dark:border-sidebar-border dark:bg-sidebar-accent/10">
                    <div className="border-b border-sidebar-border/70 px-4 py-3 dark:border-sidebar-border">
                        <div className="relative max-w-sm">
                            <Search className="absolute top-2.5 left-2.5 h-4 w-4 text-neutral-500" />
                            <input
                                type="text"
                                placeholder="Cari kuis..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="h-9 w-full rounded-md border border-neutral-200 bg-transparent pr-4 pl-9 text-sm outline-none focus:border-neutral-400 focus:ring-1 focus:ring-neutral-400 dark:border-neutral-700 dark:text-white"
                            />
                        </div>
                    </div>

                    <div className="flex-1 overflow-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-neutral-50 text-neutral-500 dark:bg-neutral-800/50 dark:text-neutral-400">
                                <tr className="border-b border-sidebar-border/70 dark:border-sidebar-border">
                                    <th className="px-6 py-3 font-medium">
                                        Cover
                                    </th>
                                    <th className="px-6 py-3 font-medium">
                                        Judul Kuis
                                    </th>
                                    <th className="px-6 py-3 font-medium">
                                        Jumlah Soal
                                    </th>
                                    <th className="px-6 py-3 font-medium">
                                        Tanggal
                                    </th>
                                    <th className="px-6 py-3 text-right font-medium">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-sidebar-border/70 dark:divide-sidebar-border">
                                {assessments.data.map((item: any) => (
                                    <tr
                                        key={item.id}
                                        className="transition-colors hover:bg-neutral-50/50 dark:hover:bg-neutral-800/50"
                                    >
                                        <td className="px-6 py-3">
                                            <div className="h-10 w-10 overflow-hidden rounded-md border border-neutral-200 bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800">
                                                {item.image ? (
                                                    <img
                                                        src={`/storage/${item.image}`}
                                                        alt={item.title}
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="flex h-full w-full items-center justify-center text-neutral-400">
                                                        <BrainCircuit
                                                            size={16}
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-3">
                                            <div className="font-medium text-neutral-900 dark:text-neutral-100">
                                                {item.title}
                                            </div>
                                            <div className="max-w-[200px] truncate text-xs text-neutral-500">
                                                {item.description}
                                            </div>
                                        </td>
                                        <td className="px-6 py-3">
                                            <div className="inline-flex items-center gap-1 rounded-full bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300">
                                                <FileQuestion size={12} />{' '}
                                                {item.questions_count} Soal
                                            </div>
                                        </td>
                                        <td className="px-6 py-3 text-neutral-500 dark:text-neutral-400">
                                            {new Date(
                                                item.created_at,
                                            ).toLocaleDateString('id-ID')}
                                        </td>
                                        <td className="px-6 py-3 text-right">
                                            <div className="flex justify-end gap-2">
                                                <Link
                                                    href={route(
                                                        'admin.assessments.edit',
                                                        item.id,
                                                    )}
                                                    className="rounded-md p-1.5 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white"
                                                >
                                                    <Pencil size={16} />
                                                </Link>
                                                <button
                                                    onClick={() =>
                                                        handleDelete(item.id)
                                                    }
                                                    className="rounded-md p-1.5 text-neutral-500 hover:bg-red-50 hover:text-red-600 dark:text-neutral-400 dark:hover:bg-red-900/20 dark:hover:text-red-400"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="border-t border-sidebar-border/70 p-4 dark:border-sidebar-border">
                        <Pagination links={assessments.links} />
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
