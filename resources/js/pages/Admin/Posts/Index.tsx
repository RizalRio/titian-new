import Pagination from '@/components/Pagination';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { FileText, Pencil, Plus, Search, Trash2, User } from 'lucide-react';
import { useEffect, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Artikel', href: '/admin/posts' },
];

export default function Index({
    posts,
    filters,
}: {
    posts: any;
    filters: any;
}) {
    const [search, setSearch] = useState(filters.search || '');

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            router.get(
                route('admin.posts.index'),
                { search: search },
                { preserveState: true, replace: true },
            );
        }, 500);
        return () => clearTimeout(delayDebounceFn);
    }, [search]);

    const handleDelete = (id: number) => {
        if (confirm('Hapus artikel ini secara permanen?')) {
            router.delete(route('admin.posts.destroy', id));
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Kelola Artikel" />

            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                {/* HEADER */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                            Artikel & Berita
                        </h1>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400">
                            Total {posts.total} artikel diterbitkan.
                        </p>
                    </div>

                    <Link
                        href={route('admin.posts.create')}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
                    >
                        <Plus size={16} /> Tulis Artikel
                    </Link>
                </div>

                {/* TABLE CARD */}
                <div className="flex flex-1 flex-col overflow-hidden rounded-xl border border-sidebar-border/70 bg-white shadow-sm dark:border-sidebar-border dark:bg-sidebar-accent/10">
                    {/* Search Toolbar */}
                    <div className="border-b border-sidebar-border/70 px-4 py-3 dark:border-sidebar-border">
                        <div className="relative max-w-sm">
                            <Search className="absolute top-2.5 left-2.5 h-4 w-4 text-neutral-500" />
                            <input
                                type="text"
                                placeholder="Cari judul artikel..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="h-9 w-full rounded-md border border-neutral-200 bg-transparent pr-4 pl-9 text-sm outline-none focus:border-neutral-400 focus:ring-1 focus:ring-neutral-400 dark:border-neutral-700 dark:text-white"
                            />
                        </div>
                    </div>

                    {/* Table */}
                    <div className="flex-1 overflow-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-neutral-50 text-neutral-500 dark:bg-neutral-800/50 dark:text-neutral-400">
                                <tr className="border-b border-sidebar-border/70 dark:border-sidebar-border">
                                    <th className="px-6 py-3 font-medium">
                                        Cover
                                    </th>
                                    <th className="px-6 py-3 font-medium">
                                        Judul & Kategori
                                    </th>
                                    <th className="px-6 py-3 font-medium">
                                        Penulis
                                    </th>
                                    <th className="px-6 py-3 font-medium">
                                        Status
                                    </th>
                                    <th className="px-6 py-3 text-right font-medium">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-sidebar-border/70 dark:divide-sidebar-border">
                                {posts.data.map((post: any) => (
                                    <tr
                                        key={post.id}
                                        className="transition-colors hover:bg-neutral-50/50 dark:hover:bg-neutral-800/50"
                                    >
                                        <td className="px-6 py-3">
                                            <div className="h-12 w-16 overflow-hidden rounded-md border border-neutral-200 bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800">
                                                {post.thumbnail ? (
                                                    <img
                                                        src={`/storage/${post.thumbnail}`}
                                                        alt={post.title}
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="flex h-full w-full items-center justify-center text-neutral-400">
                                                        <FileText size={20} />
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-3">
                                            <div className="line-clamp-1 font-medium text-neutral-900 dark:text-neutral-100">
                                                {post.title}
                                            </div>
                                            <div className="mt-1 inline-flex items-center rounded-md border border-neutral-200 bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-600 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-400">
                                                {post.category}
                                            </div>
                                        </td>
                                        <td className="px-6 py-3">
                                            <div className="flex items-center gap-2 text-neutral-500 dark:text-neutral-400">
                                                <User size={14} />
                                                <span className="text-xs">
                                                    {post.author?.name ||
                                                        'Admin'}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-3">
                                            <span
                                                className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${
                                                    post.is_published
                                                        ? 'border-green-200 bg-green-50 text-green-700 dark:border-green-800 dark:bg-green-900/30 dark:text-green-400'
                                                        : 'border-neutral-200 bg-neutral-100 text-neutral-600 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-400'
                                                }`}
                                            >
                                                {post.is_published
                                                    ? 'Published'
                                                    : 'Draft'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-3 text-right">
                                            <div className="flex justify-end gap-2">
                                                <Link
                                                    href={route(
                                                        'admin.posts.edit',
                                                        post.id,
                                                    )}
                                                    className="rounded-md p-1.5 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white"
                                                >
                                                    <Pencil size={16} />
                                                </Link>
                                                <button
                                                    onClick={() =>
                                                        handleDelete(post.id)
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

                    {/* Pagination Footer */}
                    <div className="border-t border-sidebar-border/70 p-4 dark:border-sidebar-border">
                        <Pagination links={posts.links} />
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
