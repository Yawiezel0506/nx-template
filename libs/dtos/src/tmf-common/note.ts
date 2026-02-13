import { ApiProperty } from '@nestjs/swagger';

import { BaseEntity } from './base-entity';

/**
 * Extra information about a given entity
 */
export class Note extends BaseEntity {
  @ApiProperty({
    description:
      'Identifier of the note within its containing entity (may or may not be globally unique, depending on provider implementation)',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description: 'Author of the note',
    required: false,
  })
  author?: string;

  @ApiProperty({
    description: 'Date of the note',
    required: false,
  })
  date?: string;

  @ApiProperty({
    description: 'Text of the note (required in TMF622)',
    required: true,
  })
  text: string;
}
