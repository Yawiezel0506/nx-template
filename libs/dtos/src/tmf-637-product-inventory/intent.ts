import { ApiProperty } from '@nestjs/swagger';

import { Characteristic } from './characteristic';
import { ExpressionLanguageEnum } from './enums';
import { Attachment } from './party-types';
import { EntityRef } from './references';
import { RelatedPartyRefOrPartyRoleRef } from './related-party-ref-or-party-role-ref';
import { BaseEntity } from '../tmf-common';
import { TimePeriod } from '../tmf-common/time-period';

/**
 * Expression
 */
export class Expression extends BaseEntity {
  @ApiProperty({
    description: 'Expression language',
    enum: ExpressionLanguageEnum,
    required: false,
  })
  expressionLanguage?: ExpressionLanguageEnum;

  @ApiProperty({
    description: 'IRI',
    required: false,
  })
  iri?: string;

  @ApiProperty({
    description: 'Expression value',
    required: false,
  })
  expressionValue?: string;
}

/**
 * Intent reference
 */
export class IntentRef extends EntityRef {}

/**
 * Entity relationship
 */
export class EntityRelationship extends BaseEntity {
  @ApiProperty({
    description: 'Unique identifier',
    required: true,
  })
  id: string;

  @ApiProperty({
    description: 'Reference',
    required: false,
  })
  href?: string;

  @ApiProperty({
    description: 'Name',
    required: false,
  })
  name?: string;

  @ApiProperty({
    description: 'Role',
    required: false,
  })
  role?: string;

  @ApiProperty({
    description: 'Valid for',
    type: () => TimePeriod,
    required: false,
  })
  validFor?: TimePeriod;

  @ApiProperty({
    description: 'Association spec',
    type: () => EntityRef,
    required: false,
  })
  associationSpec?: EntityRef;

  @ApiProperty({
    description: 'Relationship type',
    required: true,
  })
  relationshipType: string;

  @ApiProperty({
    description: 'Referred type',
    required: true,
  })
  '@referredType': string;
}

/**
 * Intent
 */
export class Intent extends BaseEntity {
  @ApiProperty({
    description: 'Reference',
    required: false,
  })
  href?: string;

  @ApiProperty({
    description: 'Unique identifier',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description: 'Description',
    required: false,
  })
  description?: string;

  @ApiProperty({
    description: 'Valid for',
    type: () => TimePeriod,
    required: false,
  })
  validFor?: TimePeriod;

  @ApiProperty({
    description: 'Is bundle',
    required: false,
  })
  isBundle?: boolean;

  @ApiProperty({
    description: 'Priority',
    required: false,
  })
  priority?: string;

  @ApiProperty({
    description: 'Status change date',
    required: false,
  })
  statusChangeDate?: string;

  @ApiProperty({
    description: 'Context',
    required: false,
  })
  context?: string;

  @ApiProperty({
    description: 'Version',
    required: false,
  })
  version?: string;

  @ApiProperty({
    description: 'Intent specification',
    type: () => EntityRef,
    required: false,
  })
  intentSpecification?: EntityRef;

  @ApiProperty({
    description: 'Intent relationships',
    type: () => [EntityRelationship],
    required: false,
  })
  intentRelationship?: EntityRelationship[];

  @ApiProperty({
    description: 'Characteristics',
    type: () => [Characteristic],
    required: false,
  })
  characteristic?: Characteristic[];

  @ApiProperty({
    description: 'Related parties',
    type: () => [RelatedPartyRefOrPartyRoleRef],
    required: false,
  })
  relatedParty?: RelatedPartyRefOrPartyRoleRef[];

  @ApiProperty({
    description: 'Attachments',
    type: () => [Attachment],
    required: false,
  })
  attachment?: Attachment[];

  @ApiProperty({
    description: 'Name',
    required: false,
  })
  name?: string;

  @ApiProperty({
    description: 'Expression',
    type: () => Expression,
    required: true,
  })
  expression: Expression;

  @ApiProperty({
    description: 'Creation date',
    required: false,
  })
  creationDate?: string;

  @ApiProperty({
    description: 'Last update',
    required: false,
  })
  lastUpdate?: string;

  @ApiProperty({
    description: 'Lifecycle status',
    required: false,
  })
  lifecycleStatus?: string;
}
