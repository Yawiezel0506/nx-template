import { ApiProperty } from '@nestjs/swagger';

import { Price } from '../tmf-common/price';
import { TaxItem } from '../tmf-common/tax-item';

/**
 * ProductOrder-specific Price extension that adds tax field.
 * Extends base Price DTO with tax support for ProductOrder use cases.
 */
export class ProductOrderPrice extends Price {
  @ApiProperty({
    description:
      'An amount of money levied on the price of a Product by a legislative body.',
    type: () => [TaxItem],
    required: false,
  })
  tax?: TaxItem[];
}
