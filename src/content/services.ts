// Service areas shown on the homepage ("Hizmetlerimiz"). Also used for the company's
// "knowsAbout" structured data, so search engines associate the company with these capabilities.
// Keep engineering terms as used in the field (e.g. Laser Spot Tracking, Rangefinder, Seeker).

export type ServiceArea = {
    id: 'hardware' | 'electrooptic' | 'test';
    title: string;
    items: string[];
};

export const serviceAreas: { tr: ServiceArea[]; en: ServiceArea[] } = {
    tr: [
        {
            id: 'hardware',
            title: 'Donanım Tasarımı ve Gömülü Sistemler',
            items: [
                'Analog ve Dijital Devre Tasarımı',
                'FPGA Tabanlı Gerçek Zamanlı İşleme',
                'Güç Dağıtımı ve Motor Sürücü Kartları',
                'Veri Toplama ve Sensör Arayüz Kartları',
                'Gömülü Yazılım ve RTOS Entegrasyonu',
                'Safe and Arm Cihazları'
            ],
        },
        {
            id: 'electrooptic',
            title: 'Elektro-Optik Sistem Tasarımı',
            items: [
                'Hedef Tespit ve Takip Sistemleri',
                'Laser Spot Tracking',
                'Rangefinder ve Ölçüm Üniteleri',
                'LIDAR Sistemleri',
                "Lazer Designator'lar"
            ],
        },
        {
            id: 'test',
            title: 'Test & Kalibrasyon Sistemleri',
            items: [
                'Test ve Programlama Cihazları',
                'Elektro-Optik Kalibrasyon Tezgâhları',
                'Seeker ve Güdüm Ünitesi Test Sistemleri',
                'Elektronik Kart Test Ekipmanları',
                'Yer Kontrol Arayüzleri ve Destek Yazılımları'
            ],
        }
    ],
    en: [
        {
            id: 'hardware',
            title: 'Hardware Design & Embedded Systems',
            items: [
                'Analog and Digital Circuit Design',
                'FPGA-Based Real-Time Processing',
                'Power Distribution & Motor Driver Boards',
                'Data Acquisition & Sensor Interface Boards',
                'Embedded Software & RTOS Integration',
                'Safe and Arm Devices for Motor Ignition'
            ],
        },
        {
            id: 'electrooptic',
            title: 'Electro-Optical System Design',
            items: [
                'Target Detection and Tracking Systems',
                'Laser Spot Tracking',
                'Rangefinders and Measurement Units',
                'LIDAR Systems',
                'Laser Designators'
            ],
        },
        {
            id: 'test',
            title: 'Test & Calibration Systems',
            items: [
                'Test and Programming Devices',
                'Electro-Optical Calibration Benches',
                'Seeker and Guidance Unit Test Systems',
                'Electronic Board Test Equipment',
                'Ground Control Interfaces and Support Software'
            ],
        }
    ]
};
