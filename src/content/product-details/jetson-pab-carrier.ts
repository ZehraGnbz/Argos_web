import type { ProductDetail } from './types';

// Source: product_src/ARGOS_Jetson_PAB_Carrier_Extract/Jetson_PAB_Carrier_Draft_EN_TR.docx
// Published as written in the draft, including empty ("—") rows, per owner's decision.
export const jetsonPabCarrier: ProductDetail = {
    gallery: [
        { src: '/products/jetson-pab-carrier/photo.webp', alt: { tr: 'Jetson PAB Carrier, Jetson modülü ve fan ile', en: 'Jetson PAB Carrier with Jetson module and fan' } },
        { src: '/products/jetson-pab-carrier/board-angle.webp', alt: { tr: 'Jetson PAB Carrier kartı', en: 'Jetson PAB Carrier board' } },
        { src: '/products/jetson-pab-carrier/board-top.webp', alt: { tr: 'Jetson PAB Carrier kartı üstten görünüm', en: 'Jetson PAB Carrier board, top view' } },
    ],
    drawing: { src: '/products/jetson-pab-carrier/block-diagram.webp', alt: { tr: 'Jetson PAB Carrier blok diyagramı', en: 'Jetson PAB Carrier block diagram' } },
    featureIcons: ['hardDrive', 'cpu', 'zap', 'fan'],
    tr: {
        badge: 'Pixhawk Entegrasyonlu NVIDIA Jetson Taşıyıcı Kartı',
        title: 'Jetson PAB Carrier',
        tagline: 'NVIDIA Jetson Orin Nano/NX Pixhawk Taşıyıcı Kartı',
        overviewTitle: 'Ürün Açıklaması',
        overview: [
            'Pixhawk uçuş kontrolcüsü ile NVIDIA Jetson Orin Nano veya Orin NX işlem modülünün entegrasyonu sağlanır.',
            'İki modül, birbirlerine ayrılmış bir UART haberleşme arayüzü üzerinden bağlanır. Her iki modül de kart üzerindeki Ethernet switch’e bağlıdır.',
        ],
        features: {
            title: 'Öne Çıkan Özellikler',
            items: [
                { title: 'M.2 NVMe depolama desteği', text: 'M.2 NVMe depolama desteği ve SIM destekli 5G modem için ayrı M.2 slotu' },
                { title: 'STM32G031 mikrodenetleyici', text: 'Deterministik kontrol döngülerini destekleyen FreeRTOS tabanlı STM32G031 mikrodenetleyici' },
                { title: '12 V DC nominal giriş', text: '12 V DC nominal giriş ve kart üzeri 5 V gerilim dönüşümü' },
                { title: '5 V fan konnektörü', text: 'PWM hız kontrolü ve takometre geri beslemesine sahip 5 V fan konnektörü' },
            ],
        },
        applications: [
            {
                title: 'Uygulama Alanları',
                items: ['İHA Sistemleri', 'Otonom Araçlar', 'Robotik Sistemler', 'Görüntü İşleme'],
            },
        ],
        tables: [
            {
                title: 'I/O ve Ağ Arayüzleri',
                rows: [
                    ['', 'Altı portlu KSZ9896 Ethernet switch üzerinden iki harici Gigabit Ethernet portu'],
                    ['', 'Jetson için dahili GbE bağlantısı ve Pixhawk için RMII bağlantısı'],
                    ['', 'HDMI 1.4 Type A, USB 2.0 ve USB SuperSpeed'],
                    ['', 'Pixhawk CAN, SBUS, telemetri ve dört FMU çıkışı'],
                ],
            },
            {
                title: 'Soğutma Arayüzü',
                columns: ['J24 pin', 'Sinyal', 'Fonksiyon'],
                rows: [
                    ['1', 'GND', 'Fan toprak bağlantısı'],
                    ['2', '+5 V', 'Fan beslemesi'],
                    ['3', 'FAN_DET', 'Takometre sinyal girişi'],
                    ['4', 'FAN_PWM', 'Hız kontrol sinyali çıkışı'],
                ],
                note: 'J24, 4 pinli JST GH fan konnektörüdür (BM04B-GHS-TBT).',
            },
            {
                title: 'Kamera Desteği',
                rows: [
                    ['', 'Her biri iki veri hattına (lane) sahip dört MIPI CSI-2 konnektörü'],
                    ['', 'Her konnektörde I²C, MCLK, PWDN sinyalleri ve 3,3 V besleme'],
                ],
            },
            {
                title: 'Teknik Özellikler',
                rows: [
                    ['Modül form faktörü', 'NVIDIA Jetson Orin Nano / Orin NX'],
                    ['Pixhawk Autopilot Bus (PAB)', 'X1 (100 pin) ve J14 (50 pin)'],
                    ['MIPI CSI-2 kamera arayüzleri', '4 × 2 lane (CAM0–CAM3; J35, J34, J36 ve J33)'],
                    ['HDMI çıkışı', 'HDMI 1.4 Type D (J28)'],
                    ['Jetson USB arayüzleri', 'USB 2.0 (J21), USB 2.0 ve SuperSpeed (J15)'],
                    ['M.2 Key M depolama', '2230 NVMe SSD, PCIe ×4 (J16)'],
                    ['M.2 Key B hücresel modem', 'USB 2.0 ve SuperSpeed (J10), SIM konnektörü (J8)'],
                    ['Ethernet switch', 'KSZ9896, J26 (port 2) ve J18 (port 3) üzerinden harici GbE bağlantıları'],
                    ['Jetson UART arayüzleri', 'UART0 (J22), UART2 (J23), Pixhawk bağlantısı için UART1'],
                    ['Pixhawk seri haberleşme ve RC arayüzleri', 'UART1 (J11), UART7 RX ve SBUS RX (J4), UART8 (J9)'],
                    ['Telemetri ve debug', 'TELEM2 (J5), Pixhawk debug ve SWD (J6)'],
                    ['Pixhawk CAN ve FMU', 'CAN3 (J7), FMU1 kanal 1–4 (J12)'],
                    ['Pixhawk I²C ve güvenlik arayüzleri', 'I²C1 ve güvenlik anahtarı/LED (J11), I²C2 (J9)'],
                    ['Pixhawk USB', 'USB 2.0 veri arayüzü (J3)'],
                    ['Güç girişi', '12 V DC nominal; J17 pin 6–10: VIN, pin 1–5: GND'],
                    ['Kart boyutları (U × G)', '120 × 70 mm'],
                    ['Çıplak kart ağırlığı', '42,3 g'],
                    ['JetPack ve güç modları', '—'],
                    ['Sipariş kodu / SKU', '—'],
                ],
            },
        ],
        wideTables: [
            {
                title: 'GPIO Sinyal Konfigürasyonu',
                columns: ['SoM pin', 'Sinyal', 'Bağlantı', 'Fonksiyon', 'Lojik 0', 'Lojik 1'],
                rows: [
                    ['104', 'CAM_MUX_SEL1', 'IC1 S1', 'Kamera I²C seçimi', 'CAM0 veya CAM1', 'CAM2 veya CAM3'],
                    ['106', 'CAM_MUX_SEL0', 'IC1 S0', 'Kamera I²C seçimi', 'CAM0 veya CAM2', 'CAM1 veya CAM3'],
                    ['114', 'CAM0_PWDN', 'J35 pin 17', 'CAM0 power-down', 'Sensöre bağlı', 'Sensöre bağlı'],
                    ['120', 'CAM1_PWDN', 'J34 pin 17', 'CAM1 power-down', 'Sensöre bağlı', 'Sensöre bağlı'],
                    ['206', 'CAM2_PWDN', 'J36 pin 17', 'CAM2 power-down', 'Sensöre bağlı', 'Sensöre bağlı'],
                    ['212', 'CAM3_PWDN', 'J33 pin 17', 'CAM3 power-down', 'Sensöre bağlı', 'Sensöre bağlı'],
                    ['124', 'PAB_PWROFF', 'U30 ON', 'Pixhawk 5 V beslemesi', 'Aktif', 'Pasif'],
                    ['126', 'GPIO3', 'U17 PB4', 'Supervisor GPIO2', 'Firmware tanımlı', 'Firmware tanımlı'],
                    ['128', 'GPIO5', 'U17 PB3', 'Supervisor GPIO1', 'Firmware tanımlı', 'Firmware tanımlı'],
                    ['208', 'FAN_DET', 'J24 pin 3', 'Fan takometresi', 'Pulse girişi', 'Pulse girişi'],
                    ['230', 'FAN_PWM', 'J24 pin 4', 'Fan hız kontrolü', 'PWM çıkışı', 'PWM çıkışı'],
                    ['211', '5G_RSTn', 'J10 pin 67', 'Modem reset', 'Hat serbest', 'Lojik 0’a çekili'],
                    ['218', '5G_POWER_OFFn', 'J10 pin 6', 'Modem güç kapatma', 'Pin 6 lojik 0', 'Pin 6 lojik 1'],
                ],
                info: {
                    title: 'GPIO Konfigürasyon Notları',
                    paragraphs: [
                        'Pin numaraları ve lojik seviyeler, Jetson modül konnektörünü (J2) referans alır. Q1, J2 pin 211 ile modemin J10 pin 67 bağlantısı arasındaki reset sinyalini tersler.',
                        'Multiplexer, kamera kontrolü için ilgili I²C hattını seçer. Her kamera bağımsız bir CSI-2 veri yoluna sahiptir. PWDN sinyal polaritesi kullanılan sensöre bağlıdır. SN74CB3Q3253 fonksiyon tablosuna bakınız.',
                        'PAB_PWROFF sinyali, kart üzerindeki PHWK_5VDC besleme hattını kontrol eder. Ayrı bir PAB beslemesi üzerinden uçuş kontrolcüsü beslenmeye devam edebilir.',
                    ],
                },
            },
        ],
    },
    en: {
        badge: 'Carrier Board for NVIDIA Jetson with Pixhawk',
        title: 'Jetson PAB Carrier',
        tagline: 'NVIDIA Jetson Orin Nano/NX Pixhawk Carrier Board',
        overviewTitle: 'Overview',
        overview: [
            'Integration of a Pixhawk flight controller with an NVIDIA Jetson Orin Nano or Orin NX compute module is provided.',
            'A dedicated UART interface connects the two modules. Both modules are also connected to the onboard Ethernet switch.',
        ],
        features: {
            title: 'Key Features',
            items: [
                { title: 'M.2 NVMe storage', text: 'M.2 NVMe storage and a dedicated M.2 slot for a 5G modem with SIM support' },
                { title: 'STM32G031', text: 'STM32G031 running FreeRTOS to support deterministic control loops' },
                { title: '12 V DC nominal input', text: '12 V DC nominal input with onboard 5 V conversion' },
                { title: '5 V fan header', text: '5 V fan header with PWM speed control and tachometer feedback' },
            ],
        },
        applications: [
            {
                title: 'Applications',
                items: ['UAV Systems', 'Autonomous Vehicles', 'Robotic Systems', 'Image Processing'],
            },
        ],
        tables: [
            {
                title: 'I/O and Networking',
                rows: [
                    ['', 'Two external Gigabit Ethernet ports on a six-port KSZ9896 switch'],
                    ['', 'Internal GbE link to Jetson and RMII link to Pixhawk'],
                    ['', 'HDMI 1.4 Type D, USB 2.0, and USB SuperSpeed'],
                    ['', 'Pixhawk CAN, SBUS, telemetry, and four FMU outputs'],
                ],
            },
            {
                title: 'Cooling Interface',
                columns: ['J24 pin', 'Signal', 'Function'],
                rows: [
                    ['1', 'GND', 'Fan return'],
                    ['2', '+5 V', 'Fan supply'],
                    ['3', 'FAN_DET', 'Tachometer input'],
                    ['4', 'FAN_PWM', 'Speed control output'],
                ],
                note: 'J24 is a four-pin JST GH fan connector (BM04B-GHS-TBT).',
            },
            {
                title: 'Camera Support',
                rows: [
                    ['', 'Four MIPI CSI-2 connectors with two data lanes each'],
                    ['', 'Each connector provides I²C, MCLK, PWDN, and a 3.3 V supply'],
                ],
            },
            {
                title: 'Technical Specifications',
                rows: [
                    ['Module form factor', 'NVIDIA Jetson Orin Nano / Orin NX'],
                    ['Pixhawk Autopilot Bus (PAB)', 'X1 (100 pins) and J14 (50 pins)'],
                    ['MIPI CSI-2 cameras', '4 × 2 lanes (CAM0–CAM3 on J35, J34, J36, and J33)'],
                    ['HDMI output', 'HDMI 1.4 Type D (J28)'],
                    ['Jetson USB', 'USB 2.0 (J21), USB 2.0 and SuperSpeed (J15)'],
                    ['M.2 Key M storage', '2230 NVMe SSD, PCIe ×4 (J16)'],
                    ['M.2 Key B cellular modem', 'USB 2.0 and SuperSpeed (J10), SIM connector (J8)'],
                    ['Ethernet switch', 'KSZ9896, external GbE on J26 (port 2) and J18 (port 3)'],
                    ['Jetson UARTs', 'UART0 (J22), UART2 (J23), UART1 to Pixhawk'],
                    ['Pixhawk serial and RC interfaces', 'UART1 (J11), UART7 RX and SBUS RX (J4), UART8 (J9)'],
                    ['Telemetry and debug', 'TELEM2 (J5), Pixhawk debug and SWD (J6)'],
                    ['Pixhawk CAN and FMU', 'CAN3 (J7), FMU1 channels 1–4 (J12)'],
                    ['Pixhawk I²C and safety', 'I²C1 and safety switch/LED (J11), I²C2 (J9)'],
                    ['Pixhawk USB', 'USB 2.0 data (J3)'],
                    ['Power input', '12 V DC nominal; J17 pins 6–10: VIN, pins 1–5: GND'],
                    ['Board dimensions (L × W)', '120 × 70 mm'],
                    ['Bare board mass', '42.3 g'],
                    ['JetPack and power modes', '—'],
                    ['Ordering code / SKU', '—'],
                ],
            },
        ],
        wideTables: [
            {
                title: 'GPIO Signal Configuration',
                columns: ['SoM pin', 'Signal', 'Endpoint', 'Function', 'State 0', 'State 1'],
                rows: [
                    ['104', 'CAM_MUX_SEL1', 'IC1 S1', 'Camera I²C select', 'CAM0 or CAM1', 'CAM2 or CAM3'],
                    ['106', 'CAM_MUX_SEL0', 'IC1 S0', 'Camera I²C select', 'CAM0 or CAM2', 'CAM1 or CAM3'],
                    ['114', 'CAM0_PWDN', 'J35 pin 17', 'CAM0 power-down', 'Sensor-dependent', 'Sensor-dependent'],
                    ['120', 'CAM1_PWDN', 'J34 pin 17', 'CAM1 power-down', 'Sensor-dependent', 'Sensor-dependent'],
                    ['206', 'CAM2_PWDN', 'J36 pin 17', 'CAM2 power-down', 'Sensor-dependent', 'Sensor-dependent'],
                    ['212', 'CAM3_PWDN', 'J33 pin 17', 'CAM3 power-down', 'Sensor-dependent', 'Sensor-dependent'],
                    ['124', 'PAB_PWROFF', 'U30 ON', 'Pixhawk 5 V feed', 'Enabled', 'Disabled'],
                    ['126', 'GPIO3', 'U17 PB4', 'Supervisor GPIO2', 'Firmware-defined', 'Firmware-defined'],
                    ['128', 'GPIO5', 'U17 PB3', 'Supervisor GPIO1', 'Firmware-defined', 'Firmware-defined'],
                    ['208', 'FAN_DET', 'J24 pin 3', 'Fan tachometer', 'Pulse input', 'Pulse input'],
                    ['230', 'FAN_PWM', 'J24 pin 4', 'Fan speed control', 'PWM output', 'PWM output'],
                    ['211', '5G_RSTn', 'J10 pin 67', 'Modem reset', 'Line released', 'Pulled low'],
                    ['218', '5G_POWER_OFFn', 'J10 pin 6', 'Modem power-off', 'Pin 6 low', 'Pin 6 high'],
                ],
                info: {
                    title: 'GPIO Configuration Notes',
                    paragraphs: [
                        'Pin numbers and logic states refer to the Jetson module connector (J2). Q1 inverts the reset signal between J2 pin 211 and the modem at J10 pin 67.',
                        'The multiplexer selects an I²C branch for camera control. Each camera has its own CSI-2 data path. PWDN polarity depends on the sensor. See the SN74CB3Q3253 function table.',
                        'PAB_PWROFF controls the onboard PHWK_5VDC feed. A separate PAB supply can still power the flight controller.',
                    ],
                },
            },
        ],
    },
};
