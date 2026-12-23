import type { Metadata } from 'next';
import CSALPageClient from './CSALPageClient';
import ProductJsonLd from '@/components/ProductJsonLd';

// Shared by the page metadata and the structured data, so the two never drift apart.
const PRODUCT = {
    name: 'C-SAL Lazer Nokta Takipçisi',
    description: 'ARGOS C-SAL kompakt lazer nokta takip sensörü. NATO STANAG 3733 uyumlu, 50° FoV, 3 KM menzil. Güdümlü mühimmat ve İHA platformları için.',
    path: '/urunler/csal',
    image: '/products/csal-overview.png',
};

export const metadata: Metadata = {
    // absolute: the page title already ends with the brand, so skip the layout's "%s | Argos Elektro-Optik" template.
    title: { absolute: `${PRODUCT.name} | Argos Elektro-Optik` },
    alternates: { canonical: PRODUCT.path },
    description: PRODUCT.description,
    keywords: ['lazer nokta takipçisi', 'C-SAL', 'laser spot tracker', 'NATO STANAG', 'güdümlü mühimmat', 'İHA'],
    openGraph: {
        title: `${PRODUCT.name} | Argos Elektro-Optik`,
        description: 'NATO STANAG 3733 uyumlu kompakt lazer nokta takip sensörü.',
        images: [PRODUCT.image],
        type: 'website',
    },
};

export default function CSALPage() {
    return (
        <>
            <ProductJsonLd {...PRODUCT} />
            <CSALPageClient />
        </>
    );
}
