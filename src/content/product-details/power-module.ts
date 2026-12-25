import type { ProductDetail } from './types';

// Source: product_src/ARGOS_Power_Module_Extract_Enhanced/ARGOS_Power_Module_Final_Draft_EN_TR.docx
// Pending/target values are published as written in the draft, per owner's decision.
export const powerModule: ProductDetail = {
    gallery: [
        { src: '/products/power-module/photo.webp', alt: { tr: '28 V DC Güç Modülü', en: '28 V DC Power Module' } },
    ],
    drawing: { src: '/products/power-module/block-diagram.webp', alt: { tr: '28 V DC Güç Modülü blok diyagramı', en: '28 V DC Power Module block diagram' } },
    featureIcons: ['batteryCharging', 'refresh', 'activity'],
    tr: {
        badge: 'Kompakt Enerji Depolama Modülü',
        title: '28 V DC Güç Modülü',
        tagline: 'Zorlu çevre koşullarında çalışan ölçüm sistemleri için şarj edilebilir güç kaynağı',
        overviewTitle: 'Ürün Açıklaması',
        overview: [
            '28 V DC platform besleme hattından şarj edilirken telemetri ekipmanlarına, test kayıt cihazlarına ve veri toplama sistemlerine regüle edilmiş DC güç sağlanır.',
            'Harici güç beslemesinin kesilmesi durumunda dahili batarya otomatik olarak devreye girer.',
        ],
        features: {
            title: 'Öne Çıkan Özellikler',
            items: [
                { title: 'Entegre şarj devresi', text: 'Entegre şarj devresi ve regüle edilmiş DC çıkış' },
                { title: 'Bataryanın otomatik devreye alınması' },
                { title: 'RS-485', text: 'RS-485 üzerinden durum izleme' },
            ],
        },
        applications: [
            {
                title: 'Uygulama Alanları',
                items: ['Telemetri Ekipmanları', 'Yedek Güç Beslemesi', 'Kesintisiz Güç Geçişi', 'Saha Test Ekipmanları'],
            },
        ],
        tables: [
            {
                title: 'Ürün Özellikleri',
                rows: [
                    ['Nominal batarya enerjisi', '40 Wh'],
                    ['Batarya paketi', '4S1P Li-ion (nominal 14,4 V, 2,8 Ah)'],
                    ['Giriş gerilimi', '28 V DC (nominal)'],
                    ['Çıkış', '28 V sistemler için regüle edilmiş DC çıkış'],
                    ['Şarj', 'Entegre CC/CV şarj devresi'],
                    ['Durum izleme', 'Half-duplex RS-485'],
                    ['Gövde', 'Düz tabanlı, kavisli metal muhafaza'],
                    ['Nominal yük altında çalışma süresi', 'Deşarj testi bekleniyor'],
                    ['Ağırlık', 'Konfigüre edilebilir'],
                    ['Bakım aralığı / servis ömrü', '5.000 şarj/deşarj çevrimi'],
                    ['Doğrudan değişim / garanti', '—'],
                ],
            },
            {
                title: 'Teknik Özellikler',
                rows: [
                    ['Giriş gerilimi aralığı', '18–36 V DC'],
                    ['Şarj akımı', '3 A (nominal)'],
                    ['Hedef çıkış akımı', '5 A sürekli / 15 A peak (5 s)'],
                    ['Hedef çalışma sıcaklığı', '−30 °C ile +70 °C'],
                    ['Hedef depolama sıcaklığı', '−40 °C ile +71 °C'],
                    ['Batarya izleme', 'Batarya paketi gerilimi, akımı ve sıcaklığı'],
                    ['Boyutlar (U × G × Y)', '> Ø70 mm'],
                    ['Karşı konnektör / koruma', 'Konfigüre edilebilir'],
                ],
            },
        ],
    },
    en: {
        badge: 'Compact Energy Storage Module',
        title: '28 V DC Power Module',
        tagline: 'Rechargeable power for harsh-environment instrumentation',
        overviewTitle: 'Overview',
        overview: [
            'Regulated DC power is supplied to telemetry equipment, test recorders, and data acquisition systems while the unit is charged from a 28 V DC platform bus.',
            'If the external power supply is interrupted, the internal battery automatically takes over.',
        ],
        features: {
            title: 'Key Features',
            items: [
                { title: 'Integrated charger', text: 'Integrated charger and regulated DC output' },
                { title: 'Automatic transfer to battery power' },
                { title: 'RS-485', text: 'RS-485 status monitoring' },
            ],
        },
        applications: [
            {
                title: 'Applications',
                items: ['Telemetry Equipment', 'Backup Power', 'Uninterrupted Power Transfer', 'Field Test Equipment'],
            },
        ],
        tables: [
            {
                title: 'Product Features',
                rows: [
                    ['Nominal battery energy', '40 Wh'],
                    ['Battery pack', '4S1P lithium-ion (14.4 V, 2.8 Ah nominal)'],
                    ['Input voltage', '28 V DC (nominal)'],
                    ['Output', 'Regulated DC for 28 V systems'],
                    ['Charging', 'Integrated CC/CV charger'],
                    ['Status monitoring', 'Half-duplex RS-485'],
                    ['Housing', 'Curved metal enclosure with flat base'],
                    ['Runtime at rated load', 'Pending discharge test'],
                    ['Weight', 'Configurable'],
                    ['Maintenance interval / service life', '5,000 charge/discharge cycles'],
                    ['Direct replacement / warranty', '—'],
                ],
            },
            {
                title: 'Technical Specifications',
                rows: [
                    ['Input voltage range', '18–36 V DC'],
                    ['Charge current', '3 A (nominal)'],
                    ['Target output current', '5 A continuous / 15 A peak for 5 s'],
                    ['Target operating temperature', '−30 °C to +70 °C'],
                    ['Target storage temperature', '−40 °C to +71 °C'],
                    ['Battery monitoring', 'Pack voltage, current, and temperature'],
                    ['Dimensions (L × W × H)', '> Ø70 mm'],
                    ['Mating connector / protection', 'Configurable'],
                ],
            },
        ],
    },
};
