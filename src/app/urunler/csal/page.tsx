import CSALPageClient from './CSALPageClient';
import ProductJsonLd from '@/components/ProductJsonLd';
import { getProduct } from '@/content/products';
import { productMetadata } from '@/content/productMetadata';

const product = getProduct('csal');

export const metadata = productMetadata(product);

export default function CSALPage() {
    return (
        <>
            <ProductJsonLd product={product} />
            <CSALPageClient />
        </>
    );
}
