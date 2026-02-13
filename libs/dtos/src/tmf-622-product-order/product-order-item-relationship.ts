import { ApiProperty } from '@nestjs/swagger';

/**
 * Relationship among order items mainly other than hierarchical relationships such as "RelyOn", "DependentOn", "Shipping" etc.
 * TMF622 Compliance: id and relationshipType are mandatory fields per TMF622 specification.
 */
export class ProductOrderItemRelationship {
  @ApiProperty({
    description: 'Unique identifier of the referred order item',
    required: true,
  })
  id: string;

  @ApiProperty({
    description: 'The type of order item relationship',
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
