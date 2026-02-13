import { randomUUID } from 'crypto';

import * as Joi from 'joi';

import {
  baseEntityFieldsJoi,
  noteJoi,
  productOfferingRefJoi,
  productRefOrValueJoi,
  productRefOrValueUpdateJoi,
} from '@commerce/entities';

import { cartItemRelationshipJoi } from './cart-item-relationship.joi';
import { cartPriceJoi } from './cart-price.joi';
import { cartTermJoi } from './cart-term.joi';

export const cartItemActionTypeJoi = Joi.string().valid(
  'add',
  'modify',
  'delete',
  'noChange',
);

export const cartItemStatusTypeJoi = Joi.string().valid(
  'active',
  'saveForLater',
);

export const cartItemJoi = baseEntityFieldsJoi
  .keys({
    id: Joi.string()
      .required()
      .default(() => randomUUID()),
    quantity: Joi.number().integer().greater(0).default(1),
    itemTotalPrice: Joi.array().items(cartPriceJoi).forbidden(),
    action: cartItemActionTypeJoi.required(),
    cartItem: Joi.array().items(Joi.link('#cartItem')).optional(),
    cartItemRelationship: Joi.array().items(cartItemRelationshipJoi).optional(),
    itemPrice: Joi.array().items(cartPriceJoi).forbidden(),
    itemTerm: Joi.array().items(cartTermJoi).optional(),
    note: Joi.array().items(noteJoi).optional(),
    product: productRefOrValueJoi.optional(),
    productOffering: productOfferingRefJoi.optional(),
    status: cartItemStatusTypeJoi.default('active'),
  })
  .id('cartItem');

export const cartItemUpdateJoi = baseEntityFieldsJoi
  .keys({
    id: Joi.string().optional(),
    quantity: Joi.number().integer().greater(0).optional(),
    itemTotalPrice: Joi.array().items(cartPriceJoi).optional(),
    action: cartItemActionTypeJoi.optional(),
    cartItem: Joi.array().items(Joi.link('#cartItemUpdate')).optional(),
    cartItemRelationship: Joi.array().items(cartItemRelationshipJoi).optional(),
    itemPrice: Joi.array().items(cartPriceJoi).optional(),
    itemTerm: Joi.array().items(cartTermJoi).optional(),
    note: Joi.array().items(noteJoi).optional(),
    product: productRefOrValueUpdateJoi.optional(),
    productOffering: productOfferingRefJoi.optional(),
    status: cartItemStatusTypeJoi.optional(),
  })
  .id('cartItemUpdate');

export const cartItemSingleUpdateJoi = baseEntityFieldsJoi
  .keys({
    id: Joi.string().forbidden(),
    quantity: Joi.number().integer().greater(0).optional(),
    itemTotalPrice: Joi.array().items(cartPriceJoi).optional(),
    action: cartItemActionTypeJoi.optional(),
    cartItem: Joi.array().items(Joi.link('#cartItemSingleUpdate')).optional(),
    cartItemRelationship: Joi.array().items(cartItemRelationshipJoi).optional(),
    itemPrice: Joi.array().items(cartPriceJoi).optional(),
    itemTerm: Joi.array().items(cartTermJoi).optional(),
    note: Joi.array().items(noteJoi).optional(),
    product: productRefOrValueUpdateJoi.optional(),
    productOffering: productOfferingRefJoi.optional(),
    status: cartItemStatusTypeJoi.optional(),
  })
  .id('cartItemSingleUpdate');
