import { ApiProperty } from '@nestjs/swagger';

import { TaskStateEnum } from './enums';
import { ProductOrderRef } from './references';
import { BaseReferenceWithReferredType } from '../tmf-common/base-entity';

/**
 * Request for cancellation an existing product order
 */
export class CancelProductOrder {
  @ApiProperty({
    description: 'id of the cancellation request (this is not an order id)',
    required: true,
  })
  id: string;

  @ApiProperty({
    description: 'Hyperlink to access the cancellation request',
    required: true,
  })
  href: string;

  @ApiProperty({
    description: 'Reason why the order is cancelled.',
    required: false,
  })
  cancellationReason?: string;

  @ApiProperty({
    description: 'Date when the order is cancelled.',
    format: 'date-time',
    required: false,
  })
  effectiveCancellationDate?: string;

  @ApiProperty({
    description: 'Date when the submitter wants the order to be cancelled',
    format: 'date-time',
    required: false,
  })
  requestedCancellationDate?: string;

  @ApiProperty({
    description: 'Product order reference (required)',
    type: () => BaseReferenceWithReferredType,
    required: true,
  })
  productOrder: ProductOrderRef;

  @ApiProperty({
    description:
      'Tracks the lifecycle status of the cancellation request, such as Acknowledged, Rejected, InProgress, Pending and so on.',
    enum: TaskStateEnum,
    required: true,
  })
  state: TaskStateEnum;

  @ApiProperty({
    description: 'When sub-classing, this defines the super-class',
    required: false,
  })
  '@baseType'?: string;

  @ApiProperty({
    description:
      'A URI to a JSON-Schema file that defines additional attributes and relationships',
    format: 'uri',
    required: false,
  })
  '@schemaLocation'?: string;

  @ApiProperty({
    description: 'When sub-classing, this defines the sub-class entity name',
    required: false,
  })
  '@type'?: string;
}

/**
 * Request for cancellation an existing product order
 * Skipped properties: id,href,state,effectiveCancellationDate
 */
export class CancelProductOrder_Create {
  @ApiProperty({
    description: 'Reason why the order is cancelled.',
    required: false,
  })
  cancellationReason?: string;

  @ApiProperty({
    description: 'Date when the submitter wants the order to be cancelled',
    format: 'date-time',
    required: false,
  })
  requestedCancellationDate?: string;

  @ApiProperty({
    description: 'Product order reference (required)',
    type: () => BaseReferenceWithReferredType,
    required: true,
  })
  productOrder: ProductOrderRef;

  @ApiProperty({
    description: 'When sub-classing, this defines the super-class',
    required: false,
  })
  '@baseType'?: string;

  @ApiProperty({
    description:
      'A URI to a JSON-Schema file that defines additional attributes and relationships',
    format: 'uri',
    required: false,
  })
  '@schemaLocation'?: string;

  @ApiProperty({
    description: 'When sub-classing, this defines the sub-class entity name',
    required: false,
  })
  '@type'?: string;
}
