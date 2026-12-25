import type { Metadata } from 'next';
import { SITE_NAME } from './site';
import { productPath, type Product } from './products';

/** Page metadata (title, description, canonical, share cards) for a product page, from the product list. */
// Share cards reuse the full SEO description: LinkedIn warns when a description is under 100 characters.
export function productMetadata(product: Product): Metadata
{
    const title = `${product.seo.name} | ${SITE_NAME}`;
    // 1200x630 share image built from the product photo (public/og/<slug>.jpg).
    const shareImage = { url: `/og/${product.slug}.jpg`, width: 1200, height: 630, alt: product.seo.name };

    return {
        // absolute: the title already ends with the brand, so skip the layout's "%s | Argos Elektro-Optik" template.
        title: { absolute: title },
        alternates: { canonical: productPath(product) },
        description: product.seo.description,
        openGraph: {
            title,
            description: product.seo.description,
            url: productPath(product),
            siteName: SITE_NAME,
            locale: 'tr_TR',
            images: [shareImage],
            type: 'website',
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description: product.seo.description,
            images: [shareImage.url],
        },
    };
}
