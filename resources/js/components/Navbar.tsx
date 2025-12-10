import { Link } from '@inertiajs/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    // Daftar Menu
    const navLinks = [
        { name: 'Beranda', href: '/' },
        { name: 'Tentang Kami', href: '/about' },
        // Layanan kita buat simpel dulu, nanti bisa jadi dropdown
        { name: 'Layanan', href: '/services' },
        { name: 'Artikel', href: '/articles' },
        { name: 'Tools & Kuis', href: '/assessments' }, // Fitur "Wah" kita
    ];

    return (
        <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white shadow-sm">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 justify-between">
                    {/* Logo & Brand */}
                    <div className="flex items-center">
                        <Link
                            href="/"
                            className="flex flex-shrink-0 items-center gap-2"
                        >
                            {/* Ganti src dengan logo asli nanti */}
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-xl font-bold text-white">
                                T
                            </div>
                            <span className="text-xl font-bold tracking-tight text-gray-800">
                                Titian Indonesia
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex md:items-center md:space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:text-blue-600"
                            >
                                {link.name}
                            </Link>
                        ))}

                        {/* Tombol CTA (Call to Action) */}
                        <Link
                            href="/contact"
                            className="rounded-full bg-blue-600 px-5 py-2 text-sm font-medium text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-700"
                        >
                            Hubungi Kami
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="flex items-center md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus:outline-none"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className="border-t bg-white md:hidden">
                    <div className="space-y-1 px-2 pt-2 pb-3 sm:px-3">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            href="/contact"
                            className="mt-4 block w-full rounded-lg bg-blue-600 px-5 py-3 text-center font-bold text-white"
                            onClick={() => setIsOpen(false)}
                        >
                            Hubungi Kami
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
}
