import * as Joi from 'joi';

import {
  baseEntityFieldsJoi,
  billingAccountRefJoi,
  noteJoi,
  relatedPartyJoi,
} from '@commerce/entities';

import { productOrderStateTypeJoi } from './enums.joi';
import { orderPriceJoi } from './order-price.joi';
import { productOrderItemJoi } from './product-order-item.joi';
import {
  agreementRefJoi,
  paymentRefJoi,
  productOfferingQualificationRefJoi,
  quoteRefJoi,
  relatedChannelJoi,
} from './references.joi';

// const productOrderItemCreateJoi = productOrderItemJoi.unknown(false).keys({
//   state: Joi.forbidden(),
//   itemPrice: Joi.array().items(orderPriceJoi).forbidden(),
//   itemTotalPrice: Joi.array().items(orderPriceJoi).forbidden(),
// });

const baseProductOrderJoi = baseEntityFieldsJoi.keys({
  cancellationDate: Joi.string().isoDate().optional(),
  cancellationReason: Joi.string().optional(),
  category: Joi.string().optional(),
  description: Joi.string().optional(),
  externalId: Joi.string().optional(),
  notificationContact: Joi.string().optional(),
  priority: Joi.string().optional(),
  requestedCompletionDate: Joi.string().isoDate().optional(),
  requestedStartDate: Joi.string().isoDate().optional(),
  agreement: Joi.array().items(agreementRefJoi).optional(),
  billingAccount: billingAccountRefJoi.optional(),
  channel: Joi.array().items(relatedChannelJoi).optional(),
  note: Joi.array().items(noteJoi).optional(),
  orderTotalPrice: Joi.array().items(orderPriceJoi).optional(),
  payment: Joi.array().items(paymentRefJoi).optional(),
  productOfferingQualification: Joi.array()
    .items(productOfferingQualificationRefJoi)
    .optional(),
  quote: Joi.array().items(quoteRefJoi).optional(),
  relatedParty: Joi.array().items(relatedPartyJoi).optional(),
});

export const productOrderJoi = baseProductOrderJoi
  .keys({
    id: Joi.string().optional(),
    href: Joi.string().uri().optional(),
    completionDate: Joi.string().isoDate().optional(),
    expectedCompletionDate: Joi.string().isoDate().optional(),
    orderDate: Joi.string().isoDate().optional(),
    state: productOrderStateTypeJoi.optional(),
    productOrderItem: Joi.array().items(productOrderItemJoi).required().min(1),
  })
  .unknown(false);

// export const productOrderCreateJoi = baseProductOrderJoi
//   .keys({
//     href: Joi.string().uri().forbidden(),
//     productOrderItem: Joi.array()
//       .items(productOrderItemCreateJoi)
//       .required()
//       .min(1),
//     orderTotalPrice: Joi.array().items(orderPriceJoi).forbidden(),
//   })
//   .unknown(false);

export const productOrderUpdateJoi = baseProductOrderJoi
  .keys({
    completionDate: Joi.string().isoDate().optional(),
    expectedCompletionDate: Joi.string().isoDate().optional(),
    state: productOrderStateTypeJoi.optional(),
    productOrderItem: Joi.array().items(productOrderItemJoi).optional(),
    orderTotalPrice: Joi.array().items(orderPriceJoi).forbidden(),
  })
  .unknown(false);
