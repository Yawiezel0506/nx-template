import { ApiProperty } from '@nestjs/swagger';

/**
 * Relationship among cart items mainly other than hierarchical relationships such as "RelyOn", "DependentOn", "Shipping" etc.
 * TMF663 Compliance: id and relationshipType are mandatory fields when CartItemRelationship exists (per TMF663 FVO conformance).
 */
export class CartItemRelationship {
  @ApiProperty({
    description: 'Unique identifier of the referred cart item',
    required: true,
  })
  id: string;

  @ApiProperty({
    description: 'Type of the cart item relationship',
    required: true,
  })
  relationshipType: string;

  @ApiProperty({
    description: 'When sub-classing, this defines the super-class',
    required: false,
  })
  '@baseType'?: string;

  @ApiProperty({
    description:
      'A URI to a JSON-Schema file that defines additional attributes and relationships',
    format: 'uri',
    required: false,
  })
  '@schemaLocation'?: string;

  @ApiProperty({
    description: 'When sub-classing, this defines the sub-class entity name',
    required: false,
  })
  '@type'?: string;
}
