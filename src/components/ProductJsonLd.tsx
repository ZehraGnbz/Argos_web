const SITE_URL = 'https://argos-eo.com';

type ProductJsonLdProps = {
    name: string;
    description: string;
    /** Site-relative path, e.g. /urunler/asl40 */
    path: string;
    /** Site-relative image path, e.g. /products/asl40-datasheet.png */
    image: string;
};

/**
 * schema.org Product data for search engines. Invisible on the page.
 * Only pass text that already appears on the product page.
 */
export default function ProductJsonLd({ name, description, path, image }: ProductJsonLdProps)
{
    const data = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name,
        description,
        url: `${SITE_URL}${path}`,
        image: `${SITE_URL}${image}`,
        brand: { '@type': 'Brand', name: 'Argos Elektro-Optik' },
        manufacturer: { '@type': 'Organization', name: 'Argos Elektro-Optik', url: SITE_URL },
    };

    return (
        <script
            type="application/ld+json"
            // "<" is escaped so the JSON can never close the script tag early.
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
        />
    );
}
