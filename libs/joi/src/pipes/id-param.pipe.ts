import { Injectable, PipeTransform } from '@nestjs/common';

import * as Joi from 'joi';

import { validateJoi } from '../utils/joi-validation.util';

@Injectable()
export class IdParamPipe implements PipeTransform {
  private readonly schema = Joi.string().required().min(1);

  transform(value: unknown): string {
    return validateJoi<string>(this.schema, value, 'id');
  }
}
