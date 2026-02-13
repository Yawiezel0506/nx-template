import { ApiProperty } from '@nestjs/swagger';

import { Characteristic } from './characteristic';
import {
  ResourceStatusType,
  ResourceAdministrativeStateType,
  ResourceOperationalStateType,
  ResourceUsageStateType,
} from './enums';
import { Feature } from './feature';
import { ResourceRelationship } from './resource-relationship';
import { ResourceSpecificationRef } from './resource-specification-ref';
import { AttachmentRefOrValue } from '../tmf-620-product-catalog/attachment-ref-or-value';
import {
  BaseEntity,
  Note,
  RelatedParty,
  RelatedPlaceRefOrValue,
} from '../tmf-common';

/**
 * A resource to be created defined by value or existing defined by reference. The polymorphic attributes @type, @schemaLocation & @referredType are related to the product entity and not the RelatedProductRefOrValue class itself.
 */
export class ResourceRefOrValue extends BaseEntity {
  @ApiProperty({
    description:
      'Applicable configuration features of a resource for activation',
    type: () => [Feature],
    required: false,
  })
  activationFeature?: Feature[];

  @ApiProperty({
    description:
      'Tracks the administrative state of the resource, such as locked, unlocked, shutdown and so on.',
    enum: ResourceAdministrativeStateType,
    required: false,
  })
  administrativeState?: ResourceAdministrativeStateType;

  @ApiProperty({
    description:
      'the attribute type,schemaLocation and referredType are related to the contained entity and not to AttchmentRefOrValue itself.',
    type: () => [AttachmentRefOrValue],
    required: false,
  })
  attachment?: AttachmentRefOrValue[];

  @ApiProperty({
    description:
      'Category of the concrete resource. e.g Gold, Silver for MSISDN concrete resource.',
    required: false,
  })
  category?: string;

  @ApiProperty({
    description: 'free-text description of the resource.',
    required: false,
  })
  description?: string;

  @ApiProperty({
    description:
      'A date time( DateTime). The date till the resource is operating.',
    format: 'date-time',
    required: false,
  })
  endOperatingDate?: string;

  @ApiProperty({
    description: 'The URI for the object itself.',
    required: false,
  })
  href?: string;

  @ApiProperty({
    description:
      'Identifier of an instance of the resource. Required to be unique within the resource type. Used in URIs as the identifier for specific instances of a type.',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description: 'A string used to give a name to the resource.',
    required: false,
  })
  name?: string;

  @ApiProperty({
    description: 'Extra information about a given entity.',
    type: () => [Note],
    required: false,
  })
  note?: Note[];

  @ApiProperty({
    description:
      'Tracks the operational state of the resource, such as enable, disable and so on.',
    enum: ResourceOperationalStateType,
    required: false,
  })
  operationalState?: ResourceOperationalStateType;

  @ApiProperty({
    description:
      'Related Entity reference. A related place defines a place described by reference or by value linked to a specific entity. The polymorphic attributes @type, @schemaLocation & @referredType are related to the place entity and not the RelatedPlaceRefOrValue class itself.',
    type: () => RelatedPlaceRefOrValue,
    required: false,
  })
  place?: RelatedPlaceRefOrValue;

  @ApiProperty({
    description:
      'Related Entity reference. A related party defines party or party role linked to a specific entity.',
    type: () => [RelatedParty],
    required: false,
  })
  relatedParty?: RelatedParty[];

  @ApiProperty({
    description:
      'Describes a given characteristic of an object or entity through a name/value pair.',
    type: () => [Characteristic],
    required: false,
  })
  resourceCharacteristic?: Characteristic[];

  @ApiProperty({
    description:
      'Linked resources to the one instantiate, such as [bundled] if the resource is a bundle and you want to describe the bundled resources inside this bundle; [reliesOn] if the resource needs another already owned resource to rely on (e.g. an option on an already owned mobile access resource) [targets] or [isTargeted] (depending on the way of expressing the link) for any other kind of links that may be useful.',
    type: () => [ResourceRelationship],
    required: false,
  })
  resourceRelationship?: ResourceRelationship[];

  @ApiProperty({
    description:
      'The ResourceSpecification is required to realize a ProductSpecification.',
    type: () => ResourceSpecificationRef,
    required: false,
  })
  resourceSpecification?: ResourceSpecificationRef;

  @ApiProperty({
    description:
      'Tracks the resource status of the resource, such as standby, alarm, available, reserved, suspended and so on.',
    enum: ResourceStatusType,
    required: false,
  })
  resourceStatus?: ResourceStatusType;

  @ApiProperty({
    description:
      'A field that identifies the specific version of an instance of a resource.',
    required: false,
  })
  resourceVersion?: string;

  @ApiProperty({
    description:
      'A date time( DateTime). The date from which the resource is operating.',
    format: 'date-time',
    required: false,
  })
  startOperatingDate?: string;

  @ApiProperty({
    description:
      'Tracks the usage state of the resource, such as idle, active, busy and so on.',
    enum: ResourceUsageStateType,
    required: false,
  })
  usageState?: ResourceUsageStateType;
}
