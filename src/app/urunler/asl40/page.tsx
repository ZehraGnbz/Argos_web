import type { Metadata } from 'next';
import ASL40PageClient from '../asl20/ASL20PageClient';
import ProductJsonLd from '@/components/ProductJsonLd';

// Shared by the page metadata and the structured data, so the two never drift apart.
const PRODUCT = {
    name: 'ASL-40 Lazer Mesafe Ölçer',
    description: 'ARGOS ASL-40 yüksek hızlı kısa menzilli lazer modülü. 100 kHz örnekleme, FPGA tabanlı işleme, -40°C ile +71°C arası çalışma sıcaklığı. İHA ve robotik sistemler için ideal.',
    path: '/urunler/asl40',
    image: '/products/asl40-datasheet.png',
};

export const metadata: Metadata = {
    // absolute: the page title already ends with the brand, so skip the layout's "%s | Argos Elektro-Optik" template.
    title: { absolute: `${PRODUCT.name} | Argos Elektro-Optik` },
    alternates: { canonical: PRODUCT.path },
    description: PRODUCT.description,
    keywords: ['lazer mesafe ölçer', 'ASL-40', 'laser range finder', 'İHA', 'robotik', 'FPGA', 'elektro-optik'],
    openGraph: {
        title: `${PRODUCT.name} | Argos Elektro-Optik`,
        description: 'Yüksek hızlı kısa menzilli lazer mesafe ölçüm modülü. 100 kHz örnekleme, FPGA işleme.',
        images: [PRODUCT.image],
        type: 'website',
    },
};

export default function ASL40Page()
{
    return (
        <>
            <ProductJsonLd {...PRODUCT} />
            <ASL40PageClient />
        </>
    );
}
