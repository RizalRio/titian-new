import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar'; // Pastikan path import sesuai
import { Head, usePage } from '@inertiajs/react';
import { PropsWithChildren } from 'react';

interface PublicLayoutProps {
    children: React.ReactNode;
    title?: string;
    description?: string; // Tambahan
    image?: string; // Tambahan
}

// Props title opsional, biar bisa set judul tab browser dinamis
export default function PublicLayout({
    children,
    title,
    description,
    image,
}: PropsWithChildren<{
    title?: string;
    description?: string;
    image?: string;
}>) {
    const { site_settings } = usePage().props as any;

    // Fallback data dari Settings Global
    const metaTitle = title
        ? `${title} - ${site_settings.site_name}`
        : site_settings.site_name;
    const metaDesc =
        description ||
        site_settings.site_description ||
        'Platform pengembangan diri terbaik.';
    const metaImage = image
        ? `/storage/${image}`
        : site_settings.site_logo
          ? `/storage/${site_settings.site_logo}`
          : '/default-og.jpg';
    return (
        <div className="flex min-h-screen flex-col bg-white">
            {/* Mengatur Judul Tab Browser */}
            <Head>
                <title>{title ? title : site_settings.site_name}</title>
                <meta name="description" content={metaDesc} />

                {/* Open Graph / Facebook / WhatsApp */}
                <meta property="og:type" content="website" />
                <meta property="og:title" content={metaTitle} />
                <meta property="og:description" content={metaDesc} />
                <meta property="og:image" content={metaImage} />

                {/* Twitter */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={metaTitle} />
                <meta name="twitter:description" content={metaDesc} />
                <meta name="twitter:image" content={metaImage} />
            </Head>

            {/* Navbar di atas */}
            <Navbar />

            {/* Konten Halaman (Main Content) */}
            {/* pt-0 karena navbar sticky, atau sesuaikan jika perlu padding */}
            <main className="flex-grow">{children}</main>

            {/* Footer di bawah */}
            <Footer />
        </div>
    );
}
