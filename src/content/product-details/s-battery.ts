import type { ProductDetail } from './types';

// Source: product_src/ARGOS_SBattery_Extract_Enhanced/ARGOS_SBattery_Final_Draft_EN_TR.docx
export const sBattery: ProductDetail = {
    gallery: [
        { src: '/products/s-battery/photo.webp', alt: { tr: 'ARGOS S-BATTERY hibrit güç modülü', en: 'ARGOS S-BATTERY hybrid power module' } },
    ],
    featureIcons: ['thermometer', 'recycle', 'zap', 'settings', 'shieldCheck', 'globe'],
    tr: {
        badge: 'Hibrit Güç Modülü',
        title: 'S-BATTERY',
        tagline: 'Zorlu Çevre Koşulları ve Kritik Platformlar için Yüksek Güvenilirlikli Güç Kaynağı',
        overviewTitle: 'Ürün Açıklaması',
        overview: [
            'S-BATTERY Hibrit Güç Modülü, savunma sanayii ve endüstriyel uygulamalarda geleneksel lityum-iyon (Li-ion) ve termal bataryaların sınırlamalarını aşmak üzere tasarlanmış yeni nesil bir enerji depolama çözümüdür.',
            'Li-ion bataryalar düşük akım çıkışı, yavaş şarj hızları ve düşük sıcaklıklardaki belirgin kapasite kaybıyla sınırlanırken S-BATTERY modülü, −40 °C ile +71 °C arasındaki geniş çalışma sıcaklığı aralığında anlık yüksek güç ve ultra hızlı enerji aktarımı sağlar.',
        ],
        features: {
            title: 'Öne Çıkan Özellikler',
            items: [
                { title: 'Ekstrem sıcaklık', text: 'Ekstrem sıcaklık koşullarında çalışma' },
                { title: 'Uzun çevrim ömrü' },
                { title: 'Hızlı şarj kabiliyeti' },
                { title: 'Opsiyonel mekanik konfigürasyonlar' },
                { title: 'Geliştirilmiş güvenlik' },
                { title: 'İhracata uygun', text: 'ITAR kısıtlamalarından bağımsız, ihracata uygun' },
            ],
        },
        applications: [
            {
                title: 'Uygulama Alanları',
                items: ['Savunma Sanayii', 'Otomotiv', 'Enerji Şebekeleri', 'AMR / AGV Sistemleri'],
            },
        ],
        tables: [
            {
                title: 'Teknik Özellikler',
                rows: [
                    ['Çalışma sıcaklığı', '−40 °C ile +71 °C'],
                    ['Çevrim ömrü', '> 1.000.000 çevrim'],
                    ['Şarj süresi', 'Yaklaşık 60 s (tam şarj)'],
                    ['Kullanılabilir enerji', 'Yaklaşık 10 Wh eşdeğeri'],
                    ['Mekanik', 'Farklı uygulamalara uygun özelleştirilebilir form faktörü'],
                ],
            },
            {
                title: 'Koruma Özellikleri',
                rows: [
                    ['Aşırı gerilim koruması (OVP)', '42 V'],
                    ['Düşük gerilim kilitlemesi (UVLO)', '10 V'],
                    ['', 'Ani akım sınırlaması'],
                    ['', 'Hücre dengeleme'],
                ],
            },
        ],
    },
    en: {
        badge: 'Hybrid Power Module',
        title: 'S-BATTERY',
        tagline: 'High-Reliability Power Source for Harsh Environments and Critical Platforms',
        overviewTitle: 'Product Overview',
        overview: [
            'The S-BATTERY Hybrid Power Module is a next-generation energy storage solution designed to overcome the limitations of conventional lithium-ion (Li-ion) and thermal batteries in defence and industrial applications.',
            'While Li-ion batteries are limited by low current output, slow charging rates, and significant capacity loss at low temperatures, the S-BATTERY module delivers instantaneous high power and ultra-fast energy transfer across an extreme operating temperature range of −40 °C to +71 °C.',
        ],
        features: {
            title: 'Key Features',
            items: [
                { title: 'Extreme temperature', text: 'Extreme temperature operation' },
                { title: 'Extended cycle life' },
                { title: 'Fast charging capability' },
                { title: 'Optional mechanical variants' },
                { title: 'Enhanced safety' },
                { title: 'Export-friendly', text: 'ITAR-free and export-friendly' },
            ],
        },
        applications: [
            {
                title: 'Applications',
                items: ['Defence Industry', 'Automotive', 'Energy Grids', 'AMR / AGV Systems'],
            },
        ],
        tables: [
            {
                title: 'Technical Specifications',
                rows: [
                    ['Operating temperature', '−40 °C to +71 °C'],
                    ['Cycle life', '> 1,000,000 cycles'],
                    ['Charge time', 'Approx. 60 s to full charge'],
                    ['Usable energy', 'Approx. 10 Wh equivalent'],
                    ['Mechanical', 'Customizable form factor for different applications'],
                ],
            },
            {
                title: 'Protection Features',
                rows: [
                    ['Overvoltage protection (OVP)', '42 V'],
                    ['Undervoltage lockout (UVLO)', '10 V'],
                    ['', 'Inrush current limiting'],
                    ['', 'Cell balancing'],
                ],
            },
        ],
    },
};
