import PublicLayout from '@/layouts/PublicLayout';
import { motion } from 'framer-motion';
import {
    Award,
    CheckCircle2,
    Eye,
    Globe,
    Heart,
    History,
    Instagram,
    Linkedin,
    Target,
    Twitter,
    Users,
} from 'lucide-react';

// --- ANIMATION VARIANTS ---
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
        transition: {
            staggerChildren: 0.2,
        },
    },
};

// --- DATA TIM (Dengan Sosmed) ---
const TEAM_MEMBERS = [
    {
        name: 'Dr. Budi Santoso',
        role: 'CEO & Founder',
        img: 11,
        socials: { linkedin: '#', twitter: '#', web: '#' },
    },
    {
        name: 'Sarah Wijaya, M.Psi',
        role: 'Head of Psychology',
        img: 32,
        socials: { linkedin: '#', instagram: '#' },
    },
    {
        name: 'Rizky Pratama',
        role: 'CTO',
        img: 68,
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
    },
    {
        name: 'Anita Kusuma',
        role: 'Head of Education',
        img: 44,
        socials: { linkedin: '#', web: '#' },
    },
];

export default function About() {
    return (
        <PublicLayout title="Tentang Kami">
            {/* =========================================
                1. HERO SECTION
               ========================================= */}
            <section className="relative overflow-hidden bg-[#F8FAFC] px-4 pt-32 pb-24">
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.5 }}
                        className="absolute top-[-10%] right-[-5%] h-[600px] w-[600px] rounded-full bg-blue-100/50 mix-blend-multiply blur-[100px]"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                        className="absolute bottom-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-indigo-100/50 mix-blend-multiply blur-[100px]"
                    />
                </div>

                <div className="relative z-10 mx-auto max-w-4xl text-center">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeInUp}
                    >
                        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-1.5 text-xs font-bold tracking-wider text-blue-600 uppercase shadow-sm">
                            <Users size={12} /> Profil Perusahaan
                        </span>

                        <h1 className="mb-6 text-4xl leading-tight font-bold tracking-tight text-slate-900 md:text-6xl">
                            Membangun Manusia <br className="hidden md:block" />
                            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                                Utuh & Berintegritas
                            </span>
                        </h1>

                        <p className="mx-auto max-w-2xl text-xl leading-relaxed text-slate-500">
                            Titian Indonesia hadir sebagai jembatan masa depan.
                            Kami menggabungkan psikologi, teknologi, dan hati
                            untuk membuka potensi terbaik setiap individu.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* =========================================
                2. SEJARAH (Vertical Timeline)
               ========================================= */}
            <section className="bg-white py-24">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeInUp}
                        className="mb-16 text-center"
                    >
                        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-orange-500">
                            <History size={32} />
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900">
                            Perjalanan Kami
                        </h2>
                    </motion.div>

                    <div className="relative ml-4 space-y-12 border-l-2 border-slate-100 md:ml-8">
                        {/* Item 1 */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="relative pl-8 md:pl-12"
                        >
                            <div className="absolute top-0 -left-[9px] h-5 w-5 rounded-full border-4 border-white bg-blue-600 shadow-md"></div>
                            <div className="flex flex-col gap-6 md:flex-row md:gap-10">
                                <div className="flex-1">
                                    <span className="mb-2 inline-block rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                                        2018
                                    </span>
                                    <h3 className="mb-2 text-xl font-bold text-slate-900">
                                        Awal Mula Berdiri
                                    </h3>
                                    <p className="text-sm leading-relaxed text-slate-500 md:text-base">
                                        Dimulai dari keresahan sekelompok
                                        psikolog di Yogyakarta. Kami memulai
                                        dengan satu layanan kecil: konseling
                                        karir untuk mahasiswa tingkat akhir.
                                    </p>
                                </div>
                                <div className="flex-shrink-0 md:w-64">
                                    <img
                                        src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=400"
                                        className="h-40 w-full rounded-xl object-cover shadow-sm"
                                        alt="2018"
                                    />
                                </div>
                            </div>
                        </motion.div>

                        {/* Item 2 */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="relative pl-8 md:pl-12"
                        >
                            <div className="absolute top-0 -left-[9px] h-5 w-5 rounded-full border-4 border-white bg-indigo-600 shadow-md"></div>
                            <div className="flex flex-col gap-6 md:flex-row md:gap-10">
                                <div className="flex-1">
                                    <span className="mb-2 inline-block rounded-lg bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
                                        2020
                                    </span>
                                    <h3 className="mb-2 text-xl font-bold text-slate-900">
                                        Transformasi Digital
                                    </h3>
                                    <p className="text-sm leading-relaxed text-slate-500 md:text-base">
                                        Pandemi memaksa kami beradaptasi. Titian
                                        meluncurkan sistem asesmen online
                                        pertama yang memungkinkan tes psikologi
                                        dilakukan dari rumah.
                                    </p>
                                </div>
                                <div className="flex-shrink-0 md:w-64">
                                    <img
                                        src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=400"
                                        className="h-40 w-full rounded-xl object-cover shadow-sm"
                                        alt="2020"
                                    />
                                </div>
                            </div>
                        </motion.div>

                        {/* Item 3 */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="relative pl-8 md:pl-12"
                        >
                            <div className="absolute top-0 -left-[9px] h-5 w-5 rounded-full border-4 border-white bg-green-500 shadow-md"></div>
                            <div className="flex flex-col gap-6 md:flex-row md:gap-10">
                                <div className="flex-1">
                                    <span className="mb-2 inline-block rounded-lg bg-green-50 px-3 py-1 text-xs font-bold text-green-700">
                                        2023 - Sekarang
                                    </span>
                                    <h3 className="mb-2 text-xl font-bold text-slate-900">
                                        Ekosistem Utuh
                                    </h3>
                                    <p className="text-sm leading-relaxed text-slate-500 md:text-base">
                                        Kini Titian memiliki 4 pilar layanan
                                        utama. Kami telah melayani lebih dari
                                        50.000 individu dan bekerja sama dengan
                                        BUMN.
                                    </p>
                                </div>
                                <div className="flex-shrink-0 md:w-64">
                                    <img
                                        src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=400"
                                        className="h-40 w-full rounded-xl object-cover shadow-sm"
                                        alt="Present"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* =========================================
                3. VISI & MISI
               ========================================= */}
            <section className="bg-slate-50 px-4 py-24">
                <div className="mx-auto max-w-6xl">
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid grid-cols-1 gap-8 lg:grid-cols-2"
                    >
                        {/* VISI CARD */}
                        <motion.div
                            variants={fadeInUp}
                            className="flex flex-col items-center rounded-[2.5rem] border border-white bg-white p-10 text-center shadow-xl shadow-blue-100/50 md:p-14"
                        >
                            <div className="mb-8 flex h-20 w-20 rotate-3 items-center justify-center rounded-3xl bg-blue-50 text-blue-600">
                                <Eye size={40} />
                            </div>
                            <h2 className="mb-6 text-3xl font-bold text-slate-900">
                                Visi Kami
                            </h2>
                            <p className="text-lg leading-relaxed text-slate-600">
                                "Menjadi mercusuar pengembangan potensi manusia
                                di Indonesia yang terpercaya, berbasis data, dan
                                memanusiakan manusia."
                            </p>
                        </motion.div>

                        {/* MISI CARD */}
                        <motion.div
                            variants={fadeInUp}
                            className="relative flex flex-col justify-center overflow-hidden rounded-[2.5rem] bg-blue-600 p-10 text-white shadow-xl shadow-blue-200 md:p-14"
                        >
                            <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-white/10 blur-2xl"></div>
                            <div className="mb-8 flex items-center gap-4">
                                <div className="rounded-xl bg-white/20 p-3 backdrop-blur-sm">
                                    <Target size={24} className="text-white" />
                                </div>
                                <h2 className="text-2xl font-bold">
                                    Misi Utama
                                </h2>
                            </div>
                            <ul className="space-y-4">
                                {[
                                    'Menyediakan alat asesmen yang valid & reliabel.',
                                    'Layanan konseling yang inklusif.',
                                    'Edukasi publik tentang kesehatan mental.',
                                    'Inovasi teknologi HR berkelanjutan.',
                                ].map((item, idx) => (
                                    <li
                                        key={idx}
                                        className="flex items-start gap-3"
                                    >
                                        <CheckCircle2
                                            className="mt-1 flex-shrink-0 text-blue-300"
                                            size={20}
                                        />
                                        <span className="font-medium text-blue-50">
                                            {item}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* =========================================
                4. VALUES
               ========================================= */}
            <section className="bg-white py-24">
                <div className="mx-auto max-w-7xl px-4 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <h2 className="mb-4 text-3xl font-bold text-slate-900">
                            Nilai Inti Kami
                        </h2>
                        <p className="text-slate-500">
                            Prinsip yang kami pegang teguh dalam setiap langkah.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
                    >
                        {[
                            {
                                icon: <Target />,
                                color: 'bg-blue-100 text-blue-600',
                                title: 'Impactful',
                                desc: 'Memberi dampak nyata.',
                            },
                            {
                                icon: <Heart />,
                                color: 'bg-pink-100 text-pink-600',
                                title: 'Empati',
                                desc: 'Mendengarkan dengan hati.',
                            },
                            {
                                icon: <Users />,
                                color: 'bg-green-100 text-green-600',
                                title: 'Kolaborasi',
                                desc: 'Tumbuh bersama mitra.',
                            },
                            {
                                icon: <Award />,
                                color: 'bg-orange-100 text-orange-600',
                                title: 'Integritas',
                                desc: 'Jujur dan amanah.',
                            },
                        ].map((val, idx) => (
                            <motion.div
                                key={idx}
                                variants={fadeInUp}
                                className="cursor-default rounded-[2rem] border border-slate-100 bg-slate-50 p-8 transition-all duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-xl"
                            >
                                <div
                                    className={`mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${val.color}`}
                                >
                                    {val.icon}
                                </div>
                                <h4 className="mb-2 text-lg font-bold text-slate-900">
                                    {val.title}
                                </h4>
                                <p className="text-sm text-slate-500">
                                    {val.desc}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* =========================================
                5. TIM KAMI (With Socials)
               ========================================= */}
            <section className="overflow-hidden bg-[#F8FAFC] py-24">
                <div className="mx-auto max-w-7xl px-4 text-center">
                    <h2 className="mb-16 text-3xl font-bold text-slate-900">
                        Tim Dibalik Layar
                    </h2>

                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
                        {TEAM_MEMBERS.map((member, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="group relative"
                            >
                                {/* Hover Effect Background */}
                                <div className="absolute inset-0 rotate-6 rounded-[2rem] bg-blue-600 opacity-0 transition-opacity duration-300 group-hover:opacity-5"></div>

                                <div className="relative z-10 rounded-[2rem] border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 group-hover:shadow-xl">
                                    <div className="mx-auto mb-6 h-24 w-24 overflow-hidden rounded-full border-4 border-slate-50 transition-colors group-hover:border-blue-100">
                                        <img
                                            src={`https://i.pravatar.cc/300?img=${member.img}`}
                                            alt={member.name}
                                            className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
                                        />
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900">
                                        {member.name}
                                    </h3>
                                    <p className="mt-1 mb-4 text-xs font-bold tracking-wider text-blue-600 uppercase">
                                        {member.role}
                                    </p>

                                    {/* --- NEW: SOCIAL ICONS ROW --- */}
                                    <div className="flex justify-center gap-4 border-t border-slate-50 pt-4">
                                        {member.socials.linkedin && (
                                            <a
                                                href={member.socials.linkedin}
                                                className="rounded-full p-2 text-slate-400 transition-all hover:bg-blue-50 hover:text-blue-700"
                                            >
                                                <Linkedin size={18} />
                                            </a>
                                        )}
                                        {member.socials.twitter && (
                                            <a
                                                href={member.socials.twitter}
                                                className="rounded-full p-2 text-slate-400 transition-all hover:bg-sky-50 hover:text-sky-500"
                                            >
                                                <Twitter size={18} />
                                            </a>
                                        )}
                                        {member.socials.instagram && (
                                            <a
                                                href={member.socials.instagram}
                                                className="rounded-full p-2 text-slate-400 transition-all hover:bg-pink-50 hover:text-pink-600"
                                            >
                                                <Instagram size={18} />
                                            </a>
                                        )}
                                        {member.socials.web && (
                                            <a
                                                href={member.socials.web}
                                                className="rounded-full p-2 text-slate-400 transition-all hover:bg-emerald-50 hover:text-emerald-600"
                                            >
                                                <Globe size={18} />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
