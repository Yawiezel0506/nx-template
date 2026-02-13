import { ApiProperty } from '@nestjs/swagger';

import { BaseReferenceWithReferredType } from '../tmf-common';

/**
 * Constraint reference. The Constraint resource represents a policy/rule applied to an entity or entity spec.
 */
export class ConstraintRef extends BaseReferenceWithReferredType {
  @ApiProperty({
    description: 'Name given to the constraint',
    required: false,
  })
  declare name?: string;

  @ApiProperty({
    description: 'Constraint version',
    required: false,
  })
  version?: string;
}
