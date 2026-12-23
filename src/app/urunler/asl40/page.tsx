import ASL40PageClient from '../asl20/ASL20PageClient';
import ProductJsonLd from '@/components/ProductJsonLd';
import { getProduct } from '@/content/products';
import { productMetadata } from '@/content/productMetadata';

const product = getProduct('asl40');

export const metadata = productMetadata(product);

export default function ASL40Page()
{
    return (
        <>
            <ProductJsonLd product={product} />
            <ASL40PageClient />
        </>
    );
}
