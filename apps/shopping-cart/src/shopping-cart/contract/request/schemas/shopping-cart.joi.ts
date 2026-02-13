import { randomUUID } from 'crypto';

import * as Joi from 'joi';

import {
  baseEntityFieldsJoi,
  relatedPartyJoi,
  timePeriodJoi,
  defaultTypes,
} from '@commerce/entities';

import { cartItemJoi, cartItemUpdateJoi } from './cart-item.joi';
import { cartPriceJoi } from './cart-price.joi';
import { contactMediumJoi } from './contact-medium.joi';

const baseShoppingCartJoi = baseEntityFieldsJoi.keys({
  cartItem: Joi.array().items(cartItemJoi).optional(),
  cartTotalPrice: Joi.array().items(cartPriceJoi).optional(),
  contactMedium: Joi.array().items(contactMediumJoi).optional(),
  relatedParty: Joi.array().items(relatedPartyJoi).optional(),
  validFor: timePeriodJoi.optional(),
});

export const shoppingCartJoi = baseShoppingCartJoi
  .keys({
    id: Joi.string().optional(),
    href: Joi.string().uri().optional(),
  })
  .unknown(false);

export const shoppingCartCreateJoi = baseShoppingCartJoi.unknown(false).keys({
  id: Joi.string()
    .optional()
    .default(() => randomUUID()),
  href: Joi.string().uri().forbidden(),
  '@type': Joi.string()
    .optional()
    .default(() => defaultTypes.SHOPPING_CART),
  validFor: timePeriodJoi.forbidden(),
  cartTotalPrice: Joi.array().items(cartPriceJoi).forbidden(),
});

export const shoppingCartUpdateJoi = baseEntityFieldsJoi
  .keys({
    cartItem: Joi.array().items(cartItemUpdateJoi).optional(),
    contactMedium: Joi.array().items(contactMediumJoi).optional(),
    relatedParty: Joi.array().items(relatedPartyJoi).optional(),
    validFor: timePeriodJoi.forbidden(),
    cartTotalPrice: Joi.array().items(cartPriceJoi).forbidden(),
  })
  .unknown(false);
