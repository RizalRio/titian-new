import { Head, Link } from '@inertiajs/react';

export default function Error({ status }: { status: number }) {
    const title =
        {
            503: '503: Service Unavailable',
            500: '500: Server Error',
            404: '404: Page Not Found',
            403: '403: Forbidden',
        }[status] || 'An Error Occurred';

    const description =
        {
            404: 'Maaf, halaman yang Anda cari tidak dapat ditemukan.',
            403: 'Anda tidak memiliki akses ke halaman ini.',
            500: 'Terjadi kesalahan pada server kami.',
        }[status] || 'Silakan coba lagi nanti.';

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center">
            <Head title={title} />
            <h1 className="mb-4 text-6xl font-extrabold text-blue-600">
                {status}
            </h1>
            <h2 className="mb-2 text-2xl font-bold text-slate-900">{title}</h2>
            <p className="mb-8 text-slate-500">{description}</p>
            <Link
                href="/"
                className="rounded-xl bg-slate-900 px-6 py-3 font-bold text-white transition hover:bg-black"
            >
                Kembali ke Beranda
            </Link>
        </div>
    );
}
