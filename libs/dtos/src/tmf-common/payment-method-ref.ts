import { ApiProperty } from '@nestjs/swagger';

/**
 * PaymentMethod reference. A payment method defines a specific mean of payment (e.g direct debit).
 */
export class PaymentMethodRef {
  /**
   * When sub-classing, this defines the super-class
   */
  @ApiProperty({
    description: `When sub-classing, this defines the super-class`,
    required: false,
  })
  '@baseType'?: string;
  /**
   * The actual type of the target instance when needed for disambiguation.
   */
  @ApiProperty({
    description: `The actual type of the target instance when needed for disambiguation.`,
    required: true,
    default: 'PaymentMethod',
  })
  '@referredType': string;
  /**
   * A URI to a JSON-Schema file that defines additional attributes and relationships
   */
  @ApiProperty({
    description: `A URI to a JSON-Schema file that defines additional attributes and relationships`,
    required: false,
  })
  '@schemaLocation'?: string;
  /**
   * When sub-classing, this defines the sub-class entity name
   */
  @ApiProperty({
    description: `When sub-classing, this defines the sub-class entity name`,
    required: false,
    default: 'PaymentMethodRef',
  })
  '@type'?: string;
  /**
   * Reference of the payment mean
   */
  @ApiProperty({ description: `Reference of the payment mean`, required: true })
  href: string;
  /**
   * Unique identifier of the payment mean
   */
  @ApiProperty({
    description: `Unique identifier of the payment mean`,
    required: true,
  })
  id: string;
  /**
   * Name of the payment mean
   */
  @ApiProperty({ description: `Name of the payment mean`, required: true })
  name: string;
}
