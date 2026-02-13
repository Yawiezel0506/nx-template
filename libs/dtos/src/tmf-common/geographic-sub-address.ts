import { ApiProperty } from '@nestjs/swagger';

/**
* Representation of a GeographicSubAddress 
It is used for addressing within a property in an urban area (country properties are often defined differently). It may refer to a building, a building cluster, or a floor of a multistory building.
*/
export class GeographicSubAddress {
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
    default: 'GeographicSubAddress',
  })
  '@type'?: string;
  /**
   * allows for buildings that have well-known names
   */
  @ApiProperty({
    description: `allows for buildings that have well-known names`,
    required: false,
  })
  buildingName?: string;
  /**
   * Link to the subAddress
   */
  @ApiProperty({ description: `Link to the subAddress`, required: true })
  href: string;
  /**
   * Unique Identifier of the subAddress
   */
  @ApiProperty({
    description: `Unique Identifier of the subAddress`,
    required: true,
  })
  id: string;
  /**
   * used where a level type may be repeated e.g. BASEMENT 1, BASEMENT 2
   */
  @ApiProperty({
    description: `used where a level type may be repeated e.g. BASEMENT 1, BASEMENT 2`,
    required: false,
  })
  levelNumber?: string;
  /**
   * describes level types within a building
   */
  @ApiProperty({
    description: `describes level types within a building`,
    required: false,
  })
  levelType?: string;
  /**
   * Name of the subAddress to identify it with a meaningful identification
   */
  @ApiProperty({
    description: `Name of the subAddress to identify it with a meaningful identification`,
    required: true,
  })
  name: string;
  /**
   * private streets internal to a property (e.g. a university) may have internal names that are not recorded by the land title office.
   */
  @ApiProperty({
    description: `private streets internal to a property (e.g. a university) may have internal names that are not recorded by the land title office.`,
    required: false,
  })
  privateStreetName?: string;
  /**
   * private streets numbers internal to a private street
   */
  @ApiProperty({
    description: `private streets numbers internal to a private street`,
    required: false,
  })
  privateStreetNumber?: string;
  /**
   * Type of subAddress : it can be a subunit or a private street
   */
  @ApiProperty({
    description: `Type of subAddress : it can be a subunit or a private street`,
    required: false,
  })
  subAddressType?: string;
  /**
   * The discriminator used for the subunit, often just a simple number but may also be a range.
   */
  @ApiProperty({
    description: `The discriminator used for the subunit, often just a simple number but may also be a range.`,
    required: false,
  })
  subUnitNumber?: string;
  /**
   * The type of subunit e.g.BERTH, FLAT, PIER, SUITE, SHOP, TOWER, UNIT, WHARF, RACK
   */
  @ApiProperty({
    description: `The type of subunit e.g.BERTH, FLAT, PIER, SUITE, SHOP, TOWER, UNIT, WHARF, RACK`,
    required: false,
  })
  subUnitType?: string;
}
