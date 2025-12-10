import PublicLayout from '@/layouts/PublicLayout';
import { Link, router } from '@inertiajs/react';
import { ArrowRight, Calendar, Search, Tag, User } from 'lucide-react';
import { useState } from 'react';

// Fungsi pendekin teks
const truncate = (str: string, n: number) => {
    return str?.length > n ? str.substr(0, n - 1) + '...' : str;
};

export default function Index({ posts, filters }: any) {
    const [search, setSearch] = useState(filters.search || '');

    const handleSearch = (e: any) => {
        e.preventDefault();
        router.get('/articles', { search }, { preserveState: true });
    };

    return (
        <PublicLayout title="Artikel & Berita">
            {/* HERO */}
            <section className="bg-[#F8FAFC] px-4 pt-32 pb-16">
                <div className="mx-auto max-w-4xl text-center">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold tracking-wider text-blue-600 uppercase">
                        Blog & Wawasan
                    </span>
                    <h1 className="mt-6 mb-6 text-4xl font-bold text-slate-900 md:text-5xl">
                        Inspirasi untuk{' '}
                        <span className="text-blue-600">Pertumbuhanmu</span>
                    </h1>
                    <p className="mx-auto mb-8 max-w-2xl text-lg text-slate-500">
                        Temukan artikel terbaru seputar pengembangan diri,
                        karir, psikologi, dan tips produktivitas.
                    </p>

                    {/* Search Bar */}
                    <form
                        onSubmit={handleSearch}
                        className="relative mx-auto max-w-lg"
                    >
                        <input
                            type="text"
                            placeholder="Cari topik artikel..."
                            className="w-full rounded-2xl border-none py-4 pr-4 pl-12 shadow-lg shadow-blue-100 transition-all focus:ring-2 focus:ring-blue-500"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <Search className="absolute top-4 left-4 text-slate-400" />
                    </form>
                </div>
            </section>

            {/* LIST ARTICLE */}
            <section className="bg-white px-4 py-16">
                <div className="mx-auto max-w-7xl">
                    {/* Category Filter (Contoh Statis) */}
                    <div className="mb-12 flex flex-wrap justify-center gap-3">
                        {['Semua', 'Karir', 'Psikologi', 'Tips', 'Berita'].map(
                            (cat) => (
                                <button
                                    key={cat}
                                    className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-blue-500 hover:text-blue-600"
                                >
                                    {cat}
                                </button>
                            ),
                        )}
                    </div>

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {posts.data.map((post: any) => (
                            <Link
                                key={post.id}
                                href={`/article/${post.slug}`}
                                className="group flex flex-col overflow-hidden rounded-[2rem] border border-slate-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                            >
                                {/* Thumbnail */}
                                <div className="relative h-56 w-full overflow-hidden">
                                    {post.thumbnail ? (
                                        <img
                                            src={`/storage/${post.thumbnail}`}
                                            alt={post.title}
                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center bg-slate-100 text-slate-400">
                                            No Image
                                        </div>
                                    )}
                                    <div className="absolute top-4 left-4 flex items-center gap-1 rounded-lg bg-white/90 px-3 py-1 text-xs font-bold text-blue-600 shadow-sm backdrop-blur">
                                        <Tag size={12} /> {post.category}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="flex flex-1 flex-col p-6">
                                    <div className="mb-4 flex items-center gap-4 text-xs text-slate-400">
                                        <span className="flex items-center gap-1">
                                            <Calendar size={12} />{' '}
                                            {new Date(
                                                post.created_at,
                                            ).toLocaleDateString('id-ID')}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <User size={12} />{' '}
                                            {post.author?.name || 'Admin'}
                                        </span>
                                    </div>

                                    <h3 className="mb-3 line-clamp-2 text-xl font-bold text-slate-900 transition-colors group-hover:text-blue-600">
                                        {post.title}
                                    </h3>

                                    <p className="mb-6 line-clamp-3 text-sm leading-relaxed text-slate-500">
                                        {post.excerpt ||
                                            truncate(
                                                post.content.replace(
                                                    /<[^>]+>/g,
                                                    '',
                                                ),
                                                120,
                                            )}
                                    </p>

                                    <div className="mt-auto flex items-center gap-2 text-sm font-bold text-blue-600">
                                        Baca Selengkapnya{' '}
                                        <ArrowRight
                                            size={16}
                                            className="transition-transform group-hover:translate-x-1"
                                        />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="mt-12 flex justify-center gap-2">
                        {posts.links.map((link: any, i: number) =>
                            link.url ? (
                                <Link
                                    key={i}
                                    href={link.url}
                                    className={`rounded-lg px-4 py-2 text-sm font-bold transition ${link.active ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                                    dangerouslySetInnerHTML={{
                                        __html: link.label,
                                    }}
                                />
                            ) : null,
                        )}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
