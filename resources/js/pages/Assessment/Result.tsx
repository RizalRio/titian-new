import PublicLayout from '@/layouts/PublicLayout';
import { Link } from '@inertiajs/react';
import { ArrowRight, RefreshCcw, Share2, Trophy } from 'lucide-react';

export default function Result({ assessment, score, outcome }: any) {
    return (
        <PublicLayout title={`Hasil: ${assessment.title}`}>
            <div className="min-h-screen bg-[#F8FAFC] px-4 pt-32 pb-20">
                <div className="mx-auto max-w-3xl">
                    {/* 1. HASIL UTAMA (CARD) */}
                    <div className="relative overflow-hidden rounded-[2.5rem] border border-white bg-white text-center shadow-2xl shadow-blue-100">
                        {/* Header Gradient */}
                        <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700 px-6 pt-16 pb-24">
                            {/* Decor Circle */}
                            <div className="pointer-events-none absolute top-0 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-white opacity-10 blur-3xl"></div>

                            <div className="relative z-10">
                                <div className="mb-6 inline-flex h-16 w-16 animate-bounce items-center justify-center rounded-full bg-white/20 text-white backdrop-blur">
                                    <Trophy size={32} />
                                </div>
                                <h1 className="mb-2 text-3xl font-bold text-white md:text-4xl">
                                    {outcome?.result_title || 'Selesai!'}
                                </h1>
                                <p className="text-lg text-blue-100">
                                    Terima kasih telah menyelesaikan tes ini.
                                </p>
                            </div>
                        </div>

                        {/* Body Content (Floating Up) */}
                        <div className="relative z-20 -mt-16 px-8 pb-12">
                            {/* Score Circle */}
                            <div className="mx-auto mb-8 flex h-32 w-32 flex-col items-center justify-center rounded-full border-4 border-blue-50 bg-white shadow-xl">
                                <span className="text-sm font-bold tracking-wider text-slate-400 uppercase">
                                    Skor
                                </span>
                                <span className="text-4xl font-extrabold text-blue-600">
                                    {score}
                                </span>
                            </div>

                            {/* Outcome Description */}
                            <div className="mx-auto prose mb-10 prose-slate">
                                <p className="text-lg leading-relaxed text-slate-600">
                                    {outcome?.result_description ||
                                        'Tidak ada deskripsi hasil untuk skor ini.'}
                                </p>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-col justify-center gap-4 sm:flex-row">
                                <Link
                                    href={`/assessment/${assessment.slug}/play`}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-100 px-6 py-3 font-bold text-slate-600 transition-colors hover:bg-slate-200"
                                >
                                    <RefreshCcw size={18} /> Coba Lagi
                                </Link>

                                <Link
                                    href="/assessments"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-8 py-3 font-bold text-white shadow-lg shadow-blue-200 transition-all hover:-translate-y-1 hover:bg-blue-700"
                                >
                                    Cari Kuis Lain <ArrowRight size={18} />
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* 2. SHARE SECTION (Optional) */}
                    <div className="mt-12 text-center">
                        <p className="mb-4 text-sm font-bold tracking-wider text-slate-400 uppercase">
                            Bagikan Hasilmu
                        </p>
                        <div className="flex justify-center gap-3">
                            <button className="rounded-full bg-white p-3 text-slate-400 shadow-sm transition-all hover:text-blue-600 hover:shadow-md">
                                <Share2 size={20} />
                            </button>
                            {/* Bisa tambah tombol sosmed lain di sini */}
                        </div>
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
}
