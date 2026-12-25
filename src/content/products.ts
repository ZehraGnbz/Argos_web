// Single source of truth for products.
// A product listed here gets its page at /urunler/<slug> (content in src/content/product-details/<slug>.ts),
// and appears in the sitemap, navbar product menu, footer, homepage product cards and admin panel filter,
// with page metadata, share card and structured data generated from these fields.

type CardText = {
    title: string;
    subtitle: string;
    /** Optional sentence under the title. */
    description?: string;
    specs: string[];
};

export type Product = {
    /** URL segment (/urunler/<slug>) and the key stored with datasheet download leads. */
    slug: string;
    /** Product code as written in its draft; used in the admin panel and download records. */
    code: string;
    /** Name in the navbar menu and footer, per language. Defaults to the code. */
    menuLabel?: { tr: string; en: string };
    /** Search engine data (Turkish): page title and meta description (also used on share cards), main image. */
    seo: {
        name: string;
        description: string;
        image: string;
    };
    /** Homepage product card. */
    card: { tr: CardText; en: CardText };
    /** Downloadable datasheet; the download button is hidden when a product has none. */
    datasheet?: { file: string; downloadName: { tr: string; en: string } };
    /** Passive: kept here but not shown anywhere on the site and its page is not built. Remove the flag to show it again. */
    hidden?: boolean;
};

const productList: Product[] = [
    {
        slug: 'asl20',
        code: 'ASL20',
        hidden: true, // passive for now (owner's request)
        seo: {
            name: 'ASL20 100 kHz Kısa Menzilli Lazer Modülü',
            description: 'ARGOS ASL20 100 kHz Kısa Menzilli Lazer Modülü. 100 kHz\'e kadar örnekleme hızı, FPGA tabanlı, düşük gecikmeli veri işleme. Etkin ölçüm menzili: 0,1–20 m. Ultra hafif tasarım: 24 g.',
            image: '/products/asl20/photo.webp',
        },
        card: {
            tr: {
                title: '100 kHz Kısa Menzilli Lazer Modülü',
                subtitle: 'ASL20',
                specs: ['100 kHz\'e kadar örnekleme hızı', 'Etkin ölçüm menzili: 0,1–20 m', 'Ultra hafif tasarım: 24 g'],
            },
            en: {
                title: '100 kHz Short-Range Laser Module',
                subtitle: 'ASL20',
                specs: ['Up to 100 kHz sampling rate', 'Effective range: 0.1–20 m', 'Ultra-lightweight design: 24 g'],
            },
        },
        datasheet: { file: '/products/asl20/datasheet.pdf', downloadName: { tr: 'ArgosEO-ASL20-Lazer-Modulu-Datasheet.pdf', en: 'ArgosEO-ASL20-Laser-Module-Datasheet.pdf' } },
    },
    {
        slug: 'asl100',
        code: 'ASL100',
        seo: {
            name: 'ASL100 100 kHz Kısa Menzilli Lazer Modülü',
            description: 'ARGOS ASL100 100 kHz Kısa Menzilli Lazer Modülü. 100 kHz\'e kadar örnekleme hızı, FPGA tabanlı, düşük gecikmeli veri işleme. Etkin ölçüm menzili: 0,1–100 m. Ultra hafif tasarım: 24 g.',
            image: '/products/asl100/photo.webp',
        },
        card: {
            tr: {
                title: '100 kHz Kısa Menzilli Lazer Modülü',
                subtitle: 'ASL100',
                description: 'FPGA tabanlı, düşük gecikmeli lazer mesafe ölçüm modülü.',
                specs: ['100 kHz\'e kadar örnekleme hızı', 'Etkin ölçüm menzili: 0,1–100 m', 'Ultra hafif tasarım: 24 g'],
            },
            en: {
                title: '100 kHz Short-Range Laser Module',
                subtitle: 'ASL100',
                description: 'FPGA-based, low-latency laser range measurement module.',
                specs: ['Up to 100 kHz sampling rate', 'Effective range: 0.1–100 m', 'Ultra-lightweight design: 24 g'],
            },
        },
        datasheet: { file: '/products/asl100/datasheet.pdf', downloadName: { tr: 'ArgosEO-ASL100-Lazer-Modulu-Datasheet.pdf', en: 'ArgosEO-ASL100-Laser-Module-Datasheet.pdf' } },
    },
    {
        // LidarGO (formerly ASL-40); /urunler/asl40 redirects to /urunler/lidargo. Details: src/content/product-details/lidargo.ts.
        slug: 'lidargo',
        code: 'LidarGO',
        seo: {
            name: 'LidarGO Lazer Mesafe Ölçer',
            description: 'ARGOS LidarGO yüksek hızlı kısa menzilli lazer modülü. 1 kHz örnekleme, STM32 tabanlı işleme, -40°C ile +71°C arası çalışma sıcaklığı. İHA ve robotik sistemler için ideal.',
            image: '/products/lidargo/photo.webp',
        },
        card: {
            tr: {
                title: 'Lazer Mesafe Ölçer',
                subtitle: 'LidarGO',
                description: '40 metre menzil ve ±1cm hassasiyetle yüksek doğruluklu lazer mesafe ölçer.',
                specs: ['40m Menzil', '±1cm Hassasiyet', 'MIL-STD-810G'],
            },
            en: {
                title: 'Laser Range Finder',
                subtitle: 'LidarGO',
                description: 'High-precision laser range finder with 40-meter range and ±1cm accuracy.',
                specs: ['40m Range', '±1cm Accuracy', 'MIL-STD-810G'],
            },
        },
        datasheet: { file: '/products/asl40-datasheet.png', downloadName: { tr: 'ArgosEO-LidarGO-Lazer-Mesafe-Olcer-Datasheet.png', en: 'ArgosEO-LidarGO-Laser-Range-Finder-Datasheet.png' } },
    },
    {
        slug: 'csal',
        code: 'C-SAL',
        seo: {
            name: 'C-SAL Lazer Nokta Takipçisi',
            description: 'ARGOS C-SAL kompakt lazer nokta takip sensörü. NATO STANAG 3733 uyumlu, 50° FoV, 3 KM menzil. Güdümlü mühimmat ve İHA platformları için.',
            image: '/products/csal/photo.webp',
        },
        card: {
            tr: {
                title: 'Lazer Spot Tracker',
                subtitle: 'CSAL',
                description: 'İHA sistemleri için hassas hedefleme özellikli lazer spot takip modülü.',
                specs: ['Çok Bantlı', 'Düşük Gecikme', 'Kompakt Tasarım'],
            },
            en: {
                title: 'Laser Spot Tracker',
                subtitle: 'CSAL',
                description: 'Laser spot tracking module for UAV systems with precision targeting.',
                specs: ['Multi-Band', 'Low Latency', 'Compact Design'],
            },
        },
        datasheet: { file: '/products/csal/datasheet.pdf', downloadName: { tr: 'ArgosEO-C-SAL-Lazer-Nokta-Takipcisi-Datasheet.pdf', en: 'ArgosEO-C-SAL-Laser-Spot-Tracker-Datasheet.pdf' } },
    },
    {
        slug: 's-battery',
        code: 'S-BATTERY',
        seo: {
            name: 'S-Battery Hibrit Güç Modülü',
            description: 'ARGOS S-Battery hibrit güç modülü. -40°C ile +71°C arası çalışma, 1,000,000+ döngü ömrü, 60 saniye şarj. Savunma ve endüstriyel uygulamalar için ideal.',
            image: '/products/s-battery/photo.webp',
        },
        card: {
            tr: {
                title: 'Hibrit Batarya Paketi',
                subtitle: 'S-BATTERY',
                description: 'Uzun ömürlü ve yüksek güvenilirlikli askeri sınıf hibrit batarya sistemi.',
                specs: ['Isı Yönetimi', 'Akıllı BMS', '1.000.000+ Döngü'],
            },
            en: {
                title: 'Hybrid Battery Pack',
                subtitle: 'S-BATTERY',
                description: 'Military-grade hybrid battery system with long life and high reliability.',
                specs: ['Thermal Management', 'Smart BMS', '1.000.000+ Cycles'],
            },
        },
        datasheet: { file: '/products/s-battery/datasheet.pdf', downloadName: { tr: 'ArgosEO-S-BATTERY-Hibrit-Guc-Modulu-Datasheet.pdf', en: 'ArgosEO-S-BATTERY-Hybrid-Power-Module-Datasheet.pdf' } },
    },
    {
        slug: 'jetson-pab-carrier',
        code: 'Jetson PAB Carrier',
        seo: {
            name: 'Jetson PAB Carrier – NVIDIA Jetson Orin Nano/NX Pixhawk Taşıyıcı Kartı',
            description: 'Pixhawk uçuş kontrolcüsü ile NVIDIA Jetson Orin Nano veya Orin NX işlem modülünün entegrasyonu sağlanır.',
            image: '/products/jetson-pab-carrier/photo.webp',
        },
        card: {
            tr: {
                title: 'NVIDIA Jetson Orin Nano/NX Pixhawk Taşıyıcı Kartı',
                subtitle: 'Jetson PAB Carrier',
                description: 'Pixhawk uçuş kontrolcüsü ile NVIDIA Jetson Orin Nano veya Orin NX işlem modülünün entegrasyonu sağlanır.',
                specs: [
                    '12 V DC nominal giriş ve kart üzeri 5 V gerilim dönüşümü',
                    'Her biri iki veri hattına (lane) sahip dört MIPI CSI-2 konnektörü',
                    'Altı portlu KSZ9896 Ethernet switch üzerinden iki harici Gigabit Ethernet portu',
                ],
            },
            en: {
                title: 'NVIDIA Jetson Orin Nano/NX Pixhawk Carrier Board',
                subtitle: 'Jetson PAB Carrier',
                description: 'Integration of a Pixhawk flight controller with an NVIDIA Jetson Orin Nano or Orin NX compute module is provided.',
                specs: [
                    '12 V DC nominal input with onboard 5 V conversion',
                    'Four MIPI CSI-2 connectors with two data lanes each',
                    'Two external Gigabit Ethernet ports on a six-port KSZ9896 switch',
                ],
            },
        },
        datasheet: { file: '/products/jetson-pab-carrier/datasheet.pdf', downloadName: { tr: 'ArgosEO-Jetson-PAB-Carrier-Tasiyici-Kart-Datasheet.pdf', en: 'ArgosEO-Jetson-PAB-Carrier-Board-Datasheet.pdf' } },
    },
    {
        slug: 'power-module',
        code: '28 V DC Power Module',
        menuLabel: { tr: '28 V DC Güç Modülü', en: '28 V DC Power Module' },
        seo: {
            name: '28 V DC Güç Modülü',
            description: '28 V DC Güç Modülü. 28 V DC platform besleme hattından şarj edilirken telemetri ekipmanlarına, test kayıt cihazlarına ve veri toplama sistemlerine regüle edilmiş DC güç sağlanır.',
            image: '/products/power-module/photo.webp',
        },
        card: {
            tr: {
                title: 'Kompakt Enerji Depolama Modülü',
                subtitle: '28 V DC Güç Modülü',
                description: '28 V DC platform besleme hattından şarj edilirken telemetri ekipmanlarına, test kayıt cihazlarına ve veri toplama sistemlerine regüle edilmiş DC güç sağlanır.',
                specs: [
                    'Entegre şarj devresi ve regüle edilmiş DC çıkış',
                    'Bataryanın otomatik devreye alınması',
                    'RS-485 üzerinden durum izleme',
                ],
            },
            en: {
                title: 'Compact Energy Storage Module',
                subtitle: '28 V DC Power Module',
                description: 'Regulated DC power is supplied to telemetry equipment, test recorders, and data acquisition systems while the unit is charged from a 28 V DC platform bus.',
                specs: [
                    'Integrated charger and regulated DC output',
                    'Automatic transfer to battery power',
                    'RS-485 status monitoring',
                ],
            },
        },
        datasheet: { file: '/products/power-module/datasheet.pdf', downloadName: { tr: 'ArgosEO-28V-DC-Guc-Modulu-Datasheet.pdf', en: 'ArgosEO-28V-DC-Power-Module-Datasheet.pdf' } },
    },
];

// Order on the site (cards, menu, footer, sitemap): laser, range finders, battery / power, Jetson last (owner's choice).
// A product not listed here goes to the end.
const DISPLAY_ORDER = ['csal', 'asl100', 'lidargo', 's-battery', 'power-module', 'jetson-pab-carrier', 'asl20'];
const rank = (p: Product) => { const i = DISPLAY_ORDER.indexOf(p.slug); return i === -1 ? DISPLAY_ORDER.length : i; };

// Products on the site; passive (hidden) ones are left out.
export const products: Product[] = productList.filter((p) => !p.hidden).sort((a, b) => rank(a) - rank(b));

export const productPath = (product: Product) => `/urunler/${product.slug}`;

export const productMenuLabel = (product: Product, language: 'tr' | 'en') => product.menuLabel?.[language] ?? product.code;

export function getProduct(slug: string): Product
{
    const product = products.find((p) => p.slug === slug);
    if (!product) throw new Error(`Unknown product slug: ${slug}`);
    return product;
}
