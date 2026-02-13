import { ApiProperty } from '@nestjs/swagger';

import { BaseReferenceWithReferredType } from './base-entity';

/**
 * Agreement reference. An agreement represents a contract or arrangement, either written or verbal and sometimes enforceable by law, such as a service level agreement or a customer price agreement. An agreement involves a number of other business entities, such as products, services, and resources and/or their specifications.
 */
export class AgreementItemRef extends BaseReferenceWithReferredType {
  @ApiProperty({
    description: 'Identifier of the agreement',
    required: false,
  })
  agreementItemId?: string;
}

/**
 * Agreement reference (for Product Order)
 */
export class AgreementRef extends BaseReferenceWithReferredType {}
