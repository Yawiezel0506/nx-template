import { Prop, Schema } from '@nestjs/mongoose';

import { Schema as MongooseSchema } from 'mongoose';

import { PRODUCT_STATUS_VALUES, ProductStatusType } from '@commerce/dtos';

import { AgreementItemRef } from '../agreement-item-ref/agreement-item-ref.schema';
import { BillingAccountRef } from '../billing-account-ref/billing-account-ref.schema';
import { Characteristic } from '../characteristic/characteristic.schema';
import { ProductOfferingRef } from '../product-offering-ref/product-offering-ref.schema';
import { ProductPrice } from '../product-price/product-price.schema';
import { ProductRelationship } from '../product-relationship/product-relationship.schema';
import { ProductSpecificationRef } from '../product-specification-ref/product-specification-ref.schema';
import { ProductTerm } from '../product-term/product-term.schema';
import { RelatedParty } from '../related-party/related-party.schema';
import { RelatedPlaceRefOrValue } from '../related-place-ref-or-value/related-place-ref-or-value.schema';
import { RelatedProductOrderItem } from '../related-product-order-item/related-product-order-item.schema';
import { ResourceRef } from '../resource-ref/resource-ref.schema';
import { ServiceRef } from '../service-ref/service-ref.schema';

@Schema({ _id: false })
export class ProductRefOrValue {
  @Prop({
    type: String,
    description: 'Unique identifier of the product',
  })
  id?: string;

  @Prop({
    type: String,
    description: 'Reference of the product',
  })
  href?: string;

  @Prop({
    type: String,
    description:
      'Is the description of the product. It could be copied from the description of the Product Offering',
  })
  description?: string;

  @Prop({
    type: Boolean,
    description:
      'If true, the product is a ProductBundle which is an instantiation of a BundledProductOffering. If false, the product is a ProductComponent which is an instantiation of a SimpleProductOffering',
  })
  isBundle?: boolean;

  @Prop({
    type: Boolean,
    description: 'If true, the product is visible by the customer',
  })
  isCustomerVisible?: boolean;

  @Prop({
    type: String,
    description:
      'Name of the product. It could be the same as the name of the product offering',
  })
  name?: string;

  @Prop({
    type: String,
    description: 'Is the date when the product was ordered',
  })
  orderDate?: string;

  @Prop({
    type: String,
    description:
      'Is the serial number for the product. This is typically applicable to tangible products e.g. Broadband Router',
  })
  productSerialNumber?: string;

  @Prop({
    type: String,
    description: 'Is the date from which the product starts',
  })
  startDate?: string;

  @Prop({
    type: String,
    description: 'Is the date when the product was terminated',
  })
  terminationDate?: string;

  @Prop({
    type: [Characteristic],
    description: 'Product characteristics',
  })
  productCharacteristic?: Characteristic[];

  @Prop({
    type: ProductOfferingRef,
    description: 'Product offering reference',
  })
  productOffering?: ProductOfferingRef;

  @Prop({
    type: [MongooseSchema.Types.Mixed],
    description: 'Nested products (Product references)',
  })
  product?: ProductRefOrValue[];

  @Prop({
    type: [ResourceRef],
    description: 'Realizing resources',
  })
  realizingResource?: ResourceRef[];

  @Prop({
    type: [ProductPrice],
    description: 'Product prices',
  })
  productPrice?: ProductPrice[];

  @Prop({
    type: String,
    description: 'When sub-classing, this defines the super-class',
  })
  '@baseType'?: string;

  @Prop({
    type: String,
    description:
      'A URI to a JSON-Schema file that defines additional attributes and relationships',
  })
  '@schemaLocation'?: string;

  @Prop({
    type: String,
    description: 'When sub-classing, this defines the sub-class entity name',
  })
  '@type'?: string;

  @Prop({
    type: String,
    description:
      'The actual type of the target instance when needed for disambiguation',
  })
  '@referredType'?: string;

  @Prop({
    type: BillingAccountRef,
    description: 'Billing account reference',
  })
  billingAccount?: BillingAccountRef;

  @Prop({
    type: [AgreementItemRef],
    description: 'Agreement references',
  })
  agreement?: AgreementItemRef[];

  @Prop({
    type: [RelatedPlaceRefOrValue],
    description: 'Place references',
  })
  place?: RelatedPlaceRefOrValue[];

  @Prop({
    type: [ProductRelationship],
    description: 'Product relationships',
  })
  productRelationship?: ProductRelationship[];

  @Prop({
    type: ProductSpecificationRef,
    description: 'Product specification reference',
  })
  productSpecification?: ProductSpecificationRef;

  @Prop({
    type: [ProductTerm],
    description: 'Product terms',
  })
  productTerm?: ProductTerm[];

  @Prop({
    type: [ServiceRef],
    description: 'Realizing services',
  })
  realizingService?: ServiceRef[];

  @Prop({
    type: [RelatedParty],
    description: 'Related parties',
  })
  relatedParty?: RelatedParty[];

  @Prop({
    type: [RelatedProductOrderItem],
    description: 'Product order items',
  })
  productOrderItem?: RelatedProductOrderItem[];

  @Prop({
    type: String,
    enum: PRODUCT_STATUS_VALUES,
    description: 'Is the lifecycle status of the product.',
  })
  status?: ProductStatusType;
}
