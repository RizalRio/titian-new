import PublicLayout from '@/layouts/PublicLayout';
import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    ArrowRight,
    BookOpen,
    Briefcase,
    Heart,
    MessageCircle,
    Search,
    Shield,
    Star,
    Zap,
} from 'lucide-react';

// --- TYPES ---
interface Service {
    id: number;
    title: string;
    slug: string;
    description: string;
}

// --- HELPER: Icon Mapping ---
const getIcon = (title: string) => {
    if (title.toLowerCase().includes('karir')) return <Briefcase size={28} />;
    if (title.toLowerCase().includes('pendidikan'))
        return <BookOpen size={28} />;
    if (title.toLowerCase().includes('integritas')) return <Shield size={28} />;
    if (title.toLowerCase().includes('sehat')) return <Heart size={28} />;
    return <Star size={28} />;
};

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

export default function Index({ services }: { services: Service[] }) {
    return (
        <PublicLayout title="Semua Layanan">
            {/* =========================================
                1. HERO SECTION
               ========================================= */}
            <section className="relative overflow-hidden bg-[#F8FAFC] px-4 pt-32 pb-20">
                {/* Background Decor */}
                <div className="pointer-events-none absolute top-0 left-1/4 h-[600px] w-[600px] rounded-full bg-blue-100/50 mix-blend-multiply blur-[100px]"></div>
                <div className="pointer-events-none absolute right-1/4 bottom-0 h-[500px] w-[500px] rounded-full bg-indigo-100/50 mix-blend-multiply blur-[100px]"></div>

                <div className="relative z-10 mx-auto max-w-4xl text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="mb-6 inline-block rounded-full border border-blue-100 bg-white px-4 py-1.5 text-xs font-bold tracking-wider text-blue-600 uppercase shadow-sm">
                            Solusi Terintegrasi
                        </span>
                        <h1 className="mb-6 text-4xl leading-tight font-bold text-slate-900 md:text-6xl">
                            Layanan untuk Setiap <br />
                            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                                Fase Pertumbuhan
                            </span>
                        </h1>
                        <p className="mx-auto max-w-2xl text-xl leading-relaxed text-slate-500">
                            Temukan program yang tepat untuk kebutuhan individu
                            maupun organisasi Anda. Kami hadir dengan pendekatan
                            berbasis data dan hati.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* =========================================
                2. SERVICE GRID
               ========================================= */}
            <section className="bg-white py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <motion.div
                        variants={containerVar}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
                    >
                        {services.map((service, index) => (
                            <motion.div key={service.id} variants={itemVar}>
                                <Link
                                    href={`/service/${service.slug}`}
                                    className="group relative flex h-full flex-col overflow-hidden rounded-[2.5rem] border border-slate-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-100/50"
                                >
                                    {/* Decorative Gradient Overlay on Hover */}
                                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>

                                    {/* Icon Header */}
                                    <div className="relative z-10 mb-8 flex items-start justify-between">
                                        <div
                                            className={`flex h-16 w-16 items-center justify-center rounded-2xl transition-colors duration-300 ${index % 2 === 0 ? 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white' : 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white'} `}
                                        >
                                            {getIcon(service.title)}
                                        </div>
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 text-slate-300 transition-all group-hover:bg-white group-hover:text-blue-600">
                                            <ArrowRight
                                                size={20}
                                                className="-rotate-45 transition-transform duration-300 group-hover:rotate-0"
                                            />
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="relative z-10 flex-grow">
                                        <h3 className="mb-4 text-2xl font-bold text-slate-900 transition-colors group-hover:text-blue-700">
                                            {service.title}
                                        </h3>
                                        <p className="mb-6 line-clamp-3 leading-relaxed text-slate-500">
                                            {service.description}
                                        </p>
                                    </div>

                                    {/* Footer Link */}
                                    <div className="relative z-10 mt-auto border-t border-slate-100 pt-6">
                                        <span className="flex items-center gap-2 text-sm font-bold text-slate-900 transition-colors group-hover:text-blue-600">
                                            Pelajari Selengkapnya{' '}
                                            <ArrowRight
                                                size={16}
                                                className="transition-transform group-hover:translate-x-1"
                                            />
                                        </span>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* =========================================
                3. PROCESS SECTION (Tambahan biar gak sepi)
               ========================================= */}
            <section className="bg-[#F8FAFC] py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mb-16 text-center">
                        <h2 className="mb-4 text-3xl font-bold text-slate-900">
                            Bagaimana Kami Bekerja?
                        </h2>
                        <p className="text-slate-500">
                            Proses sederhana untuk hasil yang luar biasa.
                        </p>
                    </div>

                    <div className="relative grid grid-cols-1 gap-8 md:grid-cols-3">
                        {/* Connecting Line (Desktop) */}
                        <div className="absolute top-12 left-0 z-0 hidden h-0.5 w-full bg-gradient-to-r from-transparent via-blue-200 to-transparent md:block"></div>

                        {[
                            {
                                title: '1. Konsultasi',
                                desc: 'Diskusi awal untuk memetakan kebutuhan spesifik Anda.',
                                icon: <MessageCircle />,
                            },
                            {
                                title: '2. Asesmen & Solusi',
                                desc: 'Pelaksanaan program/tes dengan metode teruji.',
                                icon: <Search />,
                            },
                            {
                                title: '3. Hasil & Evaluasi',
                                desc: 'Laporan komprehensif dan rencana tindak lanjut.',
                                icon: <Zap />,
                            },
                        ].map((step, idx) => (
                            <div
                                key={idx}
                                className="relative z-10 rounded-[2rem] border border-slate-100 bg-white p-8 text-center shadow-sm transition-shadow hover:shadow-lg"
                            >
                                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-200">
                                    {step.icon}
                                </div>
                                <h3 className="mb-3 text-xl font-bold text-slate-900">
                                    {step.title}
                                </h3>
                                <p className="text-sm leading-relaxed text-slate-500">
                                    {step.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* =========================================
                4. CTA BOTTOM
               ========================================= */}
            <section className="px-4 py-20">
                <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[3rem] bg-slate-900 p-12 text-center shadow-2xl md:p-20">
                    {/* Decor */}
                    <div className="absolute top-0 left-0 h-full w-full opacity-20">
                        <div className="absolute top-10 right-10 h-64 w-64 rounded-full bg-blue-500 blur-[80px]"></div>
                        <div className="absolute bottom-10 left-10 h-64 w-64 rounded-full bg-purple-500 blur-[80px]"></div>
                    </div>

                    <div className="relative z-10">
                        <h2 className="mb-6 text-3xl font-bold text-white md:text-5xl">
                            Bingung Memilih Layanan?
                        </h2>
                        <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-300">
                            Jangan ragu untuk bertanya. Tim konsultan kami siap
                            membantu Anda menemukan solusi yang paling tepat.
                        </p>
                        <div className="flex flex-col justify-center gap-4 sm:flex-row">
                            <a
                                href="https://wa.me/6281234567890"
                                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-8 py-4 font-bold text-white shadow-lg shadow-blue-900/50 transition hover:bg-blue-500"
                            >
                                Hubungi Konsultan <MessageCircle size={20} />
                            </a>
                            <Link
                                href="/about"
                                className="flex items-center justify-center rounded-xl border border-slate-600 bg-transparent px-8 py-4 font-bold text-white transition hover:bg-white/10"
                            >
                                Tentang Kami
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
