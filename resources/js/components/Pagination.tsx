import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ links }: { links: any[] }) {
    return (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {links.map((link, key) => {
                // Jangan render jika url null (misal prev di halaman 1)
                if (link.url === null) return null;

                // Label Processing (Ganti &laquo; jadi icon)
                let label = link.label;
                if (link.label.includes('&laquo;'))
                    label = <ChevronLeft size={16} />;
                if (link.label.includes('&raquo;'))
                    label = <ChevronRight size={16} />;

                return (
                    <Link
                        key={key}
                        href={link.url}
                        preserveScroll // Agar tidak scroll ke atas saat klik
                        className={`rounded-lg border px-4 py-2 text-sm font-bold transition-all ${
                            link.active
                                ? // STATE AKTIF: Hitam Pekat & Border Putih Tipis
                                  'scale-105 transform border-slate-700 bg-slate-900 text-white shadow-md'
                                : // STATE BIASA: Abu Gelap
                                  'border-slate-800 bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
                        } `}
                    >
                        {label}
                    </Link>
                );
            })}
        </div>
    );
}
