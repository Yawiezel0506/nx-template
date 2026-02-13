import * as Joi from 'joi';

import {
  baseEntityFieldsJoi,
  billingAccountRefJoi,
  productOfferingRefJoi,
} from '@commerce/entities';

import {
  orderItemActionTypeJoi,
  productOrderItemStateTypeJoi,
} from './enums.joi';
import { orderPriceJoi } from './order-price.joi';
import { orderTermJoi } from './order-term.joi';
import { productOrderItemRelationshipJoi } from './product-order-item-relationship.joi';
import { productOrderProductRefOrValueJoi } from './product-order-product-ref-or-value.joi';
import {
  appointmentRefJoi,
  paymentRefJoi,
  productOfferingQualificationItemRefJoi,
  productOfferingQualificationRefJoi,
  quoteItemRefJoi,
} from './references.joi';

export const productOrderItemJoi = baseEntityFieldsJoi
  .keys({
    id: Joi.string().required(),
    quantity: Joi.number().integer().min(0).optional(),
    action: orderItemActionTypeJoi.required(),
    appointment: appointmentRefJoi.optional(),
    billingAccount: billingAccountRefJoi.optional(),
    itemPrice: Joi.array().items(orderPriceJoi).forbidden(),
    itemTerm: Joi.array().items(orderTermJoi).optional(),
    itemTotalPrice: Joi.array().items(orderPriceJoi).forbidden(),
    payment: Joi.array().items(paymentRefJoi).optional(),
    product: productOrderProductRefOrValueJoi.optional(),
    productOffering: productOfferingRefJoi.optional(),
    productOfferingQualificationItem:
      productOfferingQualificationItemRefJoi.optional(),
    productOrderItem: Joi.array().items(Joi.object()).optional(),
    productOrderItemRelationship: Joi.array()
      .items(productOrderItemRelationshipJoi)
      .optional(),
    qualification: Joi.array()
      .items(productOfferingQualificationRefJoi)
      .optional(),
    quoteItem: quoteItemRefJoi.optional(),
    state: productOrderItemStateTypeJoi.optional(),
  })
  .id('productOrderItem');

export const productOrderItemUpdateJoi = productOrderItemJoi.keys({
  id: Joi.string().forbidden(),
  action: orderItemActionTypeJoi.optional(),
});
