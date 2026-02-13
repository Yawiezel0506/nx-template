import { ApiProperty } from '@nestjs/swagger';

import { BaseEntity } from './base-entity';
import { ProductRefOrValue } from './product-ref';

/**
 * Linked products to the one instantiate, such as [bundled] if the product is a bundle and you want to describe the bundled products inside this bundle; [reliesOn] if the product needs another already owned product to rely on (e.g. an option on an already owned mobile access product) [targets] or [isTargeted] (depending on the way of expressing the link) for any other kind of links that may be useful
 */
export class ProductRelationship extends BaseEntity {
  @ApiProperty({
    description:
      'Type of the product relationship, such as [bundled] if the product is a bundle and you want to describe the bundled products inside this bundle; [reliesOn] if the product needs another already owned product to rely on (e.g. an option on an already owned mobile access product) [targets] or [isTargeted] (depending on the way of expressing the link) for any other kind of links that may be useful',
    required: true,
  })
  relationshipType: string;

  @ApiProperty({
    description: 'Product reference or value',
    type: () => ProductRefOrValue,
    required: true,
  })
  product: ProductRefOrValue;
}
