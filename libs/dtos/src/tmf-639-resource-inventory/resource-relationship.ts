import { ApiProperty } from '@nestjs/swagger';

import { BaseEntity } from '../tmf-common';
import { ResourceRefOrValue } from './resource-ref-or-value';

/**
 * Linked resources to the one instantiate, such as [bundled] if the resource is a bundle and you want to describe the bundled resources inside this bundle; [reliesOn] if the resource needs another already owned resource to rely on (e.g. an option on an already owned mobile access resource) [targets] or [isTargeted] (depending on the way of expressing the link) for any other kind of links that may be useful.
 */
export class ResourceRelationship extends BaseEntity {
  @ApiProperty({
    description:
      'Type of the resource relationship, such as [bundled] if the resource is a bundle and you want to describe the bundled resources inside this bundle; [reliesOn] if the resource needs another already owned resource to rely on (e.g. an option on an already owned mobile access resource) [targets] or [isTargeted] (depending on the way of expressing the link) for any other kind of links that may be useful.',
    required: false,
  })
  relationshipType?: string;

  @ApiProperty({
    description:
      'A resource to be created defined by value or existing defined by reference. The polymorphic attributes @type, @schemaLocation & @referredType are related to the product entity and not the RelatedProductRefOrValue class itself.',
    type: () => ResourceRefOrValue,
    required: false,
  })
  resource?: ResourceRefOrValue;
}
