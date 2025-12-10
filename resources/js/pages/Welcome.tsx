import PublicLayout from '@/layouts/PublicLayout';
import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    ArrowRight,
    BookOpen,
    Briefcase,
    Heart,
    MessageCircle,
    Play,
    Shield,
    ShieldCheck,
    Star,
    TrendingUp,
} from 'lucide-react';

// --- SWIPER IMPORTS ---
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

// --- TYPES & DATA ---
interface Service {
    id: number;
    title: string;
    description: string;
    slug: string;
    icon: string;
}

interface Assessment {
    title: string;
    slug: string;
    description: string;
}

interface WelcomeProps {
    services: Service[];
    featuredAssessment: Assessment | null;
}

const PARTNERS = [
    'KEMENDIKBUD',
    'BANK INDONESIA',
    'PERTAMINA',
    'TELKOM',
    'UNILEVER',
    'SHOPEE',
    'GOJEK',
];

const TESTIMONIALS = [
    {
        name: 'Sarah Wijaya',
        role: 'Alumni 2023',
        text: 'Rasanya seperti ngobrol dengan teman sendiri. Asesmennya tidak menakutkan, malah membuka mata saya.',
        img: 32,
    },
    {
        name: 'Budi Santoso',
        role: 'HR Manager',
        text: 'Pendekatan Titian sangat manusiawi. Karyawan kami merasa dibantu, bukan dinilai.',
        img: 11,
    },
    {
        name: 'Dina Permata',
        role: 'Mahasiswa',
        text: 'Akhirnya menemukan platform yang peduli kesehatan mental tanpa stigma. Terima kasih Titian!',
        img: 44,
    },
    {
        name: 'Rizky Pratama',
        role: 'Entrepreneur',
        text: 'Sangat membantu saya menemukan keseimbangan antara ambisi karir dan ketenangan hidup.',
        img: 68,
    },
];

const getIcon = (title: string) => {
    if (title.toLowerCase().includes('karir'))
        return <Briefcase className="h-8 w-8" strokeWidth={1.5} />;
    if (title.toLowerCase().includes('pendidikan'))
        return <BookOpen className="h-8 w-8" strokeWidth={1.5} />;
    if (title.toLowerCase().includes('integritas'))
        return <Shield className="h-8 w-8" strokeWidth={1.5} />;
    if (title.toLowerCase().includes('sehat'))
        return <Heart className="h-8 w-8" strokeWidth={1.5} />;
    return <Star className="h-8 w-8" strokeWidth={1.5} />;
};

// --- ANIMATION VARIANTS (Resep Gerakan) ---
const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: 'easeOut' },
    },
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15 },
    },
};

const scaleIn = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
};

const floatingAnimation = {
    y: [0, -15, 0],
    transition: {
        duration: 4,
        repeat: Infinity,
        ease: 'easeInOut',
    },
};

export default function Welcome({
    services,
    featuredAssessment,
}: WelcomeProps) {
    return (
        <PublicLayout title="Home">
            {/* =========================================
                1. HERO SECTION (Animated & Layered)
               ========================================= */}
            <section className="relative overflow-hidden bg-[#F0F9FF] pt-32 pb-48 lg:pt-40 lg:pb-72">
                {/* Animated Blobs */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    <motion.div
                        animate={{
                            scale: [1, 1.1, 1],
                            opacity: [0.3, 0.5, 0.3],
                        }}
                        transition={{ duration: 8, repeat: Infinity }}
                        className="absolute top-[-10%] right-[-5%] h-[500px] w-[500px] rounded-full bg-blue-200/40 mix-blend-multiply blur-[100px]"
                    />
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.3, 0.5, 0.3],
                        }}
                        transition={{
                            duration: 10,
                            repeat: Infinity,
                            delay: 1,
                        }}
                        className="absolute bottom-[20%] left-[-10%] h-[400px] w-[400px] rounded-full bg-indigo-200/40 mix-blend-multiply blur-[100px]"
                    />
                </div>

                <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
                    {/* Badge Reveal */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-8 inline-flex cursor-default items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 shadow-sm transition-transform hover:scale-105"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
                        </span>
                        <span className="text-sm font-semibold tracking-wide text-slate-600">
                            Platform Pengembangan Diri No.1
                        </span>
                    </motion.div>

                    {/* Title Reveal */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="mb-8 text-5xl leading-[1.15] font-bold tracking-tight text-slate-900 md:text-7xl"
                    >
                        Kembangkan Diri,
                        <br />
                        <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                            Temukan Bahagiamu.
                        </span>
                    </motion.h1>

                    {/* Description Reveal */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="mx-auto mb-10 max-w-2xl text-xl leading-relaxed font-medium text-slate-600"
                    >
                        Satu platform untuk semua kebutuhanmu. Dari karir,
                        pendidikan, hingga kesehatan mental, kami hadir menemani
                        setiap langkahmu.
                    </motion.p>

                    {/* Buttons Reveal */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex flex-col items-center justify-center gap-4 sm:flex-row"
                    >
                        <Link
                            href="/services"
                            className="flex h-14 items-center gap-2 rounded-full bg-blue-600 px-10 text-lg font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700 hover:shadow-blue-300"
                        >
                            Mulai Sekarang
                        </Link>
                        <button className="flex h-14 items-center gap-2 rounded-full border border-slate-200 bg-white px-10 text-lg font-bold text-slate-700 shadow-sm transition hover:bg-slate-50 hover:shadow-md">
                            <Play
                                size={20}
                                className="fill-current text-blue-500"
                            />{' '}
                            Tonton Video
                        </button>
                    </motion.div>

                    {/* --- Floating Cards (Decorative) --- */}
                    <div className="pointer-events-none absolute top-1/2 left-0 hidden h-full w-full lg:block">
                        {/* Kiri */}
                        <motion.div
                            animate={floatingAnimation}
                            className="absolute top-[10%] left-[5%] flex items-center gap-3 rounded-2xl border border-white/50 bg-white/80 p-4 shadow-xl backdrop-blur"
                        >
                            <div className="rounded-lg bg-green-100 p-2 text-green-600">
                                <TrendingUp size={20} />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-500 uppercase">
                                    Growth
                                </p>
                                <p className="text-sm font-bold text-slate-900">
                                    +127%
                                </p>
                            </div>
                        </motion.div>
                        {/* Kanan */}
                        <motion.div
                            animate={{
                                y: [-15, 0, -15],
                                transition: {
                                    duration: 5,
                                    repeat: Infinity,
                                    ease: 'easeInOut',
                                },
                            }}
                            className="absolute top-[20%] right-[5%] flex items-center gap-3 rounded-2xl border border-white/50 bg-white/80 p-4 shadow-xl backdrop-blur"
                        >
                            <div className="rounded-lg bg-blue-100 p-2 text-blue-600">
                                <ShieldCheck size={20} />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-500 uppercase">
                                    Trusted
                                </p>
                                <p className="text-sm font-bold text-slate-900">
                                    Partner
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* --- LAYERED WAVES --- */}
                <div className="absolute bottom-0 left-0 z-20 w-full leading-[0]">
                    <svg
                        className="relative block h-[100px] w-full md:h-[150px]"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 1440 320"
                        preserveAspectRatio="none"
                    >
                        <path
                            fill="#3B82F6"
                            fillOpacity="0.1"
                            d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
                        ></path>
                        <path
                            fill="#ffffff"
                            fillOpacity="1"
                            d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,197.3C1248,171,1344,149,1392,138.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
                        ></path>
                    </svg>
                </div>
            </section>

            {/* =========================================
                2. LOGOS (Infinite Marquee)
               ========================================= */}
            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="overflow-hidden bg-white pt-10 pb-24"
            >
                <div className="mx-auto mb-10 max-w-7xl px-4 text-center">
                    <p className="font-medium text-slate-500">
                        Dipercaya oleh institusi yang peduli pada manusia
                    </p>
                </div>

                <div className="relative w-full">
                    <div className="absolute top-0 bottom-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent md:w-48"></div>
                    <div className="absolute top-0 right-0 bottom-0 z-10 w-24 bg-gradient-to-l from-white to-transparent md:w-48"></div>

                    <div className="animate-marquee flex items-center whitespace-nowrap hover:[animation-play-state:paused]">
                        {[...PARTNERS, ...PARTNERS].map((logo, index) => (
                            <div
                                key={index}
                                className="group mx-8 cursor-pointer md:mx-16"
                            >
                                <span className="text-2xl font-extrabold tracking-tighter text-slate-300 transition-colors duration-500 select-none group-hover:text-blue-600">
                                    {logo}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
                <style>{`
                    @keyframes marquee { 0% { transform: translateX(0%); } 100% { transform: translateX(-50%); } }
                    .animate-marquee { animation: marquee 40s linear infinite; }
                `}</style>
            </motion.section>

            {/* =========================================
                3. SERVICES (Staggered Bubbles)
               ========================================= */}
            <section className="bg-white py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeInUp}
                        className="mx-auto mb-20 max-w-2xl text-center"
                    >
                        <h2 className="mb-6 text-3xl font-bold text-slate-900 md:text-4xl">
                            Layanan Kami
                        </h2>
                        <p className="text-lg leading-relaxed text-slate-500">
                            Setiap orang unik. Kami menyediakan berbagai
                            pendekatan untuk membantu Anda mencapai potensi
                            terbaik.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4"
                    >
                        {services.map((service, idx) => (
                            <motion.div key={service.id} variants={fadeInUp}>
                                <Link
                                    href={`/service/${service.slug}`}
                                    className="group flex h-full flex-col items-center rounded-[2rem] border-2 border-slate-50 bg-white p-8 text-center transition-all duration-300 hover:border-blue-100 hover:shadow-2xl hover:shadow-blue-100/50"
                                >
                                    <div
                                        className={`mb-8 flex h-20 w-20 transform items-center justify-center rounded-full transition-colors duration-300 group-hover:scale-110 ${idx % 2 === 0 ? 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white' : 'bg-sky-50 text-sky-600 group-hover:bg-sky-600 group-hover:text-white'} `}
                                    >
                                        {getIcon(service.title)}
                                    </div>

                                    <h3 className="mb-4 text-xl font-bold text-slate-900">
                                        {service.title}
                                    </h3>
                                    <p className="mb-8 flex-grow leading-relaxed text-slate-500">
                                        {service.description}
                                    </p>

                                    <span className="mt-auto flex items-center gap-2 text-sm font-bold text-blue-600 transition-all group-hover:gap-3">
                                        Pelajari Detail <ArrowRight size={16} />
                                    </span>
                                </Link>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* =========================================
                4. FEATURED ASSESSMENT (Zoom In Effect)
               ========================================= */}
            {featuredAssessment && (
                <section className="px-4 py-12 md:px-8">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={scaleIn}
                        className="relative mx-auto max-w-7xl overflow-hidden rounded-[3rem] bg-blue-600 shadow-2xl shadow-blue-200"
                    >
                        <div className="absolute top-0 left-0 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-10"></div>
                        <div className="absolute right-0 bottom-0 h-96 w-96 translate-x-1/3 translate-y-1/3 rounded-full bg-white opacity-10"></div>

                        <div className="relative z-10 grid grid-cols-1 items-center gap-12 p-12 lg:grid-cols-2 lg:p-24">
                            <div className="space-y-8 text-center text-white lg:text-left">
                                <span className="inline-block rounded-full border border-white/20 bg-white/20 px-4 py-2 text-sm font-bold backdrop-blur">
                                    ✨ Coba Sekarang Gratis
                                </span>
                                <h2 className="text-4xl leading-tight font-bold md:text-5xl">
                                    {featuredAssessment.title}
                                </h2>
                                <p className="text-xl leading-relaxed text-blue-100">
                                    Kenali dirimu lebih dalam lewat serangkaian
                                    pertanyaan yang dirancang oleh para ahli
                                    psikologi dan karir.
                                </p>
                                <Link
                                    href={`/assessment/${featuredAssessment.slug}`}
                                    className="inline-flex items-center rounded-full bg-white px-8 py-4 font-bold text-blue-700 shadow-lg transition hover:scale-105 hover:bg-blue-50"
                                >
                                    Mulai Asesmen
                                </Link>
                            </div>

                            <div className="hidden justify-center lg:flex">
                                <motion.div
                                    animate={{
                                        rotate: [0, 3, 0],
                                        y: [0, -10, 0],
                                    }}
                                    transition={{
                                        duration: 6,
                                        repeat: Infinity,
                                        ease: 'easeInOut',
                                    }}
                                    className="relative rounded-[2rem] border border-white/20 bg-white/10 p-8 shadow-xl backdrop-blur-md"
                                >
                                    <div className="w-64 space-y-6 opacity-80">
                                        <div className="flex items-center gap-4">
                                            <div className="h-12 w-12 animate-pulse rounded-full bg-white/30"></div>
                                            <div className="h-4 w-32 rounded-full bg-white/30"></div>
                                        </div>
                                        <div className="h-32 rounded-2xl bg-white/20"></div>
                                        <div className="h-4 w-48 rounded-full bg-white/30"></div>
                                        <div className="h-4 w-36 rounded-full bg-white/20"></div>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                </section>
            )}

            {/* =========================================
                5. TESTIMONIALS (Fade In Container)
               ========================================= */}
            <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="relative bg-blue-50/50 py-24"
            >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mb-16 text-center">
                        <h2 className="text-3xl font-bold text-slate-900">
                            Cerita Teman Titian
                        </h2>
                        <p className="mt-4 text-slate-500">
                            Mereka yang telah menemukan jalannya.
                        </p>
                    </div>

                    <div className="relative px-4">
                        <div className="mb-8 flex justify-center gap-4">
                            <button className="swiper-button-prev-custom flex h-12 w-12 items-center justify-center rounded-full border border-blue-100 bg-white text-blue-600 shadow-sm transition hover:bg-blue-600 hover:text-white">
                                <ArrowRight className="rotate-180" size={20} />
                            </button>
                            <button className="swiper-button-next-custom flex h-12 w-12 items-center justify-center rounded-full border border-blue-100 bg-white text-blue-600 shadow-sm transition hover:bg-blue-600 hover:text-white">
                                <ArrowRight size={20} />
                            </button>
                        </div>

                        <Swiper
                            modules={[Pagination, Autoplay, Navigation]}
                            spaceBetween={30}
                            slidesPerView={1}
                            navigation={{
                                nextEl: '.swiper-button-next-custom',
                                prevEl: '.swiper-button-prev-custom',
                            }}
                            pagination={{ clickable: true }}
                            autoplay={{ delay: 4000 }}
                            loop={true}
                            breakpoints={{
                                640: { slidesPerView: 1 },
                                768: { slidesPerView: 2 },
                                1024: { slidesPerView: 3 },
                            }}
                            className="!pb-16"
                        >
                            {TESTIMONIALS.map((testi, idx) => (
                                <SwiperSlide key={idx} className="h-auto">
                                    <div className="h-full rounded-[2.5rem] bg-white p-10 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                                        <div className="mb-6 flex items-center gap-2 text-yellow-400">
                                            {[...Array(5)].map((_, i) => (
                                                <Star
                                                    key={i}
                                                    size={18}
                                                    fill="currentColor"
                                                />
                                            ))}
                                        </div>
                                        <p className="mb-8 text-lg leading-relaxed font-medium text-slate-600">
                                            "{testi.text}"
                                        </p>
                                        <div className="flex items-center gap-4">
                                            <img
                                                src={`https://i.pravatar.cc/150?img=${testi.img}`}
                                                alt={testi.name}
                                                className="h-14 w-14 rounded-full border-4 border-blue-50"
                                            />
                                            <div>
                                                <h4 className="font-bold text-slate-900">
                                                    {testi.name}
                                                </h4>
                                                <p className="text-sm text-slate-400">
                                                    {testi.role}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </div>
            </motion.section>

            {/* =========================================
                6. FINAL CTA (Bouncing Icon)
               ========================================= */}
            <section className="bg-white py-24 text-center">
                <div className="mx-auto max-w-3xl px-4">
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-blue-600"
                    >
                        <MessageCircle
                            size={32}
                            fill="currentColor"
                            className="text-blue-200"
                            stroke="currentColor"
                        />
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeInUp}
                    >
                        <h2 className="mb-6 text-4xl font-bold text-slate-900 md:text-5xl">
                            Masih ragu atau bingung?
                        </h2>
                        <p className="mb-10 text-xl leading-relaxed text-slate-500">
                            Tidak apa-apa. Tim konsultan kami siap mendengarkan
                            ceritamu terlebih dahulu. Tanpa biaya, tanpa
                            komitmen.
                        </p>
                        <div className="flex flex-col justify-center gap-4 sm:flex-row">
                            <a
                                href="https://wa.me/6281234567890"
                                className="flex items-center justify-center gap-2 rounded-full bg-green-500 px-10 py-4 font-bold text-white shadow-lg transition hover:bg-green-600 hover:shadow-green-200"
                            >
                                Chat via WhatsApp
                            </a>
                            <Link
                                href="/contact"
                                className="flex items-center justify-center rounded-full bg-slate-100 px-10 py-4 font-bold text-slate-700 transition hover:bg-slate-200"
                            >
                                Kirim Email
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </PublicLayout>
    );
}
