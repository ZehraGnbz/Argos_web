'use client';

import { useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';

// The homepage has one URL, so its <title> (what Google and share cards read) is Turkish.
// This only swaps the browser tab title when the visitor switches to English.
// Keep HOME_TITLE_TR identical to the default title in src/app/layout.tsx.
const HOME_TITLE_TR = 'Argos Elektro-Optik | Elektro-Optik Savunma Çözümleri – Ankara';
const HOME_TITLE_EN = 'Argos Electro-Optics | Electro-Optical Defense Solutions – Ankara';

export default function HomeTitle() {
    const { language } = useLanguage();

    useEffect(() => {
        document.title = language === 'en' ? HOME_TITLE_EN : HOME_TITLE_TR;
    }, [language]);

    return null;
}
