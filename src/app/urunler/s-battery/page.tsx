import SBatteryPageClient from './SBatteryPageClient';
import ProductJsonLd from '@/components/ProductJsonLd';
import { getProduct } from '@/content/products';
import { productMetadata } from '@/content/productMetadata';

const product = getProduct('s-battery');

export const metadata = productMetadata(product);

export default function SBatteryPage() {
    return (
        <>
            <ProductJsonLd product={product} />
            <SBatteryPageClient />
        </>
    );
}
