import { Link, usePage } from '@inertiajs/react';
import { Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
    const { site_settings } = usePage().props as any;

    return (
        <footer className="bg-slate-900 pt-16 pb-8 text-white">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-12 grid grid-cols-1 gap-12 md:grid-cols-4">
                    {/* Kolom 1: Brand */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded bg-blue-500 font-bold">
                                T
                            </div>
                            <span className="text-xl font-bold">
                                {site_settings.site_name}
                            </span>
                        </div>
                        <p className="text-sm leading-relaxed text-slate-400">
                            {site_settings.site_description}
                        </p>
                    </div>

                    {/* Kolom 2: Layanan */}
                    <div>
                        <h3 className="mb-4 text-lg font-semibold text-blue-400">
                            Layanan
                        </h3>
                        <ul className="space-y-2 text-slate-300">
                            <li>
                                <Link
                                    href="/services/integritas"
                                    className="transition hover:text-white"
                                >
                                    Titian Integritas
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/services/pendidikan"
                                    className="transition hover:text-white"
                                >
                                    Titian Pendidikan
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/services/karir"
                                    className="transition hover:text-white"
                                >
                                    Titian Karir
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/services/kesehatan"
                                    className="transition hover:text-white"
                                >
                                    Titian Kesehatan
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Kolom 3: Navigasi */}
                    <div>
                        <h3 className="mb-4 text-lg font-semibold text-blue-400">
                            Perusahaan
                        </h3>
                        <ul className="space-y-2 text-slate-300">
                            <li>
                                <Link
                                    href="/about"
                                    className="transition hover:text-white"
                                >
                                    Tentang Kami
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/posts"
                                    className="transition hover:text-white"
                                >
                                    Artikel & Berita
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/privacy"
                                    className="transition hover:text-white"
                                >
                                    Kebijakan Privasi
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Kolom 4: Kontak */}
                    <div>
                        <h3 className="mb-4 text-lg font-semibold text-blue-400">
                            Hubungi Kami
                        </h3>
                        <ul className="space-y-4 text-slate-300">
                            <li className="flex items-start gap-3">
                                <MapPin className="mt-1 h-5 w-5 text-blue-500" />
                                <span className="text-sm">
                                    {site_settings.contact_address}
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="h-5 w-5 text-blue-500" />
                                <span className="text-sm">
                                    {site_settings.contact_phone}
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="h-5 w-5 text-blue-500" />
                                <span className="text-sm">
                                    {site_settings.contact_email}
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Copyright & Social */}
                <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 md:flex-row">
                    <p className="text-sm text-slate-500">
                        © {new Date().getFullYear()} {site_settings.site_name}.
                        All rights reserved.
                    </p>
                    <div className="flex space-x-4">
                        <a
                            href={site_settings.social_instagram}
                            className="text-slate-400 transition hover:text-blue-500"
                        >
                            <Instagram size={20} />
                        </a>
                        <a
                            href={site_settings.social_linkedin}
                            className="text-slate-400 transition hover:text-blue-500"
                        >
                            <Linkedin size={20} />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
