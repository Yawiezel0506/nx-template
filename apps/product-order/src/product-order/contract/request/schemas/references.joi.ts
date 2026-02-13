import * as Joi from 'joi';

import {
  baseEntityFieldsJoi,
  baseReferenceWithReferredTypeJoi,
  baseReferenceWithRoleAndReferredTypeJoi,
} from '@commerce/entities';

export const productOrderRefJoi = baseReferenceWithReferredTypeJoi;

export const appointmentRefJoi = baseEntityFieldsJoi.keys({
  id: Joi.string().required(),
  href: Joi.string().uri().optional(),
  description: Joi.string().optional(),
  '@referredType': Joi.string().optional(),
});

export const paymentRefJoi = baseReferenceWithReferredTypeJoi;

export const quoteRefJoi = baseReferenceWithReferredTypeJoi;

export const quoteItemRefJoi = baseReferenceWithReferredTypeJoi.keys({
  quoteHref: Joi.string().uri().optional(),
  quoteId: Joi.string().required(),
  quoteName: Joi.string().optional(),
});

export const relatedChannelJoi = baseReferenceWithRoleAndReferredTypeJoi;

export const productOfferingQualificationRefJoi =
  baseReferenceWithReferredTypeJoi;

export const productOfferingQualificationItemRefJoi =
  baseReferenceWithReferredTypeJoi.keys({
    productOfferingQualificationHref: Joi.string().uri().optional(),
    productOfferingQualificationId: Joi.string().required(),
    productOfferingQualificationName: Joi.string().optional(),
  });

export const agreementRefJoi = baseReferenceWithReferredTypeJoi;
