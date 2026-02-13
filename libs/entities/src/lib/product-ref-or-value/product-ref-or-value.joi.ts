import * as Joi from 'joi';

import { agreementItemRefJoi } from '../agreement-item-ref';
import { baseEntityFieldsJoi, baseReferenceWithReferredTypeJoi } from '../base';
import { characteristicJoi } from '../characteristic';
import { productOfferingRefJoi } from '../product-offering-ref';
import { productPriceJoi } from '../product-price';
import { productRelationshipJoi } from '../product-relationship';
import { productSpecificationRefJoi } from '../product-specification-ref';
import { productTermJoi } from '../product-term';
import { relatedPartyJoi } from '../related-party';
import {
  relatedPlaceRefOrValueJoi,
  relatedPlaceRefOrValueUpdateJoi,
} from '../related-place-ref-or-value';
import { relatedProductOrderItemJoi } from '../related-product-order-item';
import { resourceRefJoi } from '../resource-ref';
import { serviceRefJoi } from '../service-ref';

export const productRefOrValueJoi = baseEntityFieldsJoi
  .keys({
    id: Joi.string().optional(),
    href: Joi.string().uri().optional(),
    description: Joi.string().optional(),
    isBundle: Joi.boolean().optional(),
    isCustomerVisible: Joi.boolean().optional(),
    name: Joi.string().optional(),
    orderDate: Joi.string().isoDate().optional(),
    productSerialNumber: Joi.string().optional(),
    startDate: Joi.string().isoDate().optional(),
    terminationDate: Joi.string().isoDate().optional(),
    '@referredType': Joi.string().optional(),
    '@type': Joi.string().optional().default('ProductRefOrValue'),
    agreement: Joi.array().items(agreementItemRefJoi).optional(),
    billingAccount: baseReferenceWithReferredTypeJoi.optional(),
    place: Joi.array().items(relatedPlaceRefOrValueJoi).optional(),
    product: Joi.array().items(Joi.link('#productRefOrValue')).optional(),
    productCharacteristic: Joi.array().items(characteristicJoi).optional(),
    productOffering: productOfferingRefJoi.optional(),
    productOrderItem: Joi.array().items(relatedProductOrderItemJoi).optional(),
    productPrice: Joi.array().items(productPriceJoi).optional(),
    productRelationship: Joi.array().items(productRelationshipJoi).optional(),
    productSpecification: productSpecificationRefJoi.optional(),
    productTerm: Joi.array().items(productTermJoi).optional(),
    realizingResource: Joi.array().items(resourceRefJoi).optional(),
    realizingService: Joi.array().items(serviceRefJoi).optional(),
    relatedParty: Joi.array().items(relatedPartyJoi).optional(),
    status: Joi.string().optional(),
  })
  .id('productRefOrValue');

export const productRefOrValueUpdateJoi = baseEntityFieldsJoi
  .keys({
    id: Joi.string().optional(),
    href: Joi.string().uri().optional(),
    description: Joi.string().optional(),
    isBundle: Joi.boolean().optional(),
    isCustomerVisible: Joi.boolean().optional(),
    name: Joi.string().optional(),
    orderDate: Joi.string().isoDate().optional(),
    productSerialNumber: Joi.string().optional(),
    startDate: Joi.string().isoDate().optional(),
    terminationDate: Joi.string().isoDate().optional(),
    '@referredType': Joi.string().optional(),
    '@type': Joi.string().optional().default('ProductRefOrValue'),
    agreement: Joi.array().items(agreementItemRefJoi).optional(),
    billingAccount: baseReferenceWithReferredTypeJoi.optional(),
    place: Joi.array().items(relatedPlaceRefOrValueUpdateJoi).optional(),
    product: Joi.array().items(Joi.link('#productRefOrValueUpdate')).optional(),
    productCharacteristic: Joi.array().items(characteristicJoi).optional(),
    productOffering: productOfferingRefJoi.optional(),
    productOrderItem: Joi.array().items(relatedProductOrderItemJoi).optional(),
    productPrice: Joi.array().items(productPriceJoi).optional(),
    productRelationship: Joi.array().items(productRelationshipJoi).optional(),
    productSpecification: productSpecificationRefJoi.optional(),
    productTerm: Joi.array().items(productTermJoi).optional(),
    realizingResource: Joi.array().items(resourceRefJoi).optional(),
    realizingService: Joi.array().items(serviceRefJoi).optional(),
    relatedParty: Joi.array().items(relatedPartyJoi).optional(),
    status: Joi.string().optional(),
  })
  .id('productRefOrValueUpdate');
