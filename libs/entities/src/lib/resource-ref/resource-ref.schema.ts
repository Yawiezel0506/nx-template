import { Prop, Schema } from '@nestjs/mongoose';

@Schema({ _id: false })
export class ResourceRef {
  @Prop({
    type: String,
    required: true,
    description: 'Unique identifier of the resource',
  })
  id: string;

  @Prop({
    type: String,
    description: 'Reference of the resource',
  })
  href?: string;

  @Prop({
    type: String,
    description: 'Name of the resource',
  })
  name?: string;

  @Prop({
    type: String,
    description:
      'The resource value that can be used to identify a resource with a public key (e.g.: a tel nr, an msisdn)',
  })
  value?: string;

  @Prop({
    type: String,
    description: 'When sub-classing, this defines the super-class',
  })
  '@baseType'?: string;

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

  @Prop({
    type: String,
    description:
      'The actual type of the target instance when needed for disambiguation',
  })
  '@referredType'?: string;
}
