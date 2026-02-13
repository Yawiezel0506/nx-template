import { ApiProperty } from '@nestjs/swagger';

import { ProductStatusType } from './enums';
import { Intent, IntentRef } from './intent';
import {
  RelatedOrderItem,
  Promotion,
  SuspensionReason,
  TerminationReason,
} from './references';
import { RelatedPartyOrPartyRole } from './related-party-or-party-role';
import {
  BaseEntity,
  ProductRelationship,
  ResourceRef,
  ServiceRef,
} from '../tmf-common';
import { AgreementItemRef } from './agreement-item-ref';
import { BillingAccountRef } from './billing-account-ref';
import { Characteristic } from './characteristic';
import { ProductOfferingRef } from './product-offering-ref';
import { ProductPrice } from './product-price';
import { ProductSpecificationRef } from './product-specification-ref';
import { ProductTerm } from './product-term';
import { RelatedPlaceRefOrValue } from './related-place-ref-or-value';

/**
 * Product (from ProductModel schema)
 * A product offering procured by a customer or other interested party playing a party role.
 */
export class Product extends BaseEntity {
  @ApiProperty({
    description: 'Unique identifier',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description: 'Reference',
    required: false,
  })
  href?: string;

  @ApiProperty({
    description: 'Description',
    required: false,
  })
  description?: string;

  @ApiProperty({
    description: 'Is bundle',
    required: false,
  })
  isBundle?: boolean;

  @ApiProperty({
    description: 'Is customer visible',
    required: false,
  })
  isCustomerVisible?: boolean;

  @ApiProperty({
    description: 'Name',
    required: false,
  })
  name?: string;

  @ApiProperty({
    description: 'Order date',
    required: false,
  })
  orderDate?: string;

  @ApiProperty({
    description: 'Product serial number',
    required: false,
  })
  productSerialNumber?: string;

  @ApiProperty({
    description: 'Start date',
    required: false,
  })
  startDate?: string;

  @ApiProperty({
    description: 'Termination date',
    required: false,
  })
  terminationDate?: string;

  @ApiProperty({
    description: 'Agreement items',
    type: () => [AgreementItemRef],
    required: false,
  })
  agreementItem?: AgreementItemRef[];

  @ApiProperty({
    description: 'Billing account',
    type: () => BillingAccountRef,
    required: false,
  })
  billingAccount?: BillingAccountRef;

  @ApiProperty({
    description: 'Places',
    type: () => [RelatedPlaceRefOrValue],
    required: false,
  })
  place?: RelatedPlaceRefOrValue[];

  @ApiProperty({
    description: 'Products (recursive)',
    type: () => [Product],
    required: false,
  })
  product?: Product[];

  @ApiProperty({
    description: 'Product characteristics',
    type: () => [Characteristic],
    required: false,
  })
  productCharacteristic?: Characteristic[];

  @ApiProperty({
    description: 'Promotion',
    type: () => Promotion,
    required: false,
  })
  promotion?: Promotion;

  @ApiProperty({
    description: 'Product offering',
    type: () => ProductOfferingRef,
    required: false,
  })
  productOffering?: ProductOfferingRef;

  @ApiProperty({
    description: 'Product order items',
    type: () => [RelatedOrderItem],
    required: false,
  })
  productOrderItem?: RelatedOrderItem[];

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
    description: 'Pending product relationships',
    type: () => [ProductRelationship],
    required: false,
  })
  pendingProductRelationship?: ProductRelationship[];

  @ApiProperty({
    description: 'Product specification',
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
    type: () => [ServiceRef],
    required: false,
  })
  realizingService?: ServiceRef[];

  @ApiProperty({
    description: 'Related parties',
    type: () => [RelatedPartyOrPartyRole],
    required: false,
  })
  relatedParty?: RelatedPartyOrPartyRole[];

  @ApiProperty({
    description: 'Intents',
    type: () => [Intent, IntentRef],
    required: false,
  })
  intent?: (Intent | IntentRef)[];

  @ApiProperty({
    description: 'Status',
    enum: ProductStatusType,
    required: true,
  })
  status: ProductStatusType;

  @ApiProperty({
    description: 'Creation date',
    required: false,
  })
  creationDate?: string;

  @ApiProperty({
    description: 'Suspension reason',
    type: () => SuspensionReason,
    required: false,
  })
  suspensionReason?: SuspensionReason;

  @ApiProperty({
    description: 'Termination reason',
    type: () => TerminationReason,
    required: false,
  })
  terminationReason?: TerminationReason;
}

/**
 * Product Create (from ProductCreate schema)
 * Skipped properties: id, href, creationDate
 */
export class Product_Create extends BaseEntity {
  @ApiProperty({
    description: 'Description',
    required: false,
  })
  description?: string;

  @ApiProperty({
    description: 'Is bundle',
    required: false,
  })
  isBundle?: boolean;

  @ApiProperty({
    description: 'Is customer visible',
    required: false,
  })
  isCustomerVisible?: boolean;

  @ApiProperty({
    description: 'Name',
    required: false,
  })
  name?: string;

  @ApiProperty({
    description: 'Order date',
    required: false,
  })
  orderDate?: string;

  @ApiProperty({
    description: 'Product serial number',
    required: false,
  })
  productSerialNumber?: string;

  @ApiProperty({
    description: 'Start date',
    required: false,
  })
  startDate?: string;

  @ApiProperty({
    description: 'Termination date',
    required: false,
  })
  terminationDate?: string;

  @ApiProperty({
    description: 'Agreement items',
    type: () => [AgreementItemRef],
    required: false,
  })
  agreementItem?: AgreementItemRef[];

  @ApiProperty({
    description: 'Billing account',
    type: () => BillingAccountRef,
    required: false,
  })
  billingAccount?: BillingAccountRef;

  @ApiProperty({
    description: 'Places',
    type: () => [RelatedPlaceRefOrValue],
    required: false,
  })
  place?: RelatedPlaceRefOrValue[];

  @ApiProperty({
    description: 'Products (recursive)',
    type: () => [Product],
    required: false,
  })
  product?: Product[];

  @ApiProperty({
    description: 'Product characteristics',
    type: () => [Characteristic],
    required: false,
  })
  productCharacteristic?: Characteristic[];

  @ApiProperty({
    description: 'Promotion',
    type: () => Promotion,
    required: false,
  })
  promotion?: Promotion;

  @ApiProperty({
    description: 'Product offering',
    type: () => ProductOfferingRef,
    required: false,
  })
  productOffering?: ProductOfferingRef;

  @ApiProperty({
    description: 'Product order items',
    type: () => [RelatedOrderItem],
    required: false,
  })
  productOrderItem?: RelatedOrderItem[];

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
    description: 'Pending product relationships',
    type: () => [ProductRelationship],
    required: false,
  })
  pendingProductRelationship?: ProductRelationship[];

  @ApiProperty({
    description: 'Product specification',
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
    type: () => [ServiceRef],
    required: false,
  })
  realizingService?: ServiceRef[];

  @ApiProperty({
    description: 'Related parties',
    type: () => [RelatedPartyOrPartyRole],
    required: false,
  })
  relatedParty?: RelatedPartyOrPartyRole[];

  @ApiProperty({
    description: 'Intents',
    type: () => [Intent, IntentRef],
    required: false,
  })
  intent?: (Intent | IntentRef)[];

  @ApiProperty({
    description: 'Status',
    enum: ProductStatusType,
    required: true,
  })
  status: ProductStatusType;
}

/**
 * Product Update (from ProductUpdate schema)
 * All fields optional for partial updates
 */
export class Product_Update extends BaseEntity {
  @ApiProperty({
    description: 'Description',
    required: false,
  })
  description?: string;

  @ApiProperty({
    description: 'Is bundle',
    required: false,
  })
  isBundle?: boolean;

  @ApiProperty({
    description: 'Is customer visible',
    required: false,
  })
  isCustomerVisible?: boolean;

  @ApiProperty({
    description: 'Name',
    required: false,
  })
  name?: string;

  @ApiProperty({
    description: 'Order date',
    required: false,
  })
  orderDate?: string;

  @ApiProperty({
    description: 'Product serial number',
    required: false,
  })
  productSerialNumber?: string;

  @ApiProperty({
    description: 'Start date',
    required: false,
  })
  startDate?: string;

  @ApiProperty({
    description: 'Termination date',
    required: false,
  })
  terminationDate?: string;

  @ApiProperty({
    description: 'Status',
    enum: ProductStatusType,
    required: false,
  })
  status?: ProductStatusType;

  @ApiProperty({
    description: 'Suspension reason',
    type: () => SuspensionReason,
    required: false,
  })
  suspensionReason?: SuspensionReason;

  @ApiProperty({
    description: 'Termination reason',
    type: () => TerminationReason,
    required: false,
  })
  terminationReason?: TerminationReason;

  @ApiProperty({
    description: 'Agreement items',
    type: () => [AgreementItemRef],
    required: false,
  })
  agreementItem?: AgreementItemRef[];

  @ApiProperty({
    description: 'Billing account',
    type: () => BillingAccountRef,
    required: false,
  })
  billingAccount?: BillingAccountRef;

  @ApiProperty({
    description: 'Places',
    type: () => [RelatedPlaceRefOrValue],
    required: false,
  })
  place?: RelatedPlaceRefOrValue[];

  @ApiProperty({
    description: 'Products (recursive)',
    type: () => [Product],
    required: false,
  })
  product?: Product[];

  @ApiProperty({
    description: 'Product characteristics',
    type: () => [Characteristic],
    required: false,
  })
  productCharacteristic?: Characteristic[];

  @ApiProperty({
    description: 'Promotion',
    type: () => Promotion,
    required: false,
  })
  promotion?: Promotion;

  @ApiProperty({
    description: 'Product offering',
    type: () => ProductOfferingRef,
    required: false,
  })
  productOffering?: ProductOfferingRef;

  @ApiProperty({
    description: 'Product order items',
    type: () => [RelatedOrderItem],
    required: false,
  })
  productOrderItem?: RelatedOrderItem[];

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
    description: 'Pending product relationships',
    type: () => [ProductRelationship],
    required: false,
  })
  pendingProductRelationship?: ProductRelationship[];

  @ApiProperty({
    description: 'Product specification',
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
    type: () => [ServiceRef],
    required: false,
  })
  realizingService?: ServiceRef[];

  @ApiProperty({
    description: 'Related parties',
    type: () => [RelatedPartyOrPartyRole],
    required: false,
  })
  relatedParty?: RelatedPartyOrPartyRole[];

  @ApiProperty({
    description: 'Intents',
    type: () => [Intent, IntentRef],
    required: false,
  })
  intent?: (Intent | IntentRef)[];
}
