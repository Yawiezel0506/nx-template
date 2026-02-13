import { Injectable, PipeTransform } from '@nestjs/common';

import * as Joi from 'joi';

import { validateJoi } from '../utils/joi-validation.util';

@Injectable()
export class FieldsQueryPipe implements PipeTransform {
  private readonly schema = Joi.string()
    .pattern(/^[\w,]+$/)
    .optional();

  transform(value: unknown): string | undefined {
    if (value === undefined || value === null || value === '') {
      return undefined;
    }

    return validateJoi<string | undefined>(this.schema, value, 'fields');
  }
}
