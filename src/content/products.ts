// Single source of truth for products.
// Adding a product here puts it in the sitemap, the navbar product menu, the footer,
// the homepage product cards, the admin panel product filter, and gives its page
// metadata (title, description, canonical) and structured data via productMetadata().
// The product detail page itself (src/app/urunler/<slug>/) is still written per product.

type CardText = {
    title: string;
    subtitle: string;
    description: string;
    specs: string[];
};

export type Product = {
    /** URL segment (/urunler/<slug>) and the key stored with datasheet download leads. */
    slug: string;
    /** Short code shown in the navbar menu, admin panel and datasheet download records. */
    code: string;
    /** Search engine data (Turkish): page title, meta description, share text, keywords, image. */
    seo: {
        name: string;
        description: string;
        ogDescription: string;
        keywords: string[];
        image: string;
    };
    /** Homepage product card. The footer link text uses card.en.title. */
    card: { tr: CardText; en: CardText };
    datasheet: { file: string; downloadName: string };
    /**
     * Key values from the product page's Turkish spec table, copied verbatim, for structured data.
     * Keep in sync with the table in the product page when a value changes.
     */
    keySpecs: { label: string; value: string }[];
};

export const products: Product[] = [
    {
        slug: 'asl40',
        code: 'ASL-40',
        seo: {
            name: 'ASL-40 Lazer Mesafe Ölçer',
            description: 'ARGOS ASL-40 yüksek hızlı kısa menzilli lazer modülü. 100 kHz örnekleme, FPGA tabanlı işleme, -40°C ile +71°C arası çalışma sıcaklığı. İHA ve robotik sistemler için ideal.',
            ogDescription: 'Yüksek hızlı kısa menzilli lazer mesafe ölçüm modülü. 100 kHz örnekleme, FPGA işleme.',
            keywords: ['lazer mesafe ölçer', 'ASL-40', 'laser range finder', 'İHA', 'robotik', 'FPGA', 'elektro-optik'],
            image: '/products/asl40-datasheet.png',
        },
        card: {
            tr: {
                title: 'Lazer Mesafe Ölçer',
                subtitle: 'ASL-40',
                description: '40 metre menzil ve ±1cm hassasiyetle yüksek doğruluklu lazer mesafe ölçer.',
                specs: ['40m Menzil', '±1cm Hassasiyet', 'MIL-STD-810G'],
            },
            en: {
                title: 'Laser Range Finder',
                subtitle: 'ASL-40',
                description: 'High-precision laser range finder with 40-meter range and ±1cm accuracy.',
                specs: ['40m Range', '±1cm Accuracy', 'MIL-STD-810G'],
            },
        },
        datasheet: { file: '/products/asl40-datasheet.png', downloadName: 'argos-asl40-datasheet.png' },
        keySpecs: [
            { label: 'Merkez Dalga Boyu', value: '905 nm' },
            { label: 'Görüş Alanı (FoV)', value: '< 0.5°' },
            { label: 'Etkin Menzil', value: '0.1–40 m' },
            { label: 'Göz Güvenliği', value: 'Class 1' },
            { label: 'İşleme Mimarisi', value: 'FPGA Tabanlı' },
            { label: 'Haberleşme Arayüzü', value: 'UART' },
            { label: 'Örnekleme Hızı', value: '100 kHz\'e kadar' },
            { label: 'Boyutlar', value: '38.0 × 33.6 × 22.2 mm' },
            { label: 'Ağırlık', value: '24 g' },
            { label: 'Çalışma Sıcaklığı', value: '-40°C ... +71°C' },
            { label: 'Güç Tüketimi', value: '≤ 0.45 W' },
            { label: 'Besleme Gerilimi', value: 'DC 4–32 V' },
        ],
    },
    {
        slug: 's-battery',
        code: 'S-BATTERY',
        seo: {
            name: 'S-Battery Hibrit Güç Modülü',
            description: 'ARGOS S-Battery hibrit güç modülü. -40°C ile +71°C arası çalışma, 1,000,000+ döngü ömrü, 60 saniye şarj. Savunma ve endüstriyel uygulamalar için ideal.',
            ogDescription: 'Yüksek güvenilirlikli hibrit güç modülü. Ekstrem sıcaklıklarda anlık yüksek güç.',
            keywords: ['hibrit batarya', 'S-Battery', 'güç modülü', 'savunma', 'ITAR-free', 'supercapacitor'],
            image: '/products/s-battery-datasheet.png',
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
        datasheet: { file: '/products/s-battery-datasheet.png', downloadName: 'argos-s-battery-datasheet.png' },
        keySpecs: [
            { label: 'Çalışma Sıcaklığı', value: '-40°C to +71°C' },
            { label: 'Döngü Ömrü', value: '1,000,000 döngü' },
            { label: 'Şarj Süresi', value: '~60 saniyede tam şarj' },
            { label: 'Kullanılabilir Enerji', value: '~10 Wh eşdeğeri' },
            { label: 'Koruma Özellikleri', value: 'OVP @ 42 V, UVLO @ 10 V, inrush current limit, hücre dengeleme' },
            { label: 'Batarya Teknolojisi', value: 'Hibrit güç modülü' },
            { label: 'İhracat Durumu', value: 'ITAR-free ve ihracat dostu' },
        ],
    },
    {
        slug: 'csal',
        code: 'C-SAL',
        seo: {
            name: 'C-SAL Lazer Nokta Takipçisi',
            description: 'ARGOS C-SAL kompakt lazer nokta takip sensörü. NATO STANAG 3733 uyumlu, 50° FoV, 3 KM menzil. Güdümlü mühimmat ve İHA platformları için.',
            ogDescription: 'NATO STANAG 3733 uyumlu kompakt lazer nokta takip sensörü.',
            keywords: ['lazer nokta takipçisi', 'C-SAL', 'laser spot tracker', 'NATO STANAG', 'güdümlü mühimmat', 'İHA'],
            image: '/products/csal-overview.png',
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
        datasheet: { file: '/products/csal-datasheet.png', downloadName: 'argos-csal-datasheet.png' },
        keySpecs: [
            { label: 'Spektral Yanıt', value: '905 & 1064 nm' },
            { label: 'Toplam Dairesel FoV', value: '50°' },
            { label: 'Açısal Doğruluk', value: '≤ 0.5° (centroid tabanlı)' },
            { label: 'Menzil', value: '3 km, 100 mJ NATO hedef' },
            { label: 'Desteklenen Kodlar', value: 'NATO STANAG 3733, özel PRF' },
            { label: 'Haberleşme Arayüzleri', value: 'RS-422, Ethernet' },
            { label: 'Giriş Gerilim Aralığı', value: '9–32 VDC (nominal 28 V)' },
            { label: 'Güç Tüketimi', value: '< 5 W' },
            { label: 'Çalışma Sıcaklığı', value: '-40°C to +71°C' },
            { label: 'Uzunluk', value: '102 mm' },
            { label: 'Çap', value: '60 mm' },
            { label: 'Ağırlık', value: '< 120 g (İHA optimize), < 200 g (sağlam)' },
            { label: 'Mimari', value: 'Low-SWaP' },
        ],
    },
];

export const productPath = (product: Product) => `/urunler/${product.slug}`;

export function getProduct(slug: string): Product
{
    const product = products.find((p) => p.slug === slug);
    if (!product) throw new Error(`Unknown product slug: ${slug}`);
    return product;
}
