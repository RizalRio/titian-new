import PublicLayout from '@/layouts/PublicLayout';
import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    ArrowRight,
    BrainCircuit,
    Clock,
    Search,
    Sparkles,
    Zap,
} from 'lucide-react';

// --- TYPES ---
interface Assessment {
    id: number;
    title: string;
    slug: string;
    description: string;
}

// --- ANIMATION VARIANTS ---
const containerVar = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.1 },
    },
};

const itemVar = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

// Helper untuk warna gradient acak biar kartu beda-beda
const gradients = [
    'from-blue-500 to-indigo-500',
    'from-purple-500 to-pink-500',
    'from-orange-400 to-red-400',
    'from-emerald-400 to-teal-500',
];

export default function Index({ assessments }: { assessments: Assessment[] }) {
    return (
        <PublicLayout title="Tools & Kuis">
            {/* =========================================
                1. HERO SECTION (Animated)
               ========================================= */}
            <section className="relative overflow-hidden bg-[#F8FAFC] px-4 pt-32 pb-16">
                {/* Background Decor */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    <motion.div
                        animate={{
                            scale: [1, 1.1, 1],
                            opacity: [0.3, 0.5, 0.3],
                        }}
                        transition={{ duration: 8, repeat: Infinity }}
                        className="absolute top-[-10%] right-[-5%] h-[600px] w-[600px] rounded-full bg-blue-100/60 mix-blend-multiply blur-[100px]"
                    />
                    <div className="absolute bottom-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-indigo-100/60 mix-blend-multiply blur-[100px]"></div>
                </div>

                <div className="relative z-10 mx-auto max-w-4xl text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-1.5 text-xs font-bold tracking-wider text-blue-600 uppercase shadow-sm">
                            <Sparkles size={12} className="fill-current" />
                            Self Discovery Tools
                        </span>

                        <h1 className="mb-6 text-4xl leading-tight font-bold text-slate-900 md:text-6xl">
                            Kenali Potensi,
                            <br />
                            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                                Ukur Kemampuanmu.
                            </span>
                        </h1>

                        <p className="mx-auto max-w-2xl text-xl leading-relaxed text-slate-500">
                            Kumpulan alat tes psikologi modern yang valid,
                            cepat, dan gratis. Hasil langsung keluar tanpa perlu
                            menunggu.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* =========================================
                2. ASSESSMENT GRID (The Main Show)
               ========================================= */}
            <section className="px-4 py-16">
                <div className="mx-auto max-w-7xl">
                    {/* Search Bar Mockup (Visual Only) */}
                    <div className="relative mx-auto mb-16 max-w-md">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                            <Search className="text-slate-400" size={20} />
                        </div>
                        <input
                            type="text"
                            className="w-full rounded-2xl border border-slate-200 bg-white py-4 pr-4 pl-12 shadow-sm transition-all focus:border-transparent focus:ring-2 focus:ring-blue-500"
                            placeholder="Cari topik asesmen..."
                            readOnly // Nanti bisa difungsikan
                        />
                    </div>

                    <motion.div
                        variants={containerVar}
                        initial="hidden"
                        animate="show"
                        className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
                    >
                        {assessments.map((item, index) => (
                            <motion.div key={item.id} variants={itemVar}>
                                <Link
                                    href={`/assessment/${item.slug}`}
                                    className="group block flex h-full flex-col overflow-hidden rounded-[2.5rem] border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-100/50"
                                >
                                    {/* Card Header (Gradient Image) */}
                                    <div
                                        className={`h-48 w-full bg-gradient-to-br ${gradients[index % gradients.length]} relative flex flex-col justify-between p-6`}
                                    >
                                        <div className="flex items-start justify-between">
                                            <span className="rounded-lg border border-white/20 bg-white/20 px-3 py-1 text-xs font-bold text-white backdrop-blur-md">
                                                Populer
                                            </span>
                                            <div className="rounded-xl bg-white p-2 shadow-lg transition-transform duration-300 group-hover:scale-110">
                                                <BrainCircuit
                                                    className="text-slate-900"
                                                    size={24}
                                                />
                                            </div>
                                        </div>
                                        <h3 className="text-2xl leading-tight font-bold text-white drop-shadow-md">
                                            {item.title}
                                        </h3>
                                    </div>

                                    {/* Card Body */}
                                    <div className="flex flex-grow flex-col p-8">
                                        {/* Metadata Chips */}
                                        <div className="mb-6 flex items-center gap-4 text-xs font-bold tracking-wide text-slate-400 uppercase">
                                            <span className="flex items-center gap-1.5">
                                                <Clock
                                                    size={14}
                                                    className="text-orange-400"
                                                />{' '}
                                                5 Menit
                                            </span>
                                            <span className="flex items-center gap-1.5">
                                                <Zap
                                                    size={14}
                                                    className="text-blue-400"
                                                />{' '}
                                                Instant
                                            </span>
                                        </div>

                                        <p className="mb-8 line-clamp-3 flex-grow leading-relaxed text-slate-500">
                                            {item.description}
                                        </p>

                                        {/* Footer Button */}
                                        <div className="mt-auto">
                                            <span className="block flex w-full items-center justify-center gap-2 rounded-xl bg-slate-50 py-3 text-center font-bold text-slate-700 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
                                                Mulai Sekarang{' '}
                                                <ArrowRight size={18} />
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* =========================================
                3. WHY SECTION (Bottom Filler)
               ========================================= */}
            <section className="border-t border-slate-50 bg-white py-24">
                <div className="mx-auto max-w-7xl px-4 text-center">
                    <h2 className="mb-12 text-3xl font-bold text-slate-900">
                        Kenapa Perlu Asesmen?
                    </h2>

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                        {[
                            {
                                title: 'Kenali Diri',
                                desc: 'Temukan kekuatan tersembunyi yang belum Anda sadari.',
                            },
                            {
                                title: 'Hemat Waktu',
                                desc: 'Metode cepat dan efisien daripada *trial and error*.',
                            },
                            {
                                title: 'Arah Jelas',
                                desc: 'Dapatkan rekomendasi langkah konkret untuk masa depan.',
                            },
                        ].map((reason, idx) => (
                            <div
                                key={idx}
                                className="rounded-[2rem] bg-slate-50 p-8"
                            >
                                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl font-bold text-blue-600 shadow-sm">
                                    {idx + 1}
                                </div>
                                <h4 className="mb-2 font-bold text-slate-900">
                                    {reason.title}
                                </h4>
                                <p className="text-sm text-slate-500">
                                    {reason.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
