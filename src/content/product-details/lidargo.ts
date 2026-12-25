import type { ProductDetail } from './types';

// LidarGO (formerly ASL-40): the page as it was live (old src/app/urunler/asl20/ASL20PageClient.tsx).
// /urunler/asl40 redirects here (next.config.ts).
export const lidargo: ProductDetail = {
    // Beside the product name: the housing photo, then the dimension drawing (owner's choice).
    gallery: [
        { src: '/products/lidargo/photo.webp', alt: { tr: 'ARGOS LidarGO lazer mesafe ölçer', en: 'ARGOS LidarGO laser range finder' } },
        { src: '/products/lidargo/drawing.webp', alt: { tr: 'ARGOS LidarGO teknik çizim, ön ve yan görünüş', en: 'ARGOS LidarGO dimension drawing, front and side views' } },
    ],
    overviewImage: { src: '/products/lidargo/overview.webp', alt: { tr: 'ARGOS LidarGO kasası', en: 'ARGOS LidarGO housing' } },
    featureIcons: ['gauge', 'cpu', 'ruler', 'thermometer', 'shieldCheck', 'radio'],
    tr: {
        badge: 'Lazer Mesafe Ölçer',
        title: 'LidarGO',
        tagline: 'Yüksek Hızlı Kısa Menzilli Lazer Modülü',
        overviewTitle: 'Ürün Genel Bakış',
        overview: [
            'LidarGO, yüksek hızlı kısa menzilli bir lazer mesafe ölçüm modülüdür. 1 kHz\'e varan örnekleme hızı, düşük gecikmeli STM32 işleme ve ultra kompakt formuyla İHA, otonom araç ve robotik sistemler için ideal bir çözümdür.',
            'LidarGO, kompakt yapısı ve yüksek örnekleme kabiliyeti sayesinde kısa menzilde hassas mesafe ölçümü gerektiren sistemler için geliştirilmiştir.',
            'STM32 tabanlı gerçek zamanlı işleme mimarisi, düşük gecikme ile kararlı veri üretir. UART arayüzü ile mevcut aviyonik, otonom sürüş ve robotik kontrol birimlerine hızlı entegrasyon sağlar.',
        ],
        features: {
            title: 'Temel Özellikler',
            items: [
                { title: '1 kHz Örnekleme', text: 'Yüksek örnekleme hızıyla anlık mesafe ölçümü' },
                { title: 'STM32 İşleme', text: 'Düşük gecikmeli STM32 tabanlı gerçek zamanlı işleme' },
                { title: '0.1-40m Menzil', text: 'Geniş etkin menzille çok yönlü kullanım' },
                { title: '-40°C / +71°C', text: 'Ekstrem sıcaklık koşullarında güvenilir çalışma' },
                { title: 'Class 1 Göz Güvenliği', text: 'Uluslararası güvenlik standartlarına uygunluk' },
                { title: 'UART Haberleşme', text: 'Kolay entegrasyon için standart arayüz' },
            ],
        },
        tables: [
            {
                title: 'Optik & Algılama',
                rows: [
                    ['Merkez Dalga Boyu', '905 nm'],
                    ['Görüş Alanı (FoV)', '< 0.5°'],
                    ['Etkin Menzil', '0.1–40 m'],
                    ['Göz Güvenliği', 'Class 1'],
                ],
            },
            {
                title: 'İşleme & Haberleşme',
                rows: [
                    ['İşleme Mimarisi', 'STM32 Tabanlı'],
                    ['Gecikme', 'Düşük Gecikme'],
                    ['Haberleşme Arayüzü', 'UART'],
                    ['Örnekleme Hızı', '1 kHz\'e kadar'],
                ],
            },
            {
                title: 'Mekanik',
                rows: [
                    ['Boyutlar (G × Y × D)', '55 × 38 × 22 mm'],
                    ['Ağırlık', '24 g'],
                    ['Konnektör', 'JST (yapılandırılabilir)'],
                    ['Form Faktörü', 'Ultra Hafif / Kompakt'],
                ],
            },
            {
                title: 'Güç & Çevresel',
                rows: [
                    ['Çalışma Sıcaklığı', '-40°C ... +71°C'],
                    ['Güç Tüketimi', '≤ 0.45 W'],
                    ['Besleme Gerilimi', 'DC 4–32 V'],
                    ['Şok Toleransı', '5,000 g'],
                ],
            },
        ],
        applications: [
            {
                title: 'Uygulama Alanları',
                items: ['İHA Sistemleri', 'Otonom Araçlar', 'Seviye Algılama', 'Robotik Sistemler'],
            },
        ],
    },
    en: {
        badge: 'Laser Range Finder',
        title: 'LidarGO',
        tagline: 'High-Speed Short-Range Laser Module',
        overviewTitle: 'Product Overview',
        overview: [
            'LidarGO is a high-speed short-range laser range measurement module. With up to 1 kHz sampling rate, low-latency STM32 processing, and an ultra-compact form, it is an ideal solution for UAV, autonomous vehicle, and robotic systems.',
            'LidarGO is developed for systems that require precise short-range distance measurement with a compact footprint and high sampling capability.',
            'Its STM32-based real-time processing architecture delivers stable output with low latency. The UART interface enables rapid integration into existing avionics, autonomous driving, and robotics control units.',
        ],
        features: {
            title: 'Key Features',
            items: [
                { title: '1 kHz Sampling', text: 'Instant distance measurement with high sampling rate' },
                { title: 'STM32 Processing', text: 'Low-latency STM32-based real-time processing' },
                { title: '0.1-40m Range', text: 'Versatile usage with wide effective range' },
                { title: '-40°C / +71°C', text: 'Reliable operation in extreme temperature conditions' },
                { title: 'Class 1 Eye Safety', text: 'Compliant with international safety standards' },
                { title: 'UART Communication', text: 'Standard interface for easy integration' },
            ],
        },
        tables: [
            {
                title: 'Optics & Detection',
                rows: [
                    ['Central Wavelength', '905 nm'],
                    ['Field of View (FoV)', '< 0.5°'],
                    ['Effective Range', '0.1–40 m'],
                    ['Eye Safety', 'Class 1'],
                ],
            },
            {
                title: 'Processing & Communication',
                rows: [
                    ['Processing Architecture', 'STM32-Based'],
                    ['Latency', 'Low Latency'],
                    ['Communication Interface', 'UART'],
                    ['Sampling Rate', 'Up to 1 kHz'],
                ],
            },
            {
                title: 'Mechanical',
                rows: [
                    ['Dimensions (W × H × D)', '55 × 38 × 22 mm'],
                    ['Weight', '24 g'],
                    ['Connector', 'JST (Configurable)'],
                    ['Form Factor', 'Ultra-Lightweight / Compact'],
                ],
            },
            {
                title: 'Power & Environmental',
                rows: [
                    ['Power Consumption', '≤ 0.45 W'],
                    ['Supply Voltage', 'DC 4–32 V'],
                    ['Operating Temperature', '-40°C to +71°C'],
                    ['Shock Tolerance', '5,000 g'],
                ],
            },
        ],
        applications: [
            {
                title: 'Applications',
                items: ['UAV Systems', 'Autonomous Vehicles', 'Level Sensing', 'Robotics Systems'],
            },
        ],
    },
};
