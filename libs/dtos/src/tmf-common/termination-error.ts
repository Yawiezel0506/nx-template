import { ApiProperty } from '@nestjs/swagger';

/**
 * This indicates an error that caused a qualificationItem to be terminated.
 */
export class TerminationError {
  /**
   * When sub-classing, this defines the super-class
   */
  @ApiProperty({
    description: `When sub-classing, this defines the super-class`,
    required: false,
  })
  '@baseType'?: string;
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
    default: 'TerminationError',
  })
  '@type'?: string;
  /**
   * Unique identifier of the termination error
   */
  @ApiProperty({
    description: `Unique identifier of the termination error`,
    required: true,
  })
  id: string;
  /**
   * Text to describe the termination error - for example: Unable to proceed to qualification because incomplete information provided
   */
  @ApiProperty({
    description: `Text to describe the termination error - for example: Unable to proceed to qualification because incomplete information provided`,
    required: false,
  })
  value?: string;
}
