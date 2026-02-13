import { Prop, Schema } from '@nestjs/mongoose';

@Schema({ _id: false })
export class GeographicSubAddress {
  @Prop({
    type: String,
    required: true,
    description: 'Unique Identifier of the subAddress',
  })
  id: string;

  @Prop({
    type: String,
    required: true,
    description: 'Link to the subAddress',
  })
  href: string;

  @Prop({
    type: String,
    required: true,
    description:
      'Name of the subAddress to identify it with a meaningful identification',
  })
  name: string;

  @Prop({
    type: String,
    description: 'allows for buildings that have well-known names',
  })
  buildingName?: string;

  @Prop({
    type: String,
    description:
      'used where a level type may be repeated e.g. BASEMENT 1, BASEMENT 2',
  })
  levelNumber?: string;

  @Prop({
    type: String,
    description: 'describes level types within a building',
  })
  levelType?: string;

  @Prop({
    type: String,
    description:
      'private streets internal to a property (e.g. a university) may have internal names that are not recorded by the land title office.',
  })
  privateStreetName?: string;

  @Prop({
    type: String,
    description: 'private streets numbers internal to a private street',
  })
  privateStreetNumber?: string;

  @Prop({
    type: String,
    description: 'Type of subAddress : it can be a subunit or a private street',
  })
  subAddressType?: string;

  @Prop({
    type: String,
    description:
      'The discriminator used for the subunit, often just a simple number but may also be a range.',
  })
  subUnitNumber?: string;

  @Prop({
    type: String,
    description:
      'The type of subunit e.g.BERTH, FLAT, PIER, SUITE, SHOP, TOWER, UNIT, WHARF, RACK',
  })
  subUnitType?: string;

  @Prop({
    type: String,
    description: 'When sub-classing, this defines the super-class',
  })
  '@baseType'?: string;

  @Prop({
    type: String,
    required: true,
    description:
      'The actual type of the target instance when needed for disambiguation.',
  })
  '@referredType': string;

  @Prop({
    type: String,
    description:
      'A URI to a JSON-Schema file that defines additional attributes and relationships',
  })
  '@schemaLocation'?: string;

  @Prop({
    type: String,
    description: 'When sub-classing, this defines the sub-class entity name',
  })
  '@type'?: string;
}
