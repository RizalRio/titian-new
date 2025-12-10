import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { Globe, Image as ImageIcon, Phone, Save, Share2 } from 'lucide-react';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Konfigurasi', href: '/admin/settings' },
];

export default function Index({ settings }: { settings: any }) {
    const [activeTab, setActiveTab] = useState('general');

    const { data, setData, post, processing, errors } = useForm({
        _method: 'POST',
        site_name: settings.site_name || '',
        site_description: settings.site_description || '',
        contact_email: settings.contact_email || '',
        contact_phone: settings.contact_phone || '',
        contact_address: settings.contact_address || '',
        social_instagram: settings.social_instagram || '',
        social_linkedin: settings.social_linkedin || '',
        site_logo: null as File | null,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('admin.settings.update'), {
            preserveScroll: true,
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Konfigurasi Website" />

            <div className="mx-auto flex h-full w-full max-w-4xl flex-1 flex-col gap-6 p-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                            Konfigurasi Website
                        </h1>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400">
                            Atur informasi global situs web Anda.
                        </p>
                    </div>
                    <button
                        onClick={submit}
                        disabled={processing}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
                    >
                        <Save size={16} /> Simpan Perubahan
                    </button>
                </div>

                {/* TABS */}
                <div className="flex border-b border-sidebar-border/70 dark:border-sidebar-border">
                    {[
                        { id: 'general', label: 'Umum', icon: Globe },
                        { id: 'contact', label: 'Kontak', icon: Phone },
                        { id: 'social', label: 'Sosial Media', icon: Share2 },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 border-b-2 px-6 py-3 text-sm font-medium transition-colors ${
                                activeTab === tab.id
                                    ? 'border-neutral-900 text-neutral-900 dark:border-white dark:text-white'
                                    : 'border-transparent text-neutral-500 hover:text-neutral-700 dark:text-neutral-400'
                            }`}
                        >
                            <tab.icon size={16} /> {tab.label}
                        </button>
                    ))}
                </div>

                <form onSubmit={submit} className="space-y-6">
                    {/* TAB: UMUM */}
                    {activeTab === 'general' && (
                        <div className="space-y-4 rounded-xl border border-sidebar-border/70 bg-white p-6 shadow-sm dark:border-sidebar-border dark:bg-sidebar-accent/10">
                            <div>
                                <label className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                                    Nama Website
                                </label>
                                <input
                                    type="text"
                                    className="flex h-10 w-full rounded-md border border-neutral-200 bg-white px-3 py-2 text-sm dark:border-neutral-800 dark:bg-neutral-950 dark:text-white"
                                    value={data.site_name}
                                    onChange={(e) =>
                                        setData('site_name', e.target.value)
                                    }
                                />
                            </div>
                            <div>
                                <label className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                                    Deskripsi Meta (SEO)
                                </label>
                                <textarea
                                    rows={3}
                                    className="flex w-full rounded-md border border-neutral-200 bg-white px-3 py-2 text-sm dark:border-neutral-800 dark:bg-neutral-950 dark:text-white"
                                    value={data.site_description}
                                    onChange={(e) =>
                                        setData(
                                            'site_description',
                                            e.target.value,
                                        )
                                    }
                                ></textarea>
                            </div>

                            {/* Logo Upload */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                                    Logo Website
                                </label>
                                <div className="flex items-center gap-4">
                                    {settings.site_logo && (
                                        <div className="flex h-16 w-16 items-center justify-center rounded-lg border bg-neutral-100 p-2">
                                            <img
                                                src={`/storage/${settings.site_logo}`}
                                                alt="Logo"
                                                className="max-h-full max-w-full"
                                            />
                                        </div>
                                    )}
                                    <label className="flex h-24 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-neutral-300 bg-neutral-50 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900/50">
                                        <div className="flex flex-col items-center justify-center pt-2 pb-2">
                                            <ImageIcon className="mb-1 h-6 w-6 text-neutral-400" />
                                            <p className="text-xs text-neutral-500">
                                                Upload Logo Baru
                                            </p>
                                        </div>
                                        <input
                                            type="file"
                                            className="hidden"
                                            onChange={(e) =>
                                                setData(
                                                    'site_logo',
                                                    e.target.files
                                                        ? e.target.files[0]
                                                        : null,
                                                )
                                            }
                                        />
                                    </label>
                                </div>
                                {data.site_logo && (
                                    <p className="mt-2 text-xs text-green-600">
                                        File dipilih: {data.site_logo.name}
                                    </p>
                                )}
                            </div>
                        </div>
                    )}

                    {/* TAB: KONTAK */}
                    {activeTab === 'contact' && (
                        <div className="space-y-4 rounded-xl border border-sidebar-border/70 bg-white p-6 shadow-sm dark:border-sidebar-border dark:bg-sidebar-accent/10">
                            <div>
                                <label className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                                    Email Resmi
                                </label>
                                <input
                                    type="email"
                                    className="flex h-10 w-full rounded-md border border-neutral-200 bg-white px-3 py-2 text-sm dark:border-neutral-800 dark:bg-neutral-950 dark:text-white"
                                    value={data.contact_email}
                                    onChange={(e) =>
                                        setData('contact_email', e.target.value)
                                    }
                                />
                            </div>
                            <div>
                                <label className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                                    Nomor Telepon / WA
                                </label>
                                <input
                                    type="text"
                                    className="flex h-10 w-full rounded-md border border-neutral-200 bg-white px-3 py-2 text-sm dark:border-neutral-800 dark:bg-neutral-950 dark:text-white"
                                    value={data.contact_phone}
                                    onChange={(e) =>
                                        setData('contact_phone', e.target.value)
                                    }
                                />
                            </div>
                            <div>
                                <label className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                                    Alamat Lengkap
                                </label>
                                <textarea
                                    rows={3}
                                    className="flex w-full rounded-md border border-neutral-200 bg-white px-3 py-2 text-sm dark:border-neutral-800 dark:bg-neutral-950 dark:text-white"
                                    value={data.contact_address}
                                    onChange={(e) =>
                                        setData(
                                            'contact_address',
                                            e.target.value,
                                        )
                                    }
                                ></textarea>
                            </div>
                        </div>
                    )}

                    {/* TAB: SOSIAL */}
                    {activeTab === 'social' && (
                        <div className="space-y-4 rounded-xl border border-sidebar-border/70 bg-white p-6 shadow-sm dark:border-sidebar-border dark:bg-sidebar-accent/10">
                            <div>
                                <label className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                                    Link Instagram
                                </label>
                                <input
                                    type="text"
                                    placeholder="https://instagram.com/..."
                                    className="flex h-10 w-full rounded-md border border-neutral-200 bg-white px-3 py-2 text-sm dark:border-neutral-800 dark:bg-neutral-950 dark:text-white"
                                    value={data.social_instagram}
                                    onChange={(e) =>
                                        setData(
                                            'social_instagram',
                                            e.target.value,
                                        )
                                    }
                                />
                            </div>
                            <div>
                                <label className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                                    Link LinkedIn
                                </label>
                                <input
                                    type="text"
                                    placeholder="https://linkedin.com/in/..."
                                    className="flex h-10 w-full rounded-md border border-neutral-200 bg-white px-3 py-2 text-sm dark:border-neutral-800 dark:bg-neutral-950 dark:text-white"
                                    value={data.social_linkedin}
                                    onChange={(e) =>
                                        setData(
                                            'social_linkedin',
                                            e.target.value,
                                        )
                                    }
                                />
                            </div>
                        </div>
                    )}
                </form>
            </div>
        </AppLayout>
    );
}
