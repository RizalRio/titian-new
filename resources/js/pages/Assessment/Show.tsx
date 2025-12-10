import PublicLayout from '@/layouts/PublicLayout';
import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    BrainCircuit,
    CheckCircle2,
    Clock,
    HelpCircle,
    ShieldCheck,
} from 'lucide-react';

export default function Show({ assessment }: any) {
    return (
        <PublicLayout title={assessment.title}>
            <div className="min-h-screen bg-[#F8FAFC] px-4 pt-32 pb-20">
                <div className="mx-auto max-w-5xl">
                    <div className="relative overflow-hidden rounded-[2.5rem] border border-white bg-white p-8 shadow-xl shadow-slate-200 md:p-12">
                        {/* Background Decor */}
                        <div className="pointer-events-none absolute top-0 right-0 h-[500px] w-[500px] translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-50 opacity-60 blur-3xl"></div>

                        <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
                            {/* KIRI: Info & CTA */}
                            <div>
                                <Link
                                    href="/assessments"
                                    className="mb-8 inline-flex items-center gap-2 text-sm font-bold tracking-wider text-slate-400 uppercase transition-colors hover:text-blue-600"
                                >
                                    <ArrowRight
                                        size={16}
                                        className="rotate-180"
                                    />{' '}
                                    Kembali ke Daftar
                                </Link>

                                <h1 className="mb-6 text-4xl leading-tight font-extrabold text-slate-900 md:text-5xl">
                                    {assessment.title}
                                </h1>

                                <p className="mb-10 text-lg leading-relaxed text-slate-500">
                                    {assessment.description}
                                </p>

                                {/* Stats Grid */}
                                <div className="mb-10 grid grid-cols-2 gap-4">
                                    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                                        <div className="mb-2 flex items-center gap-3 text-blue-600">
                                            <HelpCircle size={24} />
                                            <span className="font-bold">
                                                Jumlah Soal
                                            </span>
                                        </div>
                                        <p className="text-2xl font-bold text-slate-900">
                                            {assessment.questions_count} Soal
                                        </p>
                                    </div>
                                    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                                        <div className="mb-2 flex items-center gap-3 text-indigo-600">
                                            <Clock size={24} />
                                            <span className="font-bold">
                                                Estimasi
                                            </span>
                                        </div>
                                        <p className="text-2xl font-bold text-slate-900">
                                            ~
                                            {Math.ceil(
                                                assessment.questions_count *
                                                    0.5,
                                            )}{' '}
                                            Menit
                                        </p>
                                    </div>
                                </div>

                                {/* Start Button */}
                                <Link
                                    href={`/assessment/${assessment.slug}/play`}
                                    className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-8 py-4 text-lg font-bold text-white shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 md:w-auto"
                                >
                                    Mulai Tes Sekarang <ArrowRight size={20} />
                                </Link>
                                <p className="mt-4 flex items-center justify-center gap-1 text-center text-xs text-slate-400 md:justify-start md:text-left">
                                    <ShieldCheck size={12} /> Data Anda aman dan
                                    hasil bersifat pribadi.
                                </p>
                            </div>

                            {/* KANAN: Image & Benefits */}
                            <div className="relative">
                                {/* Image Card */}
                                <div className="rotate-2 overflow-hidden rounded-[2rem] border-4 border-white shadow-2xl shadow-slate-200 transition-transform duration-500 hover:rotate-0">
                                    {assessment.image ? (
                                        <img
                                            src={`/storage/${assessment.image}`}
                                            alt={assessment.title}
                                            className="h-auto w-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-80 items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-100 text-blue-300">
                                            <BrainCircuit size={80} />
                                        </div>
                                    )}
                                </div>

                                {/* Floating Points */}
                                <div className="absolute -bottom-6 -left-6 hidden max-w-xs rounded-2xl border border-slate-50 bg-white p-6 shadow-xl md:block">
                                    <p className="mb-3 text-xs font-bold tracking-wider text-slate-400 uppercase">
                                        Apa yang Anda dapatkan?
                                    </p>
                                    <ul className="space-y-3">
                                        {[
                                            'Analisis mendalam tentang potensi diri',
                                            'Rekomendasi langkah selanjutnya',
                                            'Hasil instan tanpa menunggu',
                                        ].map((item, i) => (
                                            <li
                                                key={i}
                                                className="flex items-start gap-2 text-sm font-bold text-slate-700"
                                            >
                                                <CheckCircle2
                                                    size={16}
                                                    className="mt-0.5 flex-shrink-0 text-green-500"
                                                />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
}
