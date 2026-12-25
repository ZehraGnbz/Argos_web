import type { ProductDetail } from './types';
import { asl20 } from './asl20';
import { asl100 } from './asl100';
import { lidargo } from './lidargo';
import { csal } from './csal';
import { sBattery } from './s-battery';
import { jetsonPabCarrier } from './jetson-pab-carrier';
import { powerModule } from './power-module';

// Detail page content per product slug (see src/content/products.ts for the slugs).
// Imported only by the product page, so this text is not shipped with every page.
export const productDetails: Record<string, ProductDetail> = {
    asl20,
    asl100,
    lidargo,
    csal,
    's-battery': sBattery,
    'jetson-pab-carrier': jetsonPabCarrier,
    'power-module': powerModule,
};

export type { ProductDetail } from './types';
