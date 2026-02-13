import * as Joi from 'joi';

import { baseEntityFieldsJoi } from '../base';
import { geographicLocationRefOrValueJoi } from '../geographic-location-ref-or-value';
import { geographicSubAddressJoi } from '../geographic-sub-address';

export const relatedPlaceRefOrValueJoi = baseEntityFieldsJoi.keys({
  id: Joi.string().optional(),
  href: Joi.string().uri().optional(),
  name: Joi.string().optional(),
  role: Joi.string().required(),
  '@referredType': Joi.string().optional(),
  city: Joi.string().optional(),
  country: Joi.string().optional(),
  geographicAddressType: Joi.string().optional(),
  geographicLocation: geographicLocationRefOrValueJoi.optional(),
  geographicSubAddress: Joi.array().items(geographicSubAddressJoi).optional(),
  locality: Joi.string().optional(),
  postcode: Joi.string().optional(),
  stateOrProvince: Joi.string().optional(),
  streetName: Joi.string().optional(),
  streetNr: Joi.string().optional(),
  streetNrLast: Joi.string().optional(),
  streetNrLastSuffix: Joi.string().optional(),
  streetNrSuffix: Joi.string().optional(),
  streetSuffix: Joi.string().optional(),
  streetType: Joi.string().optional(),
});

export const relatedPlaceRefOrValueUpdateJoi = relatedPlaceRefOrValueJoi.keys({
  role: Joi.string().optional(),
});
