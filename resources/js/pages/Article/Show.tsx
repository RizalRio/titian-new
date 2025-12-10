import PublicLayout from '@/layouts/PublicLayout';
import { Link } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowRight,
    Calendar,
    Clock,
    Facebook,
    Image as ImageIcon,
    MessageCircle,
    Twitter,
} from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Show({ post, relatedPosts }: any) {
    const [scrollProgress, setScrollProgress] = useState(0);

    // Helper: Hitung Waktu Baca
    const calculateReadTime = (text: string) => {
        const words = text.replace(/<[^>]+>/g, '').split(' ').length;
        return Math.ceil(words / 200);
    };

    const readTime = calculateReadTime(post.content);

    useEffect(() => {
        const updateScroll = () => {
            const totalHeight =
                document.documentElement.scrollHeight - window.innerHeight;
            const progress = (window.scrollY / totalHeight) * 100;
            setScrollProgress(progress);
        };
        window.addEventListener('scroll', updateScroll);
        return () => window.removeEventListener('scroll', updateScroll);
    }, []);

    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
    const shareText = `Baca artikel menarik ini: ${post.title}`;

    return (
        <PublicLayout
            title={post.title}
            description={post.excerpt}
            image={post.thumbnail}
        >
            {/* Reading Progress Bar */}
            <div className="fixed top-0 left-0 z-50 h-1 w-full bg-slate-100">
                <div
                    className="h-full bg-blue-600 transition-all duration-100 ease-out"
                    style={{ width: `${scrollProgress}%` }}
                />
            </div>

            <style>{`
                /* --- TYPOGRAPHY SYSTEM --- */
                .article-body {
                    font-family: 'Merriweather', 'Georgia', serif; 
                    color: #334155; 
                    font-size: 1.125rem; 
                    line-height: 1.9;
                    text-align: justify; /* Rata Kiri-Kanan */
                    hyphens: auto; 
                    
                    overflow-wrap: break-word;
                    word-wrap: break-word; 
                    word-break: break-word;
                    width: 100%;
                }

                .article-body * { max-width: 100% !important; box-sizing: border-box; }

                /* Override Justify untuk elemen tertentu */
                .article-body h1, .article-body h2, .article-body h3, 
                .article-body img, .article-body blockquote { text-align: left; }

                /* Headings */
                .article-body h1, .article-body h2, .article-body h3 {
                    font-family: system-ui, sans-serif;
                    color: #0f172a;
                    font-weight: 800;
                    margin-top: 2.5rem;
                    margin-bottom: 1rem;
                    line-height: 1.25;
                }
                .article-body h2 { font-size: 1.75rem; }
                .article-body h3 { font-size: 1.4rem; }

                /* Media */
                .article-body img, .article-body iframe {
                    width: 100% !important;
                    height: auto !important;
                    border-radius: 0.75rem;
                    margin: 2.5rem 0;
                    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
                    display: block;
                }

                /* Blockquote */
                .article-body blockquote {
                    font-family: system-ui, sans-serif;
                    font-size: 1.2rem;
                    font-weight: 500;
                    color: #1e40af;
                    border-left: 4px solid #3b82f6;
                    background: #f0f9ff;
                    padding: 1.5rem 2rem;
                    margin: 2.5rem 0;
                    border-radius: 0 0.75rem 0.75rem 0;
                    font-style: italic;
                }

                /* Lists */
                .article-body ul, .article-body ol { margin-bottom: 1.5rem; padding-left: 1.5rem; }
                .article-body li { margin-bottom: 0.5rem; }
                .article-body ul { list-style-type: disc; }
                .article-body ol { list-style-type: decimal; }

                /* Links */
                .article-body a {
                    color: #2563eb;
                    text-decoration: underline;
                    text-underline-offset: 3px;
                    word-break: break-all; 
                }
            `}</style>

            <div className="min-h-screen overflow-x-hidden bg-white pt-28 pb-0">
                {/* 1. HEADER ARTIKEL */}
                <div className="mx-auto mb-12 max-w-4xl px-4 text-center sm:px-6">
                    <Link
                        href="/articles"
                        className="mb-8 inline-flex items-center gap-2 text-sm font-bold tracking-wider text-slate-400 uppercase transition-colors hover:text-blue-600"
                    >
                        <ArrowLeft size={14} /> Blog
                    </Link>

                    <h1 className="mb-8 text-3xl leading-tight font-extrabold tracking-tight break-words text-slate-900 md:text-5xl lg:text-6xl">
                        {post.title}
                    </h1>

                    <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-medium text-slate-500">
                        <div className="flex items-center gap-2">
                            <img
                                src={`https://ui-avatars.com/api/?name=${post.author?.name}&background=0f172a&color=fff`}
                                alt="Author"
                                className="h-9 w-9 rounded-full border border-slate-200"
                            />
                            <span className="font-bold text-slate-900">
                                {post.author?.name || 'Admin'}
                            </span>
                        </div>
                        <span className="rounded border border-blue-100 bg-blue-50 px-2 py-1 text-[10px] font-bold tracking-wider text-blue-600 uppercase">
                            {post.category}
                        </span>
                        <span className="flex items-center gap-1">
                            <Clock size={14} /> {readTime} min read
                        </span>
                        <span className="flex items-center gap-1">
                            <Calendar size={14} />{' '}
                            {new Date(post.created_at).toLocaleDateString(
                                'id-ID',
                                {
                                    month: 'short',
                                    day: 'numeric',
                                    year: 'numeric',
                                },
                            )}
                        </span>
                    </div>
                </div>

                {/* 2. FEATURED IMAGE */}
                {post.thumbnail && (
                    <div className="mx-auto mb-16 max-w-6xl px-4 sm:px-6">
                        <div className="group relative aspect-[21/9] w-full overflow-hidden rounded-3xl shadow-2xl shadow-slate-200">
                            <img
                                src={`/storage/${post.thumbnail}`}
                                alt={post.title}
                                className="h-full w-full object-cover transition duration-1000 group-hover:scale-105"
                            />
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                        </div>
                    </div>
                )}

                {/* 3. MAIN CONTENT */}
                <div className="relative mx-auto mb-24 grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12">
                    {/* Floating Share (Desktop) */}
                    <div className="relative hidden lg:col-span-2 lg:block">
                        <div className="sticky top-32 flex flex-col items-end gap-4 border-r border-slate-100 pr-4">
                            <p className="mb-2 rotate-180 text-xs font-bold tracking-widest text-slate-400 uppercase [writing-mode:vertical-lr]">
                                Share
                            </p>
                            <a
                                href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                                target="_blank"
                                className="rounded-full p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
                            >
                                <Facebook size={20} />
                            </a>
                            <a
                                href={`https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`}
                                target="_blank"
                                className="rounded-full p-2 text-slate-400 transition hover:bg-sky-50 hover:text-sky-500"
                            >
                                <Twitter size={20} />
                            </a>
                            <a
                                href={`https://wa.me/?text=${shareText} ${shareUrl}`}
                                target="_blank"
                                className="rounded-full p-2 text-slate-400 transition hover:bg-green-50 hover:text-green-500"
                            >
                                <MessageCircle size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Content Body */}
                    <div className="min-w-0 lg:col-span-8">
                        <article className="article-body w-full">
                            <div
                                dangerouslySetInnerHTML={{
                                    __html: post.content,
                                }}
                            />
                        </article>

                        {/* Author Card (Bottom) */}
                        <div className="mt-16 flex flex-col items-center gap-6 rounded-2xl border border-slate-100 bg-gradient-to-br from-slate-50 to-white p-8 text-center shadow-sm sm:flex-row sm:items-start sm:text-left">
                            <img
                                src={`https://ui-avatars.com/api/?name=${post.author?.name}&background=0f172a&color=fff&size=128`}
                                alt="Author"
                                className="h-20 w-20 flex-shrink-0 rounded-full border-4 border-white shadow-md"
                            />
                            <div>
                                <p className="mb-2 text-xs font-bold tracking-wider text-blue-600 uppercase">
                                    Tentang Penulis
                                </p>
                                <h4 className="mb-2 text-xl font-bold text-slate-900">
                                    {post.author?.name || 'Tim Titian'}
                                </h4>
                                <p className="text-sm leading-relaxed text-slate-600">
                                    Berdedikasi untuk memberikan wawasan terbaik
                                    seputar pengembangan diri, teknologi, dan
                                    karir untuk masa depan yang lebih cerah.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="hidden lg:col-span-2 lg:block"></div>
                </div>

                {/* 4. RELATED POSTS (Desain Baru & Rapi) */}
                {relatedPosts.length > 0 && (
                    <div className="border-t border-slate-200 bg-[#F8FAFC] py-24">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6">
                            <div className="mb-12 flex items-end justify-between">
                                <div>
                                    <h3 className="text-3xl font-extrabold tracking-tight text-slate-900">
                                        Bacaan Selanjutnya
                                    </h3>
                                    <p className="mt-2 text-lg text-slate-500">
                                        Artikel pilihan untuk memperluas
                                        wawasanmu.
                                    </p>
                                </div>
                                <Link
                                    href="/articles"
                                    className="group hidden items-center gap-2 text-sm font-bold tracking-wider text-blue-600 uppercase transition-colors hover:text-blue-800 sm:inline-flex"
                                >
                                    Lihat Semua{' '}
                                    <ArrowRight
                                        size={16}
                                        className="transition-transform group-hover:translate-x-1"
                                    />
                                </Link>
                            </div>

                            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                                {relatedPosts.map((item: any) => (
                                    <Link
                                        key={item.id}
                                        href={`/article/${item.slug}`}
                                        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                                    >
                                        {/* Image Container */}
                                        <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                                            {item.thumbnail ? (
                                                <img
                                                    src={`/storage/${item.thumbnail}`}
                                                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                                                />
                                            ) : (
                                                <div className="flex h-full w-full items-center justify-center text-slate-300">
                                                    <ImageIcon size={32} />
                                                </div>
                                            )}
                                            <div className="absolute top-4 left-4">
                                                <span className="rounded-lg border border-slate-100 bg-white/95 px-3 py-1.5 text-[10px] font-bold tracking-wide text-slate-900 uppercase shadow-sm backdrop-blur">
                                                    {item.category}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Card Content */}
                                        <div className="flex flex-1 flex-col p-6">
                                            <h4 className="mb-3 line-clamp-2 text-xl leading-tight font-bold text-slate-900 transition-colors group-hover:text-blue-600">
                                                {item.title}
                                            </h4>

                                            {/* Excerpt Clean */}
                                            <p className="mb-6 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-500">
                                                {item.excerpt ||
                                                    item.content
                                                        .replace(/<[^>]+>/g, '')
                                                        .substring(0, 100) +
                                                        '...'}
                                            </p>

                                            {/* Card Footer */}
                                            <div className="mt-auto flex items-center justify-between border-t border-slate-50 pt-5">
                                                <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-slate-400 uppercase">
                                                    <span>
                                                        {new Date(
                                                            item.created_at,
                                                        ).toLocaleDateString(
                                                            'id-ID',
                                                            {
                                                                month: 'short',
                                                                day: 'numeric',
                                                            },
                                                        )}
                                                    </span>
                                                    <span className="text-slate-300">
                                                        •
                                                    </span>
                                                    <span>
                                                        {calculateReadTime(
                                                            item.content,
                                                        )}{' '}
                                                        min read
                                                    </span>
                                                </div>
                                                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-50 text-slate-400 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                                                    <ArrowRight size={14} />
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>

                            {/* Mobile Button */}
                            <div className="mt-10 text-center sm:hidden">
                                <Link
                                    href="/articles"
                                    className="inline-block w-full rounded-xl border border-slate-200 bg-white px-6 py-4 text-sm font-bold text-slate-900 shadow-sm active:bg-slate-50"
                                >
                                    Lihat Semua Artikel
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </PublicLayout>
    );
}
