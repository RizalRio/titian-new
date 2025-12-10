import PublicLayout from '@/layouts/PublicLayout';
import { Link } from '@inertiajs/react';
import {
    BookOpen,
    Briefcase,
    Check,
    ChevronRight,
    Clock,
    Heart,
    MessageCircle,
    Phone,
    Shield,
    Star,
    Users,
} from 'lucide-react';

// --- TYPES ---
interface Service {
    id: number;
    title: string;
    description: string;
    content: string;
    slug: string;
}

interface Props {
    service: Service;
    otherServices: Service[];
}

// --- HELPER ICONS ---
const getIcon = (title: string) => {
    if (title.toLowerCase().includes('karir')) return <Briefcase size={18} />;
    if (title.toLowerCase().includes('pendidikan'))
        return <BookOpen size={18} />;
    if (title.toLowerCase().includes('integritas')) return <Shield size={18} />;
    if (title.toLowerCase().includes('sehat')) return <Heart size={18} />;
    return <Star size={18} />;
};

export default function Show({ service, otherServices }: Props) {
    return (
        <PublicLayout title={service.title}>
            {/* 1. HERO SECTION: Clean & Soft */}
            <div className="relative overflow-hidden bg-slate-50 pt-32 pb-24">
                {/* Soft Background Decoration */}
                <div className="absolute top-0 right-0 h-[500px] w-[500px] translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-100/40 blur-[100px]"></div>

                <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
                    {/* Breadcrumb Pill */}
                    <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm text-slate-500 shadow-sm transition-all hover:shadow-md">
                        <Link
                            href="/"
                            className="transition hover:text-blue-600"
                        >
                            Beranda
                        </Link>
                        <ChevronRight size={14} className="text-slate-300" />
                        <span className="text-slate-400">Layanan</span>
                        <ChevronRight size={14} className="text-slate-300" />
                        <span className="truncate font-bold text-blue-600">
                            {service.title}
                        </span>
                    </div>

                    <h1 className="mb-6 text-4xl leading-tight font-bold tracking-tight text-slate-900 md:text-6xl">
                        {service.title}
                    </h1>
                    <p className="mx-auto max-w-3xl text-xl leading-relaxed font-medium text-slate-500">
                        {service.description}
                    </p>
                </div>
            </div>

            {/* 2. MAIN CONTENT LAYOUT */}
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                    {/* --- LEFT COLUMN: CONTENT (8 Columns) --- */}
                    <div className="lg:col-span-8">
                        {/* Featured Image (Rounded Besar) */}
                        <div className="mb-12 overflow-hidden rounded-[2.5rem] border-4 border-white shadow-2xl shadow-blue-100/50">
                            <img
                                src={`https://source.unsplash.com/1200x600/?${service.slug.split('-').join(',')},meeting`}
                                onError={(e) => {
                                    e.currentTarget.src =
                                        'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200';
                                }}
                                alt={service.title}
                                className="h-auto w-full transform object-cover transition duration-1000 hover:scale-105"
                            />
                        </div>

                        {/* === BAGIAN YANG DIPERBAIKI: VALUE CARDS === */}
                        <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2">
                            {/* Card 1: Pendekatan Personal */}
                            <div className="group rounded-[2rem] border border-slate-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl">
                                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
                                    <Users size={24} strokeWidth={2} />
                                </div>
                                <h3 className="mb-3 text-lg font-bold text-slate-900">
                                    Pendekatan Personal
                                </h3>
                                <p className="text-sm leading-relaxed text-slate-500">
                                    Analisis unik untuk setiap individu. Kami
                                    tidak menggunakan template massal, tapi
                                    memahami karaktermu.
                                </p>
                            </div>

                            {/* Card 2: Jadwal Fleksibel (Highlight Style) */}
                            <div className="group rounded-[2rem] border border-slate-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl">
                                {/* Perhatikan class group-hover di bawah ini sudah diganti jadi blue-600 */}
                                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
                                    <Clock size={24} strokeWidth={2} />
                                </div>
                                <h3 className="mb-3 text-lg font-bold text-slate-900">
                                    Jadwal Fleksibel
                                </h3>
                                <p className="text-sm leading-relaxed text-slate-500">
                                    Atur sesi konsultasi <strong>Online</strong>{' '}
                                    atau <strong>Offline</strong> sesuai waktu
                                    luangmu. Senin - Minggu tersedia.
                                </p>
                            </div>
                        </div>

                        {/* Article Content */}
                        <div className="prose prose-lg prose-slate max-w-none text-slate-600">
                            <h3 className="text-3xl font-bold tracking-tight text-slate-900">
                                Detail Program
                            </h3>
                            <div className="mt-3 mb-8 h-1.5 w-16 rounded-full bg-blue-500"></div>

                            {service.content && service.content.length > 50 ? (
                                <div
                                    dangerouslySetInnerHTML={{
                                        __html: service.content,
                                    }}
                                />
                            ) : (
                                <div className="space-y-8">
                                    <p className="text-lg leading-relaxed">
                                        Layanan <strong>{service.title}</strong>{' '}
                                        adalah solusi komprehensif yang
                                        dirancang untuk membantu Anda
                                        mengidentifikasi, mengukur, dan
                                        mengembangkan potensi terbaik. Kami
                                        menggunakan metodologi terkini yang
                                        telah teruji secara ilmiah.
                                    </p>

                                    <div className="rounded-[2rem] border border-blue-100 bg-blue-50/50 p-8">
                                        <h4 className="mb-6 flex items-center gap-2 text-xl font-bold text-slate-900">
                                            <Star
                                                className="fill-current text-yellow-500"
                                                size={24}
                                            />
                                            Apa yang Anda Dapatkan?
                                        </h4>
                                        <ul className="not-prose grid list-none grid-cols-1 gap-4 pl-0 md:grid-cols-2">
                                            {[
                                                'Sesi Asesmen (90 Menit)',
                                                'Laporan Analisis Full',
                                                'Konsultasi 1-on-1',
                                                'Sertifikat Digital',
                                                'Action Plan Personal',
                                                'Akses Materi Seumur Hidup',
                                            ].map((item, idx) => (
                                                <li
                                                    key={idx}
                                                    className="flex items-center gap-3 rounded-2xl border border-slate-100/50 bg-white p-4 shadow-sm"
                                                >
                                                    <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                                                        <Check
                                                            size={14}
                                                            strokeWidth={3}
                                                        />
                                                    </div>
                                                    <span className="text-sm font-semibold text-slate-700">
                                                        {item}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <p className="text-lg leading-relaxed">
                                        Dalam program ini, Anda akan didampingi
                                        oleh para ahli yang memiliki sertifikasi
                                        profesional di bidangnya. Kami percaya
                                        bahwa setiap individu memiliki ruang
                                        untuk bertumbuh.
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* FAQ Simple */}
                        <div className="mt-16 border-t border-slate-100 pt-10">
                            <h3 className="mb-6 text-2xl font-bold text-slate-900">
                                Pertanyaan Umum
                            </h3>
                            <div className="space-y-4">
                                {[
                                    'Berapa lama proses asesmen?',
                                    'Apakah data saya aman?',
                                    'Bisa reschedule jadwal?',
                                ].map((q, i) => (
                                    <div
                                        key={i}
                                        className="group flex cursor-pointer items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-md"
                                    >
                                        <span className="font-semibold text-slate-700 group-hover:text-blue-700">
                                            {q}
                                        </span>
                                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-50 text-slate-400 transition group-hover:bg-blue-100 group-hover:text-blue-600">
                                            <ChevronRight size={18} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* --- RIGHT COLUMN: STICKY SIDEBAR --- */}
                    <div className="space-y-8 lg:col-span-4">
                        {/* 1. Contact Card (Sticky) */}
                        <div className="sticky top-24 space-y-8">
                            <div className="relative overflow-hidden rounded-[2rem] border border-slate-100 bg-white p-8 shadow-xl shadow-slate-200/40">
                                {/* Decor Blob */}
                                <div className="absolute top-0 right-0 -mt-10 -mr-10 h-32 w-32 rounded-bl-full bg-blue-50"></div>

                                <div className="relative z-10">
                                    <h3 className="mb-2 text-2xl font-bold text-slate-900">
                                        Siap Memulai?
                                    </h3>
                                    <p className="mb-8 text-sm text-slate-500">
                                        Konsultasikan kebutuhanmu sekarang.
                                        Gratis tanya-tanya!
                                    </p>

                                    <a
                                        href="https://wa.me/6281234567890"
                                        className="mb-4 block flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-4 text-center font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700"
                                    >
                                        <MessageCircle size={20} /> Chat
                                        WhatsApp
                                    </a>

                                    <div className="space-y-4 border-t border-slate-100 pt-4">
                                        <div className="flex items-center gap-4">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 text-slate-400">
                                                <Phone size={18} />
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                                                    Call Center
                                                </p>
                                                <p className="font-bold text-slate-700">
                                                    021-3456-7890
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* 2. Menu Navigasi Layanan Lain */}
                            <div className="rounded-[2rem] border border-slate-100 bg-white p-6 shadow-sm">
                                <h4 className="mb-4 px-2 font-bold text-slate-900">
                                    Layanan Lainnya
                                </h4>
                                <div className="space-y-2">
                                    {otherServices.map((other) => (
                                        <Link
                                            key={other.id}
                                            href={`/service/${other.slug}`}
                                            className="group flex items-center gap-3 rounded-2xl p-3 transition-all hover:bg-slate-50"
                                        >
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 text-slate-400 transition-all group-hover:bg-blue-600 group-hover:text-white">
                                                {getIcon(other.title)}
                                            </div>
                                            <span className="text-sm font-semibold text-slate-600 transition-all group-hover:text-blue-700">
                                                {other.title}
                                            </span>
                                            <ChevronRight
                                                size={16}
                                                className="ml-auto text-slate-300 opacity-0 transition-all group-hover:opacity-100"
                                            />
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
}
