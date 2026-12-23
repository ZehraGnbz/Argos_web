import type { Metadata } from 'next';
import SBatteryPageClient from './SBatteryPageClient';
import ProductJsonLd from '@/components/ProductJsonLd';

// Shared by the page metadata and the structured data, so the two never drift apart.
const PRODUCT = {
    name: 'S-Battery Hibrit Güç Modülü',
    description: 'ARGOS S-Battery hibrit güç modülü. -40°C ile +71°C arası çalışma, 1,000,000+ döngü ömrü, 60 saniye şarj. Savunma ve endüstriyel uygulamalar için ideal.',
    path: '/urunler/s-battery',
    image: '/products/s%20battery%20datasheet.png',
};

export const metadata: Metadata = {
    // absolute: the page title already ends with the brand, so skip the layout's "%s | Argos Elektro-Optik" template.
    title: { absolute: `${PRODUCT.name} | Argos Elektro-Optik` },
    alternates: { canonical: PRODUCT.path },
    description: PRODUCT.description,
    keywords: ['hibrit batarya', 'S-Battery', 'güç modülü', 'savunma', 'ITAR-free', 'supercapacitor'],
    openGraph: {
        title: `${PRODUCT.name} | Argos Elektro-Optik`,
        description: 'Yüksek güvenilirlikli hibrit güç modülü. Ekstrem sıcaklıklarda anlık yüksek güç.',
        images: [PRODUCT.image],
        type: 'website',
    },
};

export default function SBatteryPage() {
    return (
        <>
            <ProductJsonLd {...PRODUCT} />
            <SBatteryPageClient />
        </>
    );
}
