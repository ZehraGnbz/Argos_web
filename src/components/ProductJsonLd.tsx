import { SITE_NAME, SITE_URL } from '@/content/site';
import { productPath, type Product } from '@/content/products';

/**
 * schema.org data for a product page: the Product itself and the page's breadcrumb trail.
 * Invisible on the page. Everything here is taken from text the site already shows.
 */
export default function ProductJsonLd({ product }: { product: Product })
{
    const url = `${SITE_URL}${productPath(product)}`;

    // Other names the product appears under on the site (menu code, homepage card titles in TR/EN),
    // so searches with any of these terms can be matched to it.
    const alternateNames = [...new Set([
        product.code,
        product.card.tr.subtitle,
        product.card.tr.title,
        product.card.en.title,
    ])].filter((name) => name !== product.seo.name);

    const data = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Product',
                '@id': `${url}#product`,
                name: product.seo.name,
                alternateName: alternateNames,
                model: product.code,
                description: product.seo.description,
                url,
                image: `${SITE_URL}${product.seo.image}`,
                brand: { '@type': 'Brand', name: SITE_NAME },
                manufacturer: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
                additionalProperty: product.keySpecs.map((spec) => ({
                    '@type': 'PropertyValue',
                    name: spec.label,
                    value: spec.value,
                })),
            },
            {
                // Mirrors the visible breadcrumb on the page: Ana Sayfa > Ürünler > product.
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: `${SITE_URL}/` },
                    { '@type': 'ListItem', position: 2, name: 'Ürünler', item: `${SITE_URL}/#products` },
                    { '@type': 'ListItem', position: 3, name: product.seo.name, item: url },
                ],
            },
        ],
    };

    return (
        <script
            type="application/ld+json"
            // "<" is escaped so the JSON can never close the script tag early.
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
        />
    );
}
