import { ApiProperty } from '@nestjs/swagger';

/**
 * The category for grouping recommendations
 */
export class CategoryRef {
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
    default: 'Category',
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
   * When sub-classing, this defines the sub-class Extensible name
   */
  @ApiProperty({
    description: `When sub-classing, this defines the sub-class Extensible name`,
    required: false,
    default: 'CategoryRef',
  })
  '@type'?: string;
  /**
   * Hyperlink reference
   */
  @ApiProperty({ description: `Hyperlink reference`, required: true })
  href: string;
  /**
   * unique identifier
   */
  @ApiProperty({ description: `unique identifier`, required: true })
  id: string;
  /**
   * Name of the related entity.
   */
  @ApiProperty({ description: `Name of the related entity.`, required: true })
  name: string;
  /**
   * Category version
   */
  @ApiProperty({ description: `Category version`, required: false })
  version?: number;
}
