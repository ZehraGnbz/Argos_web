import { SITE_NAME, SITE_URL } from '@/content/site';
import { productPath, type Product } from '@/content/products';
import type { ProductDetail } from '@/content/product-details/types';

/**
 * schema.org data for a product page: the Product itself and the page's breadcrumb trail.
 * Invisible on the page. Everything here is taken from text the page already shows.
 */
export default function ProductJsonLd({ product, detail }: { product: Product; detail: ProductDetail })
{
    const url = `${SITE_URL}${productPath(product)}`;

    // Other names the product appears under on the site (code, menu labels, homepage card titles in TR/EN),
    // so searches with any of these terms can be matched to it.
    const alternateNames = [...new Set([
        product.code,
        product.menuLabel?.tr,
        product.menuLabel?.en,
        product.card.tr.subtitle,
        product.card.tr.title,
        product.card.en.title,
        detail.tr.title,
    ].filter((name): name is string => Boolean(name)))].filter((name) => name !== product.seo.name);

    // Label/value rows of the page's Turkish spec tables, exactly as shown.
    const properties = detail.tr.tables
        .flatMap((table) => table.rows)
        .filter((row) => row[0] && row[1])
        .map((row) => ({ '@type': 'PropertyValue', name: row[0], value: row[1] }));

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
                image: [...new Set([product.seo.image, ...detail.gallery.map((image) => image.src)])].map((src) => `${SITE_URL}${src}`),
                brand: { '@type': 'Brand', name: SITE_NAME },
                manufacturer: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
                additionalProperty: properties,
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
