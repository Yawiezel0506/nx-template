import { ApiProperty } from '@nestjs/swagger';

/**
 * Base entity fields common to all TMF entities
 */
export class BaseEntity {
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
 * Base reference fields (id, href, name) used by many reference types
 */
export class BaseReference {
  @ApiProperty({
    description: 'Unique identifier of a related entity.',
    required: true,
  })
  id: string;

  @ApiProperty({
    description: 'Reference of the related entity.',
    required: false,
  })
  href?: string;

  @ApiProperty({
    description: 'Name of the related entity.',
    required: false,
  })
  name?: string;
}

/**
 * Base reference with role field
 */
export class BaseReferenceWithRole extends BaseReference {
  @ApiProperty({
    description: 'Role played by the related entity',
    required: false,
  })
  role?: string;
}

/**
 * Base entity with @referredType field
 */
export class BaseEntityWithReferredType extends BaseEntity {
  @ApiProperty({
    description:
      'The actual type of the target instance when needed for disambiguation.',
    required: false,
  })
  '@referredType'?: string;
}

/**
 * Base reference with TMF metadata fields
 */
export class BaseReferenceWithEntity extends BaseReference {}

/**
 * Base reference with TMF metadata fields and @referredType
 */
export class BaseReferenceWithReferredType extends BaseReference {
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

  @ApiProperty({
    description:
      'The actual type of the target instance when needed for disambiguation.',
    required: false,
  })
  '@referredType'?: string;
}

/**
 * Base reference with role and TMF metadata fields
 */
export class BaseReferenceWithRoleAndEntity extends BaseReferenceWithRole {}

/**
 * Base reference with role, TMF metadata fields, and @referredType (optional)
 */
export class BaseReferenceWithRoleAndReferredType extends BaseReferenceWithRole {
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

  @ApiProperty({
    description:
      'The actual type of the target instance when needed for disambiguation.',
    required: false,
  })
  '@referredType'?: string;
}

/**
 * Base reference with role, TMF metadata fields, and @referredType (required)
 */
export class BaseReferenceWithRoleAndRequiredReferredType extends BaseReferenceWithRole {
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

  @ApiProperty({
    description:
      'The actual type of the target instance when needed for disambiguation.',
    required: true,
  })
  '@referredType': string;
}

/**
 * Base entity with optional reference fields and role
 */
export class BaseEntityWithOptionalRefAndRole extends BaseEntityWithReferredType {
  @ApiProperty({
    description: 'Unique identifier of the entity',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description: 'Reference of the entity',
    required: false,
  })
  href?: string;

  @ApiProperty({
    description: 'Name of the entity',
    required: false,
  })
  name?: string;

  @ApiProperty({
    description: 'Role of the entity',
    required: true,
  })
  role: string;
}
