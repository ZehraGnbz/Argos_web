import type { ProductDetail } from './types';

// Source: product_src/ARGOS_CSAL_Extract_Enhanced/ARGOS_CSAL_Draft_EN_TR.docx (published as written, per owner's decision)
export const csal: ProductDetail = {
    gallery: [
        { src: '/products/csal/photo.webp', alt: { tr: 'ARGOS C-SAL lazer nokta takip sensörü', en: 'ARGOS C-SAL laser spot tracking sensor' } },
        { src: '/products/csal/drawing.webp', alt: { tr: 'ARGOS C-SAL mekanik çizim', en: 'ARGOS C-SAL mechanical drawing' } },
    ],
    drawing: { src: '/products/csal/drawing.webp', alt: { tr: 'ARGOS C-SAL mekanik çizim', en: 'ARGOS C-SAL mechanical drawing' } },
    featureIcons: ['shieldCheck', 'gauge', 'radio', 'cpu', 'shield', 'plug'],
    tr: {
        badge: 'Lazer Nokta Takipçisi',
        title: 'C-SAL',
        tagline: 'NATO STANAG 3733 kodlu lazer işaretleyicilerle uyumlu, kompakt, düşük SWaP özellikli lazer nokta takip sensörü',
        overviewTitle: 'Ürün Açıklaması',
        overview: [
            'C-SAL, kodlu veya kodsuz lazer işaretleyicilerden hassas açısal yön bilgisi elde etmek üzere tasarlanmış yeni nesil bir lazer nokta takip sensörüdür.',
            'Kompakt optoelektronik ön ucu (front-end), entegre dijital işlem birimi ve dayanıklı mekanik tasarımı sayesinde güdümlü mühimmat kitleri, küçük İHA’lar, VTOL platformlar, insansız kara araçları (İKA) ve güvenilir terminal güdüm bilgisine ihtiyaç duyan diğer düşük SWaP platformları için uygundur.',
            'Sensör, NATO STANAG 3733 ve kullanıcı tanımlı PRF kodlarını destekleyerek mevcut kara ve hava platformlarındaki lazer işaretleyicilerle uyumlu çalışır.',
            'Geniş dinamik aralık ve etkinliği kanıtlanmış lazer takip mimarilerinden aktarılan güçlü yanlış hedef eleme algoritmaları, karmaşık muharebe ve kentsel ortamlarda dahi hassas takip sağlar.',
            'Modül, kompakt boyutlarına rağmen geniş spektrumlu optik ön ucu ve dijital centroid tabanlı açısal veri çıktısı sayesinde hem görüntü destekli lazer nokta algılamayı hem de doğrudan kodlu lazer algılamayı destekler.',
            'Küçük platformlar için maliyet etkin bir alternatif olarak tasarlanan C-SAL, hafif ve düşük güç tüketimli bir modülde yüksek performans sunar.',
        ],
        features: {
            title: 'Öne Çıkan Özellikler',
            items: [
                { title: 'NATO STANAG 3733', text: 'NATO STANAG 3733 PRF kodlama uyumluluğu' },
                { title: 'Düşük SWaP', text: 'Düşük SWaP mimarisi' },
                { title: 'Full-duplex RS-422', text: 'Full-duplex RS-422 haberleşme arayüzü' },
                { title: 'Entegre dahili test (BIT)', text: 'Entegre dahili test (BIT) fonksiyonu' },
                { title: 'Sızdırmaz mekanik yapı', text: 'Zorlu çevre koşullarına uygun, dayanıklı ve sızdırmaz mekanik yapı' },
                { title: 'HOB sensör bağlantı portu', text: 'Opsiyonel yakınlık/HOB sensör bağlantı portu' },
            ],
        },
        applications: [
            {
                title: 'Uygulama Alanları',
                items: ['Güdüm Kitleri', 'Terminal Navigasyon', 'Elektro-Optik Platformlar', 'Otonom Platformlar'],
            },
        ],
        tables: [
            {
                title: 'Optik ve Algılama Özellikleri',
                rows: [
                    ['Spektral yanıt', '905 ve 1064 nm'],
                    ['Desteklenen kodlar', 'NATO STANAG 3733, kullanıcı tanımlı PRF'],
                    ['Toplam dairesel görüş alanı (FoV)', '50°'],
                    ['Açısal doğruluk', '≤ 0,5° (centroid tabanlı)'],
                    ['Menzil', '3 km, 100 MJ NATO hedefi'],
                    ['Lazer göz güvenliği', 'Class 1'],
                ],
            },
            {
                title: 'Elektriksel ve Haberleşme Özellikleri',
                rows: [
                    ['Giriş gerilimi aralığı', '9–32 V DC (nominal: 28 V)'],
                    ['Güç disipasyonu', '< 5 W'],
                    ['Haberleşme arayüzleri', 'RS-422, Ethernet'],
                ],
            },
            {
                title: 'Çevresel Özellikler',
                rows: [
                    ['Çalışma sıcaklığı', '−40 °C ile +71 °C'],
                    ['Depolama sıcaklığı', '−50 °C ile +85 °C'],
                    ['Mekanik şok dayanımı', '< 5.000 g'],
                ],
            },
            {
                title: 'Mekanik Özellikler',
                rows: [
                    ['Uzunluk', '102 mm'],
                    ['Çap', '60 mm'],
                    ['Ağırlık', '< 120 g (İHA için optimize edilmiş versiyon), < 200 g (güçlendirilmiş versiyon)'],
                    ['Optik pencere', 'Sertleştirilmiş, AR kaplamalı cam'],
                ],
            },
        ],
        drawingTitle: 'Mekanik Çizim',
    },
    en: {
        badge: 'Laser Spot Tracker',
        title: 'C-SAL',
        tagline: 'Compact, low-SWaP laser spot tracking sensor compatible with NATO STANAG 3733 coded laser designators',
        overviewTitle: 'Product Overview',
        overview: [
            'The C-SAL is a next-generation laser spot tracker designed to provide precise angular bearing information from coded or uncoded laser designators.',
            'Its compact optoelectronic front end, integrated digital processing unit, and ruggedized mechanical design make it suitable for guided munition kits, small UAVs, VTOL drones, UGVs, and other low-SWaP platforms requiring reliable terminal guidance cues.',
            'The sensor supports NATO STANAG 3733 and user-defined PRF codes, enabling seamless interoperability with existing ground-based and airborne laser designators.',
            'A wide dynamic range and robust false-target rejection algorithms (inherited from proven laser-tracking architectures) ensure accurate tracking even in cluttered battlefield or urban environments.',
            'Despite its compact dimensions, the module incorporates a wide-spectrum optical front end and digital centroid-based angular reporting, allowing both image-assisted spot detection and direct coded-laser acquisition.',
            'Designed as a cost-effective alternative for small platforms, C-SAL offers high performance in a lightweight, low-power package.',
        ],
        features: {
            title: 'Key Features',
            items: [
                { title: 'NATO STANAG 3733', text: 'Compatible with NATO STANAG 3733 PRF coding' },
                { title: 'Low-SWaP', text: 'Low-SWaP architecture' },
                { title: 'Full-duplex RS-422', text: 'Full-duplex RS-422 interface' },
                { title: 'Built-in test (BIT)', text: 'Integrated built-in test (BIT)' },
                { title: 'Sealed mechanical construction', text: 'Rugged, sealed mechanical construction suitable for harsh environments' },
                { title: 'Proximity/HOB sensor port', text: 'Optional auxiliary proximity/HOB sensor port' },
            ],
        },
        applications: [
            {
                title: 'Applications',
                items: ['Guidance Kits', 'Terminal Navigation', 'Electro-Optical Platforms', 'Autonomous Platforms'],
            },
        ],
        tables: [
            {
                title: 'Optical & Detection',
                rows: [
                    ['Spectral response', '905 & 1064 nm'],
                    ['Supported codes', 'NATO STANAG 3733, custom PRF'],
                    ['Total circular field of view (FoV)', '50°'],
                    ['Angular accuracy', '≤ 0.5° (centroid-based)'],
                    ['Range', '3 km, 100 MJ NATO target'],
                    ['Laser eye safety', 'Class 1'],
                ],
            },
            {
                title: 'Electrical & Communication',
                rows: [
                    ['Input voltage range', '9–32 V DC (nominal: 28 V)'],
                    ['Power dissipation', '< 5 W'],
                    ['Communication interfaces', 'RS-422, Ethernet'],
                ],
            },
            {
                title: 'Environmental',
                rows: [
                    ['Operating temperature', '−40 °C to +71 °C'],
                    ['Storage temperature', '−50 °C to +85 °C'],
                    ['Shock tolerance', '< 5,000 g'],
                ],
            },
            {
                title: 'Mechanical',
                rows: [
                    ['Length', '102 mm'],
                    ['Diameter', '60 mm'],
                    ['Weight', '< 120 g (UAV-optimized), < 200 g (rugged)'],
                    ['Optical window', 'Hardened AR-coated glass'],
                ],
            },
        ],
        drawingTitle: 'Mechanical Drawing',
    },
};
