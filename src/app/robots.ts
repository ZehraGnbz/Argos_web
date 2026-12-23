import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                // Do not block /_next/: it serves the CSS, JS, fonts and images Google needs to render pages.
                disallow: ['/api/'],
            },
        ],
        sitemap: 'https://argos-eo.com/sitemap.xml',
    };
}
