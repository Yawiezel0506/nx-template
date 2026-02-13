import { ApiProperty } from '@nestjs/swagger';

/**
 * The reference object to the schema and type of target product which is described by product specification
 */
export class TargetProductSchema {
  @ApiProperty({
    description: 'When sub-classing, this defines the super-class',
    required: false,
  })
  '@baseType'?: string;

  @ApiProperty({
    description:
      'This field provides a link to the schema describing the target product',
    required: true,
  })
  '@schemaLocation': string;

  @ApiProperty({
    description: 'Class type of the target product',
    required: true,
  })
  '@type': string;
}
