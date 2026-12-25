'use client';

import { motion, useInView, Variants } from 'framer-motion';
import { useRef } from 'react';
import { Crosshair, Battery, BatteryCharging, Cpu, Radar, ArrowRight, type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import styles from './Products.module.css';
import { useLanguage } from '@/context/LanguageContext';
import { products as productList } from '@/content/products';

// Icon and accent colour per product (presentation only). Texts come from src/content/products.ts.
const appearance: Record<string, { icon: LucideIcon; color: string }> = {
    asl20: { icon: Crosshair, color: '#4a90b8' },
    asl100: { icon: Crosshair, color: '#3a7ca5' },
    lidargo: { icon: Crosshair, color: '#4a90b8' },
    csal: { icon: Radar, color: '#6cc4e8' },
    's-battery': { icon: Battery, color: '#5eb3e4' },
    'jetson-pab-carrier': { icon: Cpu, color: '#4a90b8' },
    'power-module': { icon: BatteryCharging, color: '#5eb3e4' },
};
const fallbackAppearance = { icon: Crosshair, color: '#4a90b8' };

const buildCards = (language: 'tr' | 'en') => productList.map((product) => ({
    id: product.slug,
    ...product.card[language],
    ...(appearance[product.slug] ?? fallbackAppearance),
}));

const products = { tr: buildCards('tr'), en: buildCards('en') };

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const cardVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: 'easeOut',
        },
    },
};

const UNIFIED_ICON_COLOR = '#5eb3e4';

export default function Products()
{
    const { language } = useLanguage();
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.2 });
    const t = language === 'tr'
        ? {
            titlePrefix: 'İleri Teknoloji',
            titleHighlight: 'Elektro-Optik',
            titleSuffix: 'Ürünler',
            subtitle: 'Milli mühendislikle geliştirilen, askeri standartlarda üretilen elektro-optik sistem çözümleri.',
            detail: 'Detaylı Bilgi',
        }
        : {
            titlePrefix: 'Advanced',
            titleHighlight: 'Electro-Optical',
            titleSuffix: 'Products',
            subtitle: 'Electro-optical system solutions developed with national engineering and produced to military standards.',
            detail: 'View Details',
        };

    return (
        <section className={styles.products} id="products" ref={ref}>
            <div className={styles.container}>
                {/* Section Header */}
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.35 }}
                    transition={{ duration: 0.65, ease: 'easeOut' }}
                >
                    <h2 className={styles.title}>
                        {t.titlePrefix} <span className={styles.highlight}>{t.titleHighlight}</span> {t.titleSuffix}
                    </h2>
                    <p className={styles.subtitle}>{t.subtitle}</p>
                </motion.div>

                {/* Products Grid */}
                <motion.div
                    className={styles.grid}
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                >
                    {products[language].map((product) =>
                    {
                        const Icon = product.icon;
                        return (
                            <motion.div
                                key={product.id}
                                className={styles.card}
                                variants={cardVariants}
                                initial={{ opacity: 0, y: 28 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.22 }}
                                transition={{ duration: 0.5, ease: 'easeOut' }}
                                whileHover={{ y: -10, scale: 1.02 }}
                                whileTap={{ scale: 0.99 }}
                            >
                                <div
                                    className={styles.cardGlow}
                                    style={{ background: `radial-gradient(circle at center, ${product.color}20 0%, transparent 70%)` }}
                                />

                                <div className={styles.iconWrapper} style={{ background: `${product.color}20` }}>
                                    <Icon size={32} style={{ color: UNIFIED_ICON_COLOR }} />
                                </div>

                                {/* lang="en": codes like "Jetson PAB Carrier" are shown in capitals; Turkish rules would turn i into İ. */}
                                <span className={styles.productSubtitle} lang="en">{product.subtitle}</span>
                                <h3 className={styles.productTitle}>{product.title}</h3>
                                {product.description ? <p className={styles.productDescription}>{product.description}</p> : null}

                                <ul className={styles.specs}>
                                    {product.specs.map((spec, index) => (
                                        <li key={index} className={styles.spec}>
                                            <span className={styles.specDot} style={{ background: product.color }} />
                                            {spec}
                                        </li>
                                    ))}
                                </ul>

                                <Link
                                    href={`/urunler/${product.id}`}
                                    className={styles.cardLink}
                                >
                                    {t.detail}
                                    <ArrowRight size={18} />
                                </Link>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
