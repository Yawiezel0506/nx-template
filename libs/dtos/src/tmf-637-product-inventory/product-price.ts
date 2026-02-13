import { ApiProperty } from '@nestjs/swagger';

import { PriceWithTax } from './price-types';
import { ProductOfferingPriceRef } from './product-offering-price-ref';
import { BaseEntity } from '../tmf-common';
import { PriceAlteration } from '../tmf-common/price';

/**
 * Product price (TMF637-specific - uses priceAlteration instead of productPriceAlteration)
 */
export class ProductPrice extends BaseEntity {
  @ApiProperty({
    description: 'Description',
    required: false,
  })
  description?: string;

  @ApiProperty({
    description: 'Name',
    required: false,
  })
  name?: string;

  @ApiProperty({
    description: 'Price type',
    required: true,
  })
  priceType: string;

  @ApiProperty({
    description: 'Recurring charge period',
    required: false,
  })
  recurringChargePeriod?: string;

  @ApiProperty({
    description: 'Unit of measure',
    required: false,
  })
  unitOfMeasure?: string;

  @ApiProperty({
    description: 'Price',
    type: () => PriceWithTax,
    required: true,
  })
  price: PriceWithTax;

  @ApiProperty({
    description: 'Product offering price reference',
    type: () => ProductOfferingPriceRef,
    required: false,
  })
  productOfferingPrice?: ProductOfferingPriceRef;

  @ApiProperty({
    description: 'Price alterations',
    type: () => [PriceAlteration],
    required: false,
  })
  priceAlteration?: PriceAlteration[];
}
