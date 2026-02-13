import * as Joi from 'joi';

export const productOrderStateTypeJoi = Joi.string().valid(
  'acknowledged',
  'rejected',
  'pending',
  'held',
  'inProgress',
  'cancelled',
  'completed',
  'failed',
  'partial',
  'assessingCancellation',
  'pendingCancellation',
);

export const productOrderItemStateTypeJoi = Joi.string().valid(
  'acknowledged',
  'rejected',
  'pending',
  'held',
  'inProgress',
  'cancelled',
  'completed',
  'failed',
  'assessingCancellation',
  'pendingCancellation',
);

export const orderItemActionTypeJoi = Joi.string().valid(
  'add',
  'modify',
  'delete',
  'noChange',
);

export const taskStateTypeJoi = Joi.string().valid(
  'acknowledged',
  'terminatedWithError',
  'inProgress',
  'done',
);
