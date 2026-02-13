import { ApiProperty } from '@nestjs/swagger';

/**
 * The polymorphic attributes @type, @schemaLocation & @referredType are related to the GeographicLocation entity and not the GeographicLocationRefOrValue class itself
 */
export class GeographicLocationRefOrValue {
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
    default: 'GeographicLocationRefOrValue',
  })
  '@type'?: string;
  /**
   * Unique reference of the place
   */
  @ApiProperty({ description: `Unique reference of the place`, required: true })
  href: string;
  /**
   * Unique identifier of the place
   */
  @ApiProperty({
    description: `Unique identifier of the place`,
    required: true,
  })
  id: string;
  /**
   * A user-friendly name for the place, such as [Paris Store], [London Store], [Main Home]
   */
  @ApiProperty({
    description: `A user-friendly name for the place, such as [Paris Store], [London Store], [Main Home]`,
    required: true,
  })
  name: string;
  /**
   */
  @ApiProperty({ description: ``, required: false })
  role?: string;
}
