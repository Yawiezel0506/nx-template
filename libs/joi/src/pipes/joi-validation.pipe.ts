import { Injectable, PipeTransform } from '@nestjs/common';

import * as Joi from 'joi';

import { validateJoi } from '../utils/joi-validation.util';

@Injectable()
export class JoiValidationPipe<T = unknown, R = T> implements PipeTransform {
  constructor(private readonly schema: Joi.ObjectSchema | Joi.Schema) {}

  transform(value: T): R {
    return validateJoi<T, R>(this.schema, value, 'body');
  }
}
