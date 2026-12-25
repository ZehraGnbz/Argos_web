'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { createElement, useState } from 'react';
import {
    Activity, ArrowLeft, BatteryCharging, Bot, Camera, Car, ChevronRight, Coins, Cpu, Crosshair, Download, Eye, Fan,
    Feather, Gauge, Globe, HardDrive, Info, Mail, Navigation, Network, Plane, Plug, Radio, Recycle, RefreshCw, Ruler,
    Settings, Shield, ShieldCheck, Target, Thermometer, Truck, Wrench, Zap, type LucideIcon,
} from 'lucide-react';
import styles from './ProductDetail.module.css';
import { useLanguage } from '@/context/LanguageContext';
import type { Product } from '@/content/products';
import type { DetailTable, FeatureIcon, ProductDetail } from '@/content/product-details/types';

// Feature card icons (chosen per product in its content file).
const featureIcons: Record<FeatureIcon, LucideIcon> = {
    activity: Activity, cpu: Cpu, ruler: Ruler, thermometer: Thermometer, feather: Feather, shieldCheck: ShieldCheck,
    gauge: Gauge, radio: Radio, shield: Shield, plug: Plug, zap: Zap, settings: Settings, coins: Coins, globe: Globe,
    batteryCharging: BatteryCharging, refresh: RefreshCw, hardDrive: HardDrive, fan: Fan, recycle: Recycle,
};

// Icon for a spec table or application card, picked from words in its title (TR or EN), as on the original pages.
const keywordIcons: [RegExp, LucideIcon][] = [
    [/optik|optical|detection|algılama/i, Eye],
    [/yedek|backup/i, BatteryCharging],
    [/kesintisiz|uninterrupted/i, RefreshCw],
    [/görüntü|image processing/i, Cpu],
    [/terminal/i, Target],
    [/elektrik|electrical|güç|power|enerji|energy/i, Zap],
    [/çevresel|environmental|sıcaklık|temperature/i, Thermometer],
    [/mekanik|mechanical|boyut|dimension/i, Ruler],
    [/koruma|protection|güvenlik|safety|savunma|defen[cs]e/i, Shield],
    [/haberleşme|communication|ağ|network|i\/o/i, Network],
    [/kamera|camera/i, Camera],
    [/soğutma|cooling|fan/i, Fan],
    [/gpio|sinyal|signal/i, Cpu],
    [/iha|İHA|uav|vtol|drone|hava|aerial/i, Plane],
    [/robot/i, Bot],
    [/otonom|autonomous|navigasyon|navigation|rota|waypoint/i, Navigation],
    [/otomotiv|automotive|start-stop|fren|braking/i, Car],
    [/amr|agv/i, Truck],
    [/telemetri|telemetry/i, Radio],
    [/seviye|level/i, Gauge],
    [/mühimmat|munition|güdüm|guided|hedef|pointing|yönlendirme/i, Crosshair],
    [/aktüatör|actuator|test|saha|field/i, Wrench],
    [/şebeke|grid|batarya|battery|yedek|backup|süreklilik|continuity/i, BatteryCharging],
];
const iconFor = (text: string, fallback: LucideIcon) => keywordIcons.find(([pattern]) => pattern.test(text))?.[1] ?? fallback;

// Interface labels, as used on the original product pages and the contact section.
const ui = {
    tr: {
        home: 'Ana Sayfa',
        products: 'Ürünler',
        offer: 'Teklif Al',
        download: 'Datasheet İndir',
        specsBadge: 'Teknik Özellikler',
        appBadge: 'Uygulama Alanları',
        ctaTitle: 'Bizimle İletişime Geçin',
        ctaDesc: 'Projeleriniz için teknik destek ve teklif almak için bize ulaşın.',
        contact: 'İletişime Geçin',
        other: 'Diğer Ürünler',
        slide: 'Görsel',
    },
    en: {
        home: 'Home',
        products: 'Products',
        offer: 'Get Quote',
        download: 'Download Datasheet',
        specsBadge: 'Technical Specifications',
        appBadge: 'Applications',
        ctaTitle: 'Get In Touch With Us',
        ctaDesc: 'Contact us for technical support and proposals for your projects.',
        contact: 'Contact Us',
        other: 'Other Products',
        slide: 'Image',
    },
};

// "Teklif Al" opens a ready-to-send email to info@ (the single contact channel) naming the product.
function quoteMailto(productName: string, language: 'tr' | 'en')
{
    const mail = language === 'tr'
        ? { subject: `${productName} – Bilgi Talebi`, body: `Merhaba,\n\n${productName} hakkında bilgi almak istiyorum.\n` }
        : { subject: `${productName} – Information Request`, body: `Hello,\n\nI would like to get information about ${productName}.\n` };
    return `mailto:info@argoseo.com?subject=${encodeURIComponent(mail.subject)}&body=${encodeURIComponent(mail.body)}`;
}

const reveal = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
};

// Tables longer than this span the full width with their rows in two columns, so one table does not run far below the others.
const LONG_TABLE_ROWS = 12;
const isLongTable = (table: DetailTable) => table.rows.length > LONG_TABLE_ROWS;

/** Label/value rows; rows with an empty label are shown as a single full-width item. */
function SpecRows({ rows, offset = 0 }: { rows: DetailTable['rows']; offset?: number })
{
    return (
        <div className={styles.specTable}>
            {rows.map((row, index) =>
                row[0] ? (
                    <div key={offset + index} className={styles.specRow}>
                        <span className={styles.specLabel}>{row[0]}</span>
                        <span className={styles.specValue}>{row[1]}</span>
                    </div>
                ) : (
                    <div key={offset + index} className={`${styles.specRow} ${styles.specRowSingle}`}>
                        <span className={styles.specValue}>{row[1]}</span>
                    </div>
                )
            )}
        </div>
    );
}

function SpecTable({ table }: { table: DetailTable })
{
    if (!isLongTable(table)) return <SpecRows rows={table.rows} />;
    const half = Math.ceil(table.rows.length / 2);
    return (
        <div className={styles.specTableSplit}>
            <SpecRows rows={table.rows.slice(0, half)} />
            <SpecRows rows={table.rows.slice(half)} offset={half} />
        </div>
    );
}

/** Table with column headings (pin-outs, signal maps); optional notes behind an "i" icon. */
function WideTable({ table, infoId, className = '', compact = false }: { table: DetailTable; infoId: string; className?: string; compact?: boolean })
{
    return (
        <motion.div className={`${styles.specCategory} ${className}`} {...reveal}>
            <h3 className={styles.specCategoryTitle}>
                {createElement(iconFor(table.title, Cpu), { size: 24 })}
                {table.title}
                {table.info ? (
                    // Notes stay hidden until the icon is hovered or tapped (focus), so the table reads cleanly.
                    <span className={styles.infoTip}>
                        <button type="button" className={styles.infoTipButton} aria-label={table.info.title} aria-describedby={infoId}>
                            <Info size={18} />
                        </button>
                        <span id={infoId} role="tooltip" className={styles.infoTipPanel}>
                            <strong>{table.info.title}</strong>
                            {table.info.paragraphs.map((paragraph) => <span key={paragraph}>{paragraph}</span>)}
                        </span>
                    </span>
                ) : null}
            </h3>
            <div className={styles.wideTableScroll}>
                <table className={`${styles.wideTable} ${compact ? styles.compactTable : ''}`}>
                    <thead>
                        <tr>{table.columns?.map((column) => <th key={column} scope="col">{column}</th>)}</tr>
                    </thead>
                    <tbody>
                        {table.rows.map((row, index) => (
                            <tr key={index}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}</tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {table.note ? <p className={styles.tableNote}>{table.note}</p> : null}
        </motion.div>
    );
}

export default function ProductPageClient({ product, detail }: { product: Product; detail: ProductDetail })
{
    const { language } = useLanguage();
    const t = ui[language];
    const text = detail[language];
    const gallery = detail.gallery;
    const [activeSlide, setActiveSlide] = useState(0);
    const [tilt, setTilt] = useState({ x: 0, y: 0 });

    // Hover picks the slide under the pointer and tilts the frame slightly.
    const handleSliderMouseMove = (event: React.MouseEvent<HTMLDivElement>) =>
    {
        const rect = event.currentTarget.getBoundingClientRect();
        const relativeX = (event.clientX - rect.left) / rect.width;
        const relativeY = (event.clientY - rect.top) / rect.height;
        if (gallery.length > 1) setActiveSlide(Math.min(gallery.length - 1, Math.floor(relativeX * gallery.length)));
        setTilt({ x: (0.5 - relativeY) * 8, y: (relativeX - 0.5) * 12 });
    };

    return (
        <div className={styles.productPage}>
            {/* Hero */}
            <section className={styles.hero}>
                <div className={styles.container}>
                    <nav className={styles.breadcrumb}>
                        <Link href="/">{t.home}</Link>
                        <ChevronRight size={16} />
                        <Link href="/#products">{t.products}</Link>
                        <ChevronRight size={16} />
                        <span className={styles.breadcrumbCurrent}>{product.code}</span>
                    </nav>

                    <div className={styles.heroContent}>
                        <div className={styles.heroText}>
                            {text.badge ? <span className={styles.badge}>{text.badge}</span> : null}
                            <h1 className={styles.title}>{text.title}</h1>
                            <p className={styles.subtitle}>{text.tagline}</p>
                            {text.overview?.[0] ? <p className={styles.description}>{text.overview[0]}</p> : null}
                            <div className={styles.heroButtons}>
                                <a href={quoteMailto(text.title, language)} className={styles.btnPrimary}>
                                    <Mail size={20} />
                                    {t.offer}
                                </a>
                                {product.datasheet ? (
                                    // Direct download, no e-mail step.
                                    <a href={product.datasheet.file} download={product.datasheet.downloadName[language]} className={styles.btnSecondary}>
                                        <Download size={20} />
                                        {t.download}
                                    </a>
                                ) : null}
                            </div>
                        </div>

                        <div className={styles.heroImage}>
                            <div className={styles.imageGlow}></div>
                            <div
                                className={`${styles.imageWrapper} ${styles.productImageFrame}`}
                                onMouseMove={handleSliderMouseMove}
                                onMouseLeave={() => setTilt({ x: 0, y: 0 })}
                            >
                                <motion.div
                                    className={styles.heroSliderTrack}
                                    animate={{ x: `-${activeSlide * 100}%`, rotateX: tilt.x, rotateY: tilt.y }}
                                    transition={{ type: 'spring', stiffness: 160, damping: 18, mass: 0.7 }}
                                >
                                    {gallery.map((image, index) => (
                                        <div key={image.src} className={styles.heroSlide}>
                                            <Image
                                                src={image.src}
                                                alt={image.alt[language]}
                                                width={600}
                                                height={600}
                                                sizes="(max-width: 1024px) 90vw, 560px"
                                                style={{ objectFit: 'contain', width: '100%', height: '100%' }}
                                                priority={index === 0}
                                            />
                                        </div>
                                    ))}
                                </motion.div>
                                {gallery.length > 1 ? (
                                    <div className={styles.sliderDots}>
                                        {gallery.map((image, index) => (
                                            <button
                                                key={image.src}
                                                type="button"
                                                className={`${styles.sliderDot} ${activeSlide === index ? styles.sliderDotActive : ''}`}
                                                onClick={() => setActiveSlide(index)}
                                                aria-label={`${t.slide} ${index + 1}`}
                                            />
                                        ))}
                                    </div>
                                ) : null}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Key features */}
            <section className={styles.featuresSection}>
                <div className={styles.container}>
                    <motion.div className={styles.sectionHeader} {...reveal}>
                        <span className={styles.sectionBadge}>{text.features.title}</span>
                    </motion.div>
                    <div className={styles.featuresGrid}>
                        {/* At most 6 feature cards; the rest of the details are in the spec tables. */}
                        {text.features.items.slice(0, 6).map((item, index) =>
                        {
                            const Icon = featureIcons[detail.featureIcons[index]] ?? ShieldCheck;
                            return (
                                <motion.div key={item.title} className={styles.featureCard} {...reveal} transition={{ delay: index * 0.08 }}>
                                    <div className={styles.featureIcon}>
                                        <Icon size={22} />
                                    </div>
                                    <div>
                                        <h3 className={styles.featureTitle}>{item.title}</h3>
                                        {item.text ? <p className={styles.featureDescription}>{item.text}</p> : null}
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Overview (all paragraphs) with the drawing / diagram beside it */}
            {text.overview?.length ? (
                <section className={styles.datasheetSection}>
                    <div className={styles.container}>
                        <div className={styles.datasheetContent}>
                            <motion.div className={styles.datasheetText} {...reveal}>
                                {text.overviewTitle ? <h2>{text.overviewTitle}</h2> : null}
                                {text.overview.map((paragraph) => (
                                    <p key={paragraph}>{paragraph}</p>
                                ))}
                            </motion.div>
                            {detail.overviewImage ? (
                                // A real photo: shown as is, without the white frame used for drawings.
                                <motion.div className={`${styles.datasheetImage} ${styles.overviewPhoto}`} {...reveal}>
                                    <Image
                                        src={detail.overviewImage.src}
                                        alt={detail.overviewImage.alt[language]}
                                        width={700}
                                        height={700}
                                        sizes="(max-width: 1024px) 90vw, 420px"
                                        style={{ display: 'block', width: '100%', height: 'auto', maxWidth: 420, margin: '0 auto', borderRadius: 14 }}
                                    />
                                </motion.div>
                            ) : (
                                <motion.div className={`${styles.datasheetImage} ${styles.figureFrame}`} {...reveal}>
                                    <Image
                                        src={(detail.drawing ?? gallery[0]).src}
                                        alt={(detail.drawing ?? gallery[0]).alt[language]}
                                        width={700}
                                        height={500}
                                        sizes="(max-width: 1024px) 90vw, 560px"
                                        style={{ objectFit: 'contain', width: '100%', height: 'auto', maxHeight: 380 }}
                                    />
                                </motion.div>
                            )}
                        </div>
                    </div>
                </section>
            ) : null}

            {/* Technical specifications */}
            <section className={styles.specsSection}>
                <div className={styles.container}>
                    <motion.div className={styles.sectionHeader} {...reveal}>
                        <span className={styles.sectionBadge}>{t.specsBadge}</span>
                    </motion.div>
                    {(() =>
                    {
                        // Short tables share one row, in the order the product file lists them (a table with
                        // column headings is drawn as a pin table); long tables follow at full width.
                        const shortTables = text.tables.filter((table) => !isLongTable(table));
                        const longTables = text.tables.filter(isLongTable);
                        return (
                            <div className={`${styles.specsGrid} ${shortTables.length === 3 ? styles.specsGrid3 : ''}`}>
                                {shortTables.map((table, tableIndex) => (table.columns?.length ?? 0) > 2 ? (
                                    <WideTable key={table.title} table={table} infoId={`spec-table-info-${tableIndex}`} compact />
                                ) : (
                                    <motion.div key={table.title} className={styles.specCategory} {...reveal}>
                                        <h3 className={styles.specCategoryTitle}>
                                            {(() => { const Icon = iconFor(table.title, Gauge); return <Icon size={24} />; })()}
                                            {table.title}
                                        </h3>
                                        <SpecTable table={table} />
                                    </motion.div>
                                ))}
                                {longTables.map((table) => (
                                    <motion.div key={table.title} className={`${styles.specCategory} ${styles.specCategoryFull}`} {...reveal}>
                                        <h3 className={styles.specCategoryTitle}>
                                            {(() => { const Icon = iconFor(table.title, Gauge); return <Icon size={24} />; })()}
                                            {table.title}
                                        </h3>
                                        <SpecTable table={table} />
                                    </motion.div>
                                ))}
                            </div>
                        );
                    })()}

                    {text.wideTables?.map((table, tableIndex) => (
                        <WideTable key={table.title} table={table} infoId={`table-info-${tableIndex}`} className={styles.wideTableBlock} />
                    ))}

                    {text.notes?.map((note) => (
                        <motion.div key={note.title ?? note.paragraphs[0]} className={styles.notesBlock} {...reveal}>
                            {note.title ? <h3 className={styles.specCategoryTitle}>{note.title}</h3> : null}
                            {note.paragraphs.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Drawing on its own when there is no overview to sit beside */}
            {detail.drawing && !text.overview?.length ? (
                <section className={styles.drawingSection}>
                    <div className={styles.container}>
                        {text.drawingTitle ? (
                            <motion.div className={styles.sectionHeader} {...reveal}>
                                <span className={styles.sectionBadge}>{text.drawingTitle}</span>
                            </motion.div>
                        ) : null}
                        <motion.div className={styles.figureFrame} {...reveal}>
                            <Image
                                src={detail.drawing.src}
                                alt={detail.drawing.alt[language]}
                                width={1200}
                                height={800}
                                sizes="(max-width: 1024px) 90vw, 640px"
                                style={{ objectFit: 'contain', width: '100%', height: 'auto' }}
                            />
                        </motion.div>
                    </div>
                </section>
            ) : null}

            {/* Applications (one or two lists) */}
            {text.applications?.length ? (
                <section className={styles.applicationsSection}>
                    <div className={styles.container}>
                        {text.applications.map((list) => (
                            <div key={list.title} className={styles.applicationGroup}>
                                <motion.div className={styles.sectionHeader} {...reveal}>
                                    <span className={styles.sectionBadge}>{list.title}</span>
                                </motion.div>
                                <div className={styles.applicationsGrid}>
                                    {list.items.map((item, index) =>
                                    {
                                        const Icon = iconFor(item, Target);
                                        return (
                                        <motion.div key={item} className={styles.applicationCard} {...reveal} transition={{ delay: index * 0.08 }}>
                                            <div className={styles.applicationIcon}>
                                                <Icon size={20} />
                                            </div>
                                            <h4 className={styles.applicationTitle}>{item}</h4>
                                        </motion.div>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            ) : null}

            {/* Call to action */}
            <section className={styles.ctaSection}>
                <div className={styles.container}>
                    <motion.div className={styles.ctaContent} {...reveal}>
                        <h3>{t.ctaTitle}</h3>
                        <p>{t.ctaDesc}</p>
                        <div className={styles.ctaButtons}>
                            {/* Same ready-made email as "Teklif Al", naming this product. */}
                            <a href={quoteMailto(text.title, language)} className={styles.btnPrimary}>
                                <Mail size={20} />
                                {t.contact}
                            </a>
                            <Link href="/#products" className={styles.btnSecondary}>
                                <ArrowLeft size={20} />
                                {t.other}
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
