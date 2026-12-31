import "./globals.css";
import { getLocalBusinessSchema, getWebSiteSchema, toJsonLd } from '@/lib/schema';
import { SITE_URL } from '@/lib/constants';
import { Metadata, Viewport } from 'next';
import { ReactNode } from 'react';
import CartProviderWrapper from '@/providers/CartProviderWrapper';
import NextTopLoader from 'nextjs-toploader';
import { GoogleAnalytics, GoogleTagManager } from '@next/third-parties/google';

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    viewportFit: 'cover',
    interactiveWidget: 'resizes-content',
};

export const metadata: Metadata = {
    title: {
        default: "Trung Tâm Tiếng Trung HSK Việt – Đào Tạo HSK 1–3 & Giao Tiếp Thực Chiến",
        template: "%s | Tiếng Trung HSK Việt"
    },
    description: "Đào tạo tiếng Trung chất lượng cao tại Đà Nẵng & Online toàn quốc: Luyện thi HSK 1–3, giao tiếp công xưởng giày da – may mặc và văn phòng công ty. Lớp nhỏ 6–8 HV, kèm sát phát âm.",
    keywords: [
        "học tiếng trung", "hsk 1", "hsk 2", "hsk 3", "luyện thi hsk",
        "tiếng trung giao tiếp", "tiếng trung công xưởng", "tiếng trung công ty",
        "học tiếng trung đà nẵng", "tự học tiếng trung",
        "từ vựng hsk", "ngữ pháp tiếng trung", "luyện nói shadowing tiếng trung"
    ],
    openGraph: {
        type: "website",
        locale: "vi_VN",
        url: SITE_URL,
        siteName: "Trung Tâm Tiếng Trung HSK Việt",
        title: "Trung Tâm Tiếng Trung HSK Việt – HSK 1–3 & Giao Tiếp Thực Chiến",
        description: "Khóa học tiếng Trung toàn diện từ cơ bản đến nâng cao. Giáo trình chuẩn quốc tế, tích hợp Game từ vựng & Luyện nói Shadowing AI.",
        images: [
            {
                url: `${SITE_URL}/og-image.png`,
                width: 1200,
                height: 630,
                alt: "Trung Tâm Tiếng Trung HSK Việt – Học Tiếng Trung Đúng Trọng Tâm & Thực Chiến"
            }
        ]
    },
    twitter: {
        card: "summary_large_image",
        title: "Trung Tâm Tiếng Trung HSK Việt – HSK 1–3 & Giao Tiếp",
        description: "Luyện thi HSK 1–3, Tiếng Trung công xưởng & văn phòng công ty. Tự luyện Game từ vựng & Shadowing miễn phí.",
        images: [`${SITE_URL}/og-image.png`],
    },
    icons: {
        icon: [
            { url: "/icon.svg", type: "image/svg+xml" },
            { url: "/logo.png", type: "image/png", sizes: "512x512" },
        ],
        apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1
        }
    },
    metadataBase: new URL(SITE_URL),
    alternates: {
        canonical: './',
    },
    verification: {
        google: 'WquyapwQ9ilXV6A7aw8OU9BMj-3BFxybrehuM6n1FWs',
    },
};

interface RootLayoutProps {
    children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
    const localBusinessSchema = getLocalBusinessSchema();
    const websiteSchema = getWebSiteSchema();

    return (
        <html lang="vi" style={{ ['--font-sans' as string]: "'Inter', sans-serif", ['--font-serif' as string]: "'Playfair Display', serif" }}>
            <head>
                <meta charSet="utf-8" />
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    rel="stylesheet"
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@600;700&display=swap"
                />
                <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: toJsonLd(localBusinessSchema) }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: toJsonLd(websiteSchema) }}
                />
            </head>
            <body className="bg-[var(--bg)] text-[var(--text)]">
                <NextTopLoader color="var(--accent)" showSpinner={false} />
                <CartProviderWrapper>
                    {children}
                </CartProviderWrapper>
                {process.env.NEXT_PUBLIC_GA_ID && (
                    <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
                )}
                {process.env.NEXT_PUBLIC_GTM_ID && (
                    <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM_ID} />
                )}
            </body>
        </html>
    );
}
