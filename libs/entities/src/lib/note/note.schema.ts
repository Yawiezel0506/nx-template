import { Prop, Schema } from '@nestjs/mongoose';

@Schema({ _id: false })
export class Note {
  @Prop({
    type: String,
    description:
      'Identifier of the note within its containing entity (may or may not be globally unique, depending on provider implementation)',
  })
  id?: string;

  @Prop({
    type: String,
    description: 'Author of the note',
  })
  author?: string;

  @Prop({
    type: String,
    description: 'Date of the note',
  })
  date?: string;

  @Prop({
    type: String,
    required: true,
    description: 'Text of the note',
  })
  text: string;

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
}
