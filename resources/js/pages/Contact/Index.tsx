import PublicLayout from '@/layouts/PublicLayout';
import { useForm, usePage } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import {
    CheckCircle,
    ChevronDown,
    Clock,
    Instagram,
    Linkedin,
    Mail,
    MapPin,
    MessageSquare,
    Phone,
    Send,
    Twitter,
} from 'lucide-react';
import { useState } from 'react';

// --- ANIMATION VARIANTS ---
const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

// --- FAQ DATA ---
const FAQS = [
    {
        q: 'Berapa lama proses asesmen?',
        a: 'Rata-rata 5-10 menit untuk pengerjaan soal, dan hasil keluar instan.',
    },
    {
        q: 'Apakah layanan ini berbayar?',
        a: 'Untuk fitur dasar gratis. Layanan konsultasi mendalam dengan ahli berbayar terjangkau.',
    },
    {
        q: 'Bagaimana cara kerjasama B2B?',
        a: "Silakan isi formulir di atas dengan subjek 'Kerjasama Korporasi'.",
    },
];

export default function Contact() {
    // State untuk Accordion FAQ
    const [openFaq, setOpenFaq] = useState<number | null>(0);
    const { site_settings } = usePage().props as any;

    // Form Handling
    const { data, setData, post, processing, reset, wasSuccessful } = useForm({
        name: '',
        email: '',
        subject: 'Pertanyaan Umum', // Default value
        content: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/contact', {
            onSuccess: () => reset(),
        });
    };

    return (
        <PublicLayout title="Hubungi Kami">
            <div className="relative min-h-screen overflow-hidden bg-[#F8FAFC] px-4 pt-32 pb-20 sm:px-6 lg:px-8">
                {/* 1. Background Decor (Konsisten) */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    <div className="absolute top-[-10%] right-[-5%] h-[600px] w-[600px] rounded-full bg-blue-100/50 mix-blend-multiply blur-[100px]"></div>
                    <div className="absolute bottom-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-indigo-100/50 mix-blend-multiply blur-[100px]"></div>
                </div>

                <div className="relative z-10 mx-auto max-w-7xl">
                    {/* HERO TEXT */}
                    <div className="mx-auto mb-16 max-w-3xl text-center">
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={fadeInUp}
                        >
                            <span className="mb-6 inline-block rounded-full border border-blue-100 bg-white px-4 py-1.5 text-xs font-bold tracking-wider text-blue-600 uppercase shadow-sm">
                                <MessageSquare
                                    size={12}
                                    className="mr-2 inline"
                                />
                                Layanan Pelanggan
                            </span>
                            <h1 className="mb-6 text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">
                                Mari Terhubung
                            </h1>
                            <p className="text-xl leading-relaxed text-slate-500">
                                Punya pertanyaan tentang layanan kami? Atau
                                ingin diskusi tentang kebutuhan perusahaan Anda?
                                Kami siap mendengarkan.
                            </p>
                        </motion.div>
                    </div>

                    {/* 2. MAIN CONTACT CARD (Floating Split) */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="relative flex min-h-[600px] flex-col overflow-hidden rounded-[2.5rem] border border-white bg-white shadow-2xl shadow-blue-100/50 lg:flex-row"
                    >
                        {/* --- KIRI: INFO KONTAK (Blue Gradient) --- */}
                        <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-800 p-10 text-white md:p-14 lg:w-[40%]">
                            {/* Decor */}
                            <div className="pointer-events-none absolute top-0 right-0 h-64 w-64 translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-10 blur-3xl"></div>

                            <div className="relative z-10">
                                <h3 className="mb-2 text-2xl font-bold">
                                    Informasi Kontak
                                </h3>
                                <p className="mb-10 leading-relaxed text-blue-200">
                                    Kunjungi kantor kami atau hubungi via kanal
                                    digital.
                                </p>

                                <div className="space-y-8">
                                    <div className="group flex items-start gap-4">
                                        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/10 backdrop-blur transition-colors group-hover:bg-white/20">
                                            <MapPin
                                                size={24}
                                                className="text-blue-100"
                                            />
                                        </div>
                                        <div>
                                            <p className="mb-1 text-xs font-bold tracking-wide text-blue-200 uppercase">
                                                Kantor Pusat
                                            </p>
                                            <p className="text-lg leading-snug font-medium text-white">
                                                {site_settings.contact_address ||
                                                    'Jl. Merdeka No. 45, Jakarta Selatan'}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="group flex items-start gap-4">
                                        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/10 backdrop-blur transition-colors group-hover:bg-white/20">
                                            <Mail
                                                size={24}
                                                className="text-blue-100"
                                            />
                                        </div>
                                        <div>
                                            <p className="mb-1 text-xs font-bold tracking-wide text-blue-200 uppercase">
                                                Email
                                            </p>
                                            <a
                                                href={`mailto:${site_settings.contact_email}`}
                                                className="text-lg font-medium text-white transition hover:text-blue-100"
                                            >
                                                {site_settings.contact_email ||
                                                    'halo@titian.id'}
                                            </a>
                                        </div>
                                    </div>

                                    <div className="group flex items-start gap-4">
                                        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/10 backdrop-blur transition-colors group-hover:bg-white/20">
                                            <Phone
                                                size={24}
                                                className="text-blue-100"
                                            />
                                        </div>
                                        <div>
                                            <p className="mb-1 text-xs font-bold tracking-wide text-blue-200 uppercase">
                                                Telepon / WhatsApp
                                            </p>
                                            <a
                                                href={`https://wa.me/${site_settings.contact_phone?.replace(/[^0-9]/g, '')}`}
                                                target="_blank"
                                                className="text-lg font-medium text-white transition hover:text-blue-100"
                                            >
                                                {site_settings.contact_phone ||
                                                    '+62 812 3456 7890'}
                                            </a>
                                            <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-blue-300">
                                                <Clock size={14} /> Senin -
                                                Jumat, 09:00 - 17:00
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Socials */}
                            <div className="relative z-10 mt-12 border-t border-white/20 pt-8">
                                <p className="mb-4 text-xs font-bold tracking-widest text-blue-200 uppercase">
                                    Ikuti Kami
                                </p>
                                <div className="flex gap-4">
                                    <a
                                        href={site_settings.social_linkedin}
                                        target="_blank"
                                        className="rounded-full bg-white/10 p-3 transition-all hover:scale-110 hover:bg-white hover:text-blue-600"
                                    >
                                        <Linkedin size={20} />
                                    </a>
                                    <a
                                        href={site_settings.social_instagram}
                                        target="_blank"
                                        className="rounded-full bg-white/10 p-3 transition-all hover:scale-110 hover:bg-white hover:text-blue-600"
                                    >
                                        <Instagram size={20} />
                                    </a>
                                    <a
                                        href="#"
                                        className="rounded-full bg-white/10 p-3 transition-all hover:scale-110 hover:bg-white hover:text-blue-600"
                                    >
                                        <Twitter size={20} />
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* --- KANAN: FORMULIR (Clean White) --- */}
                        <div className="relative bg-white p-10 md:p-14 lg:w-[60%]">
                            {/* SUCCESS OVERLAY */}
                            {wasSuccessful && (
                                <div className="absolute inset-0 z-20 flex animate-in flex-col items-center justify-center bg-white/95 p-8 text-center backdrop-blur duration-300 fade-in zoom-in">
                                    <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600 shadow-sm">
                                        <CheckCircle size={40} />
                                    </div>
                                    <h3 className="mb-2 text-3xl font-bold text-slate-900">
                                        Pesan Terkirim!
                                    </h3>
                                    <p className="max-w-md text-lg text-slate-500">
                                        Terima kasih telah menghubungi kami. Tim
                                        kami akan segera membalas pesan Anda.
                                    </p>
                                    <button
                                        onClick={() => window.location.reload()}
                                        className="mt-8 rounded-xl bg-slate-900 px-8 py-3 font-bold text-white shadow-lg transition hover:bg-blue-600 hover:shadow-blue-200"
                                    >
                                        Kirim Pesan Lain
                                    </button>
                                </div>
                            )}

                            <h3 className="mb-8 text-2xl font-bold text-slate-900">
                                Kirim Pesan
                            </h3>

                            <form onSubmit={submit} className="space-y-6">
                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <label className="ml-1 text-sm font-bold text-slate-700">
                                            Nama Lengkap
                                        </label>
                                        <input
                                            type="text"
                                            className="w-full rounded-2xl border-transparent bg-slate-50 px-5 py-4 font-medium text-slate-700 transition-all outline-none placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                            placeholder="Contoh: Budi Santoso"
                                            value={data.name}
                                            onChange={(e) =>
                                                setData('name', e.target.value)
                                            }
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="ml-1 text-sm font-bold text-slate-700">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            className="w-full rounded-2xl border-transparent bg-slate-50 px-5 py-4 font-medium text-slate-700 transition-all outline-none placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                            placeholder="budi@email.com"
                                            value={data.email}
                                            onChange={(e) =>
                                                setData('email', e.target.value)
                                            }
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="ml-1 text-sm font-bold text-slate-700">
                                        Subjek
                                    </label>
                                    <div className="relative">
                                        <select
                                            className="w-full cursor-pointer appearance-none rounded-2xl border-transparent bg-slate-50 px-5 py-4 font-medium text-slate-700 transition-all outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                            value={data.subject}
                                            onChange={(e) =>
                                                setData(
                                                    'subject',
                                                    e.target.value,
                                                )
                                            }
                                        >
                                            <option>Pertanyaan Umum</option>
                                            <option>
                                                Kerjasama / Partnership
                                            </option>
                                            <option>Layanan Korporasi</option>
                                            <option>Masalah Teknis</option>
                                        </select>
                                        <ChevronDown
                                            className="pointer-events-none absolute top-1/2 right-5 -translate-y-1/2 text-slate-400"
                                            size={20}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="ml-1 text-sm font-bold text-slate-700">
                                        Pesan
                                    </label>
                                    <textarea
                                        rows={4}
                                        className="w-full resize-none rounded-2xl border-transparent bg-slate-50 px-5 py-4 font-medium text-slate-700 transition-all outline-none placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                        placeholder="Tuliskan detail kebutuhan Anda..."
                                        value={data.content}
                                        onChange={(e) =>
                                            setData('content', e.target.value)
                                        }
                                        required
                                    ></textarea>
                                </div>

                                <button
                                    disabled={processing}
                                    className="flex w-full items-center justify-center gap-3 rounded-2xl bg-slate-900 py-4 font-bold text-white shadow-xl shadow-slate-200 transition-all hover:-translate-y-1 hover:bg-blue-600 hover:shadow-blue-200 disabled:cursor-not-allowed disabled:opacity-70"
                                >
                                    {processing ? (
                                        'Mengirim...'
                                    ) : (
                                        <>
                                            <Send size={18} /> Kirim Sekarang
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </motion.div>

                    {/* 3. FAQ SECTION (Accordion) */}
                    <div className="mx-auto mt-24 max-w-3xl">
                        <div className="mb-10 text-center">
                            <h2 className="text-2xl font-bold text-slate-900">
                                Pertanyaan Sering Diajukan
                            </h2>
                        </div>

                        <div className="space-y-4">
                            {FAQS.map((faq, idx) => (
                                <div
                                    key={idx}
                                    className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-shadow hover:shadow-md"
                                >
                                    <button
                                        onClick={() =>
                                            setOpenFaq(
                                                openFaq === idx ? null : idx,
                                            )
                                        }
                                        className="flex w-full items-center justify-between p-6 text-left"
                                    >
                                        <span className="text-lg font-bold text-slate-700">
                                            {faq.q}
                                        </span>
                                        <div
                                            className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-slate-50 transition-all duration-300 ${openFaq === idx ? 'rotate-180 bg-blue-50 text-blue-600' : 'text-slate-400'}`}
                                        >
                                            <ChevronDown size={20} />
                                        </div>
                                    </button>
                                    <AnimatePresence>
                                        {openFaq === idx && (
                                            <motion.div
                                                initial={{
                                                    height: 0,
                                                    opacity: 0,
                                                }}
                                                animate={{
                                                    height: 'auto',
                                                    opacity: 1,
                                                }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden"
                                            >
                                                <div className="border-t border-slate-50 px-6 pt-4 pb-8 leading-relaxed text-slate-500">
                                                    {faq.a}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
}
