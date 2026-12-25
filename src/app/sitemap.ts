import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/content/site';
import { products, productPath } from '@/content/products';
import { productDetails } from '@/content/product-details';

// No lastModified: a build-time date would claim every page changed on every deploy,
// and Google learns to ignore it. Add real dates here only if they are tracked.
export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
            url: SITE_URL,
            changeFrequency: 'monthly',
            priority: 1.0,
        },
        // Every product in src/content/products.ts is listed automatically, with its images.
        ...products.map((product) => ({
            url: `${SITE_URL}${productPath(product)}`,
            changeFrequency: 'monthly' as const,
            priority: 0.8,
            images: [...new Set([
                product.seo.image,
                ...(productDetails[product.slug]?.gallery.map((image) => image.src) ?? []),
                // Only image datasheets belong in the image sitemap; PDFs are not images.
                ...(product.datasheet && /\.(png|jpe?g|webp)$/i.test(product.datasheet.file) ? [product.datasheet.file] : []),
            ])].map((image) => `${SITE_URL}${image}`),
        })),
        {
            url: `${SITE_URL}/gizlilik-politikasi`,
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        {
            url: `${SITE_URL}/cerez-politikasi`,
            changeFrequency: 'yearly',
            priority: 0.3,
        },
    ];
}
