import { ApiProperty } from '@nestjs/swagger';

/**
 * provides references to the corresponding market segment as target of product offerings. A market segment is grouping of Parties, GeographicAreas, SalesChannels, and so forth.
 */
export class MarketSegmentRef {
  /**
   * When sub-classing, this defines the super-class
   */
  @ApiProperty({
    description: `When sub-classing, this defines the super-class`,
    required: false,
  })
  '@baseType'?: string;
  /**
   * (Class) type of the referred market segment
   */
  @ApiProperty({
    description: `(Class) type of the referred market segment`,
    required: true,
    default: 'MarketSegment',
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
    default: 'MarketSegmentRef',
  })
  '@type'?: string;
  /**
   * Reference of the market segment
   */
  @ApiProperty({
    description: `Reference of the market segment`,
    required: true,
  })
  href: string;
  /**
   * Unique identifier of the market segment
   */
  @ApiProperty({
    description: `Unique identifier of the market segment`,
    required: true,
  })
  id: string;
  /**
   * Name of the market segment
   */
  @ApiProperty({ description: `Name of the market segment`, required: true })
  name: string;
}
