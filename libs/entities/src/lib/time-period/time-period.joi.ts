import * as Joi from 'joi';

export const timePeriodJoi = Joi.object({
  startDateTime: Joi.string()
    .isoDate()
    .optional()
    .description('Start of the time period, using IETC-RFC-3339 format'),
  endDateTime: Joi.string()
    .isoDate()
    .optional()
    .description('End of the time period, using IETC-RFC-3339 format'),
});
