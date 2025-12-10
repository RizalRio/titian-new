import PublicLayout from '@/layouts/PublicLayout';
import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    ChevronLeft,
    Clock,
    FileText,
    ShieldCheck,
    Sparkles,
    Trophy,
    Zap,
} from 'lucide-react';

interface Assessment {
    id: number;
    title: string;
    description: string;
    slug: string;
    image: string;
}

interface Props {
    assessment: Assessment;
}

export default function Landing({ assessment }: Props) {
    return (
        <PublicLayout title={assessment.title}>
            {/* Wrapper Utama */}
            <div className="relative flex min-h-[calc(100vh-64px)] items-center justify-center overflow-hidden bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
                {/* 1. Background Decor (Soft Blobs - Konsisten dengan Home) */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    <div className="absolute top-[-10%] left-[20%] h-[600px] w-[600px] animate-pulse rounded-full bg-blue-100/50 mix-blend-multiply blur-[100px]"></div>
                    <div className="absolute right-[10%] bottom-[-10%] h-[500px] w-[500px] rounded-full bg-indigo-100/50 mix-blend-multiply blur-[100px]"></div>
                </div>

                {/* 2. MAIN CARD CONTAINER */}
                <div className="relative flex min-h-[600px] w-full max-w-6xl flex-col overflow-hidden rounded-[2.5rem] bg-white shadow-2xl shadow-blue-100/60 lg:flex-row">
                    {/* --- KIRI: CONTENT (Humanist Layout) --- */}
                    <div className="relative z-10 order-2 flex flex-1 flex-col justify-center p-10 md:p-14 lg:order-1">
                        {/* Breadcrumb Pill (Konsisten dengan Service Page) */}
                        <div className="mb-8">
                            <Link
                                href="/"
                                className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-500 shadow-sm transition-all hover:text-blue-600 hover:shadow-md"
                            >
                                <ChevronLeft size={16} /> Kembali ke Beranda
                            </Link>
                        </div>

                        {/* Tagline / Badge */}
                        <div className="mb-6 flex items-center gap-3">
                            <span className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold tracking-wider text-blue-600 uppercase">
                                <Sparkles size={12} className="fill-current" />{' '}
                                Gratis
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-lg bg-green-50 px-3 py-1 text-xs font-bold tracking-wider text-green-600 uppercase">
                                <Zap size={12} className="fill-current" />{' '}
                                Instant Result
                            </span>
                        </div>

                        <h1 className="mb-6 text-4xl leading-tight font-bold tracking-tight text-slate-900 md:text-5xl">
                            {assessment.title}
                        </h1>

                        <p className="mb-10 max-w-lg text-lg leading-relaxed text-slate-500">
                            {assessment.description}
                        </p>

                        {/* Stats Grid (Bubble Style - Konsisten dengan Icon Layanan) */}
                        <div className="mb-12 flex flex-wrap gap-6">
                            {/* Time Bubble */}
                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-500">
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold tracking-wide text-slate-400 uppercase">
                                        Estimasi
                                    </p>
                                    <p className="font-bold text-slate-700">
                                        5-7 Menit
                                    </p>
                                </div>
                            </div>

                            {/* Divider Vertical Kecil */}
                            <div className="hidden h-10 w-px self-center bg-slate-100 sm:block"></div>

                            {/* Question Bubble */}
                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-500">
                                    <FileText size={24} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold tracking-wide text-slate-400 uppercase">
                                        Jumlah
                                    </p>
                                    <p className="font-bold text-slate-700">
                                        10 Soal
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* CTA Section */}
                        <div className="space-y-6">
                            <Link
                                href={`/assessment/${assessment.slug}/play`}
                                className="group inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-blue-600 px-10 py-5 text-lg font-bold text-white shadow-xl shadow-blue-200 transition-all hover:-translate-y-1 hover:bg-blue-700 hover:shadow-blue-300 sm:w-auto"
                            >
                                Mulai Tes Sekarang
                                <div className="rounded-full bg-white/20 p-1 transition-transform group-hover:translate-x-1">
                                    <ArrowRight size={18} />
                                </div>
                            </Link>

                            <p className="flex items-center gap-1.5 pl-2 text-xs font-medium text-slate-400">
                                <ShieldCheck
                                    size={14}
                                    className="text-green-500"
                                />
                                Data privasi Anda dijamin aman.
                            </p>
                        </div>
                    </div>

                    {/* --- KANAN: IMAGE (Clean & Premium) --- */}
                    <div className="group relative order-1 min-h-[350px] overflow-hidden bg-slate-100 lg:order-2 lg:min-h-full lg:w-[45%]">
                        {/* Gambar Utama */}
                        <img
                            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800"
                            alt="Assessment Focus"
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                        />

                        {/* Overlay Biru Elegan */}
                        <div className="absolute inset-0 bg-blue-900/30 mix-blend-multiply"></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-transparent to-transparent"></div>

                        {/* Floating Glass Card (Satu aja biar clean) */}
                        <div className="absolute right-10 bottom-10 left-10 z-20">
                            <div className="flex items-start gap-4 rounded-3xl border border-white/20 bg-white/95 p-6 shadow-lg backdrop-blur-md">
                                <div className="flex-shrink-0 rounded-2xl bg-yellow-100 p-3 text-yellow-600">
                                    <Trophy size={24} />
                                </div>
                                <div>
                                    <h3 className="mb-1 text-lg font-bold text-slate-900">
                                        Output Terverifikasi
                                    </h3>
                                    <p className="text-sm leading-snug text-slate-500">
                                        Hasil tes disusun berdasarkan standar
                                        psikometri untuk akurasi maksimal.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
}
