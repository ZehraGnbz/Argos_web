import type { ProductDetail } from './types';

// Source: product_src/ARGOS_ASL100_Extract_Enhanced/ARGOS_ASL100_Final_Draft_EN_TR.docx
export const asl100: ProductDetail = {
    gallery: [
        { src: '/products/asl100/photo.webp', alt: { tr: 'ARGOS ASL100 lazer modülü', en: 'ARGOS ASL100 laser module' } },
        { src: '/products/asl100/drawing.webp', alt: { tr: 'ARGOS ASL100 teknik çizim', en: 'ARGOS ASL100 technical drawing' } },
    ],
    drawing: { src: '/products/asl100/drawing.webp', alt: { tr: 'ARGOS ASL100 teknik çizim', en: 'ARGOS ASL100 technical drawing' } },
    featureIcons: ['activity', 'cpu', 'ruler', 'thermometer', 'feather'],
    tr: {
        badge: 'Lazer Modülü',
        title: 'ASL100',
        tagline: '100 kHz Kısa Menzilli Lazer Modülü',
        features: {
            title: 'Öne Çıkan Özellikler',
            items: [
                { title: '100 kHz', text: '100 kHz\'e kadar örnekleme hızı' },
                { title: 'FPGA tabanlı', text: 'FPGA tabanlı, düşük gecikmeli veri işleme' },
                { title: 'Etkin ölçüm menzili', text: '0,1–100 m' },
                { title: 'Geniş çalışma sıcaklığı aralığı', text: '-40 °C ile +71 °C' },
                { title: 'Ultra hafif tasarım', text: '24 g' },
            ],
        },
        tables: [
            {
                title: 'Temel Teknik Özellikler',
                rows: [
                    ['', 'UART haberleşme arayüzü'],
                    ['Merkezi dalga boyu', '905 nm'],
                    ['Görüş alanı (FoV)', '< 0,5°'],
                    ['Lazer göz güvenliği', 'Class 1'],
                    ['Ortalama güç tüketimi', '≤ 0,45 W'],
                    ['Besleme gerilimi', '4–32 V DC'],
                ],
            },
            {
                title: 'Çevresel ve Mekanik Özellikler',
                rows: [
                    ['Çalışma sıcaklığı', '-40 °C ile +71 °C'],
                    ['Mekanik şok dayanımı', '> 5.000 g'],
                    ['', 'JST konnektör (konfigüre edilebilir)'],
                    ['Tipik boyutlar', '38,0 × 33,6 × 22,2 mm'],
                ],
            },
        ],
        applications: [
            {
                title: 'Uygulama Alanları',
                items: ['İnsansız Hava Araçları (İHA)', 'Otonom Mobilite', 'Seviye Tespiti', 'Robotik Sistemler'],
            },
        ],
        drawingTitle: 'Teknik Çizim',
    },
    en: {
        badge: 'Laser Module',
        title: 'ASL100',
        tagline: '100 kHz Short-Range Laser Module',
        features: {
            title: 'Key Features',
            items: [
                { title: '100 kHz', text: 'Up to 100 kHz sampling rate' },
                { title: 'FPGA-based', text: 'FPGA-based low-latency processing' },
                { title: 'Effective range', text: '0.1–100 m' },
                { title: 'Wide operating temperature range', text: '-40 °C to +71 °C' },
                { title: 'Ultra-lightweight design', text: '24 g' },
            ],
        },
        tables: [
            {
                title: 'Key Parameters',
                rows: [
                    ['', 'UART communication interface'],
                    ['Central wavelength', '905 nm'],
                    ['Field of view (FoV)', '< 0.5°'],
                    ['Laser eye safety', 'Class 1'],
                    ['Average power consumption', '≤ 0.45 W'],
                    ['Supply voltage', '4–32 V DC'],
                ],
            },
            {
                title: 'Environmental & Mechanical',
                rows: [
                    ['Operating temperature', '-40 °C to +71 °C'],
                    ['Shock tolerance', '> 5,000 g'],
                    ['', 'JST connector (configurable)'],
                    ['Typical dimensions', '38.0 × 33.6 × 22.2 mm'],
                ],
            },
        ],
        applications: [
            {
                title: 'Applications',
                items: ['Unmanned Aerial Vehicles (UAVs)', 'Autonomous Mobility', 'Level Detection', 'Robotics'],
            },
        ],
        drawingTitle: 'Technical Drawing',
    },
};
