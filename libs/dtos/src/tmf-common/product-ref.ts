import { ApiProperty } from '@nestjs/swagger';

import { AgreementItemRef } from './agreement-ref';
import {
  BaseReferenceWithReferredType,
  BaseEntityWithReferredType,
  BaseEntityWithOptionalRefAndRole,
} from './base-entity';
import { BillingAccountRef } from './billing-account-ref';
import { Characteristic } from './characteristic';
import { ProductPrice } from './product-price';
import { ProductRelationship } from './product-relationship';
import { ProductSpecificationRef } from './product-specification-ref';
import { ProductStatusType } from './product-status-type';
import { ProductTerm } from './product-term';
import { RelatedParty } from './related-party';
import { RelatedPlaceRefOrValue } from './related-place-ref-or-value';
import { RelatedProductOrderItem } from './related-product-order-item';
import { ResourceRef } from './resource-ref';
import { ServiceRef } from './service-ref';

/**
 * ProductOffering reference. A product offering represents entities that are orderable from the provider of the catalog, this resource includes pricing information.
 */
export class ProductOfferingRef extends BaseReferenceWithReferredType {}

/**
 * ProductPriceOffering reference. An amount, usually of money, that is asked for or allowed when a ProductOffering is bought, rented, or leased
 */
export class ProductOfferingPriceRef extends BaseReferenceWithReferredType {}

/**
 * A product to be created defined by value or existing defined by reference. The polymorphic attributes @type, @schemaLocation & @referredType are related to the product entity and not the RelatedProductRefOrValue class itself
 */
export class ProductRefOrValue extends BaseEntityWithReferredType {
  @ApiProperty({
    description: 'Unique identifier of the product',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description: 'Reference of the product',
    required: false,
  })
  href?: string;

  @ApiProperty({
    description:
      'Is the description of the product. It could be copied from the description of the Product Offering.',
    required: false,
  })
  description?: string;

  @ApiProperty({
    description:
      'If true, the product is a ProductBundle which is an instantiation of a BundledProductOffering. If false, the product is a ProductComponent which is an instantiation of a SimpleProductOffering.',
    required: false,
  })
  isBundle?: boolean;

  @ApiProperty({
    description: 'If true, the product is visible by the customer.',
    required: false,
  })
  isCustomerVisible?: boolean;

  @ApiProperty({
    description:
      'Name of the product. It could be the same as the name of the product offering',
    required: false,
  })
  name?: string;

  @ApiProperty({
    description: 'Is the date when the product was ordered',
    required: false,
  })
  orderDate?: string;

  @ApiProperty({
    description:
      'Is the serial number for the product. This is typically applicable to tangible products e.g. Broadband Router.',
    required: false,
  })
  productSerialNumber?: string;

  @ApiProperty({
    description: 'Is the date from which the product starts',
    required: false,
  })
  startDate?: string;

  @ApiProperty({
    description: 'Is the date when the product was terminated',
    required: false,
  })
  terminationDate?: string;

  @ApiProperty({
    description: 'Agreement references',
    type: () => [AgreementItemRef],
    required: false,
  })
  agreement?: AgreementItemRef[];

  @ApiProperty({
    description: 'Billing account reference',
    type: () => BaseReferenceWithReferredType,
    required: false,
  })
  billingAccount?: BillingAccountRef;

  @ApiProperty({
    description: 'Place references',
    type: () => [BaseEntityWithOptionalRefAndRole],
    required: false,
  })
  place?: RelatedPlaceRefOrValue[];

  @ApiProperty({
    description: 'Product references',
    type: () => [ProductRefOrValue],
    required: false,
  })
  product?: ProductRefOrValue[];

  @ApiProperty({
    description: 'Product characteristics',
    type: () => [Characteristic],
    required: false,
  })
  productCharacteristic?: Characteristic[];

  @ApiProperty({
    description: 'Product offering reference',
    type: () => BaseReferenceWithReferredType,
    required: false,
  })
  productOffering?: ProductOfferingRef;

  @ApiProperty({
    description: 'Product order items',
    type: () => [RelatedProductOrderItem],
    required: false,
  })
  productOrderItem?: RelatedProductOrderItem[];

  @ApiProperty({
    description: 'Product prices',
    type: () => [ProductPrice],
    required: false,
  })
  productPrice?: ProductPrice[];

  @ApiProperty({
    description: 'Product relationships',
    type: () => [ProductRelationship],
    required: false,
  })
  productRelationship?: ProductRelationship[];

  @ApiProperty({
    description: 'Product specification reference',
    type: () => ProductSpecificationRef,
    required: false,
  })
  productSpecification?: ProductSpecificationRef;

  @ApiProperty({
    description: 'Product terms',
    type: () => [ProductTerm],
    required: false,
  })
  productTerm?: ProductTerm[];

  @ApiProperty({
    description: 'Realizing resources',
    type: () => [ResourceRef],
    required: false,
  })
  realizingResource?: ResourceRef[];

  @ApiProperty({
    description: 'Realizing services',
    type: () => [BaseReferenceWithReferredType],
    required: false,
  })
  realizingService?: ServiceRef[];

  @ApiProperty({
    description: 'Related parties',
    type: () => [RelatedParty],
    required: false,
  })
  relatedParty?: RelatedParty[];

  @ApiProperty({
    description: 'Is the lifecycle status of the product.',
    required: false,
  })
  status?: ProductStatusType;
}
