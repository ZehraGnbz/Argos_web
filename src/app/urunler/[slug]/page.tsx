import { notFound } from 'next/navigation';
import ProductPageClient from '../ProductPageClient';
import ProductJsonLd from '@/components/ProductJsonLd';
import { products } from '@/content/products';
import { productDetails } from '@/content/product-details';
import { productMetadata } from '@/content/productMetadata';

// One page per product in src/content/products.ts; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams()
{
    return products.filter((product) => productDetails[product.slug]).map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> })
{
    const { slug } = await params;
    const product = products.find((p) => p.slug === slug);
    return product ? productMetadata(product) : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> })
{
    const { slug } = await params;
    const product = products.find((p) => p.slug === slug);
    const detail = productDetails[slug];
    if (!product || !detail) notFound();

    return (
        <>
            <ProductJsonLd product={product} detail={detail} />
            <ProductPageClient product={product} detail={detail} />
        </>
    );
}
